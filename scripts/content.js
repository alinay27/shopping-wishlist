function extractProduct() {
    const product = {
        title: document.title, //retrieves webpage title
        url: window.location.href //finds full url
    };
    return product; //returns collected info
}

extractProduct();