document.addEventListener("DOMContentLoaded", function() {
    console.log("This is a working popup!")
    const results = await chrome.scripting.executeScript({
        target:
    })

    const saveButton = document.getElementById("save-item");

    saveButton.addEventListener("click", function() {
        alert("You saved an item!");
    });
});