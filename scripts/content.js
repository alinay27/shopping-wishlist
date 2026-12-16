function extractProduct() {
    const imageMeta = document.querySelector('meta[property="og:image"]');
    let image = imageMeta ? imageMeta.content: "";
    if (!image){
        const productImage = document.querySelector("#product-images img");
        if (productImage){
            image = productImage.currentSrc || productImage.src;
        }
    }
    const product = {
        title: document.title, //retrieves webpage title
        url: window.location.href, //finds full url
        image: image
    };
    return product; //returns collected info
}

extractProduct();