// TECHWORLD - PRODUCT DETAILS PAGE

document.addEventListener("DOMContentLoaded", function () {
    const savedProduct = localStorage.getItem("selectedProduct");

    if (!savedProduct) {
        alert("Please select a product first.");
        window.location.href = "index.html#products";
        return;
    }

    let product;
    try {
        product = JSON.parse(savedProduct);
    } catch (error) {
        console.error("Could not read selected product:", error);
        alert("Product details could not be loaded. Please select the product again.");
        window.location.href = "index.html#products";
        return;
    }

    if (!product || !product.name || !product.image) {
        alert("Product information is incomplete. Please select the product again.");
        window.location.href = "index.html#products";
        return;
    }

    const imageElement = document.getElementById("detailImage");
    imageElement.src = product.image;
    imageElement.alt = product.name;

    document.getElementById("detailName").textContent = product.name;

    const price = Number(product.price);
    document.getElementById("detailPrice").textContent =
        "Rs. " + price.toLocaleString("en-PK");

    const oldPriceElement = document.getElementById("detailOldPrice");
    const oldPrice = Number(product.oldPrice);

    if (Number.isFinite(oldPrice) && oldPrice > price) {
        oldPriceElement.textContent =
            "Was: Rs. " + oldPrice.toLocaleString("en-PK");
    } else {
        oldPriceElement.hidden = true;
    }

    document.getElementById("detailDescription").textContent =
        product.description || "Product description will be added soon.";

    document.getElementById("detailBuyNow").addEventListener("click", function () {
        // checkout.js already reads selectedProduct from localStorage.
        window.location.href = "checkout.html";
    });
});
