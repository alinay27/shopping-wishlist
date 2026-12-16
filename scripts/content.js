function extractProduct() {
    const imageMeta = document.querySelector('meta[property="og:image"]');
    const product = {
        title: document.title, //retrieves webpage title
        url: window.location.href, //finds full url
        image: imageMeta ? imageMeta.content: ""
    };
    return product; //returns collected info
}

extractProduct();