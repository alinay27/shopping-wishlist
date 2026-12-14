document.addEventListener("DOMContentLoaded", function() {

    console.log("This is a working popup!");

    const saveButton = document.getElementById("save-item");
    
    saveButton.addEventListener("click", async function() {

        const tabs = await chrome.tabs.query({
            active: true,
            currentWindow: true
        });

        const tab = tabs[0];

        const results = await chrome.scripting.executeScript({
            target: { tabId: tab.id},
            files: ["scripts/content.js"]
        });

        const product = results[0].result;

        document.getElementById("product-title").textContent = product.title;
        
        document.getElementById("product-url").textContent = product.url;

        console.log(product);

        const data = await chrome.storage.local.get({
            items: []
        });
        const items = data.items;

        items.push(product);
        await chrome.storage.local.set({
            items: items
        });
        alert("Item saved!");
    });
});