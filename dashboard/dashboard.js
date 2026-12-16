document.addEventListener("DOMContentLoaded", async function(){
    const data = await chrome.storage.local.get({
        items: []
    });
    const items = data.items;
    const grid = document.getElementById("wishlist-items");
    document.getElementById("item-count").textContentContent = items.length + "saved items";

    items.forEach(function(product, index) {
        const card = document.createElement("div");
        card.className = "product-card";
        grid.appendChild(card);
    });
});

