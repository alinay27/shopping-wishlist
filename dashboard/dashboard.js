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
        
        const link = document.createElement("a");
        link.href = product.url;
        link.className = "product-url"
        link.textContent = "View Product";
        link.target = "_blank";
        link.rel = "noopener noreferrer";

        const removeButton = document.createElement("button");
        removeButton.textContent = "Remove";

        removeButton.addEventListener("click", async function () {
            items.splice(index,1);
            await chrome.storage.local.set({items: items});
            location.reload();
        })
        card.appendChild(title);
        card.appendChild(link);
        card.appendChild(removeButton);

        grid.appendChild(card);
    });
});

