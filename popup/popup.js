document.addEventListener("DOMContentLoaded", function() {
    const saveButton = document.getElementById("save-item");

    saveButton.addEventListener("click", async function() {
        const tabs = await chrome.tabs.query({
            active: true,
            currentWindow: true
        });

        const tab = tabs[0];
        const results = await chrome.scripting.executeScript({
            target: {tabId: tab.id},
            files: ["scripts/content.js"]
        });

        const product = results[0].result;
        const productImage = document.getElementById("product-image");

        if (product.image) {
            productImage.src = product.image;
            productImage.hidden = false;
        } else {
            productImage.hidden = true;
        }

        document.getElementById("product-title").textContent = product.title;
        const productLink = document.getElementById("product-url");
        productLink.href = product.url;
        productLink.textContent = "View Original Product";

        console.log(product);

        const data = await chrome.storage.local.get({
            items: []
        });

        const items = data.items;

        items.push(product);

        await chrome.storage.local.set({
            items: items
        });

        saveButton.textContent = "Saved";
        saveButton.disabled = true;
    });

    const viewButton = document.getElementById("view-wishlist");

    viewButton.addEventListener("click", function() {

        chrome.tabs.create({
            url: chrome.runtime.getURL("dashboard/dashboard.html")
        });

    });

});