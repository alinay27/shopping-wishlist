document.addEventListener("DOMContentLoaded", async function(){
    const data = await chrome.storage.local.get({
        items: []
    });
    const items = data.items;
    const grid = document.getElementById("wishlist-items");
    document.getElementById("item-count").textContent = items.length + " saved items";

    items.forEach(function(product, index) {
        const card = document.createElement("div");
        card.className = "product-card";
        if (product.image){
            const image=document.createElement("img");
            image.src = product.image;
            image.alt = product.title;
            image.className = "product-image";
            card.appendChild(image);
        }
        const title = document.createElement("p");
        title.className = "product-title";
        title.textContent = product.title;
        
        card.appendChild(title);
        grid.appendChild(card);
    });
});

