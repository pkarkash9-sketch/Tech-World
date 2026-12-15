```javascript
// TECHWORLD - PRODUCT DETAILS PAGE

document.addEventListener("DOMContentLoaded", function () {

    // Get selected product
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
        alert("Product details could not be loaded.");
        window.location.href = "index.html#products";
        return;
    }

    if (!product || !product.name || !product.image) {
        alert("Product information is incomplete.");
        window.location.href = "index.html#products";
        return;
    }

    // Get HTML elements
    const imageElement = document.getElementById("detailImage");
    const nameElement = document.getElementById("detailName");
    const priceElement = document.getElementById("detailPrice");
    const oldPriceElement = document.getElementById("detailOldPrice");
    const descriptionElement = document.getElementById("detailDescription");
    const buyButton = document.getElementById("detailBuyNow");

    // Show product image
    imageElement.src = product.image;
    imageElement.alt = product.name;

    // Show product name
    nameElement.textContent = product.name;

    // Show product price
    const price = Number(product.price);

    priceElement.textContent =
        "Rs. " + price.toLocaleString("en-PK");

    // Show old price
    const oldPrice = Number(product.oldPrice);

    if (Number.isFinite(oldPrice) && oldPrice > price) {
        oldPriceElement.textContent =
            "Was: Rs. " + oldPrice.toLocaleString("en-PK");
        oldPriceElement.hidden = false;
    } else {
        oldPriceElement.hidden = true;
    }

    // Show product description
    descriptionElement.textContent =
        product.description || "Product description will be added soon.";

    // Create Add to Cart button
    const addButton = document.createElement("button");

    addButton.id = "detailAddToCart";
    addButton.type = "button";
    addButton.className = "add-to-cart-btn";
    addButton.textContent = "🛒 Add to Cart";

    // Button design
    addButton.style.padding = "14px 22px";
    addButton.style.marginRight = "10px";
    addButton.style.marginTop = "15px";
    addButton.style.border = "none";
    addButton.style.borderRadius = "8px";
    addButton.style.cursor = "pointer";
    addButton.style.fontSize = "16px";

    // Add button before Buy Now
    buyButton.parentNode.insertBefore(addButton, buyButton);

    // ADD TO CART
    addButton.addEventListener("click", function () {

        let cart = [];

        try {
            cart = JSON.parse(localStorage.getItem("cartItems")) || [];
        } catch (error) {
            cart = [];
        }

        const existingProduct = cart.find(function (item) {
            return item.name === product.name;
        });

        if (existingProduct) {
            existingProduct.quantity =
                (Number(existingProduct.quantity) || 0) + 1;
        } else {
            cart.push({
                id: product.id,
                name: product.name,
                price: Number(product.price),
                image: product.image,
                quantity: 1
            });
        }

        localStorage.setItem("cartItems", JSON.stringify(cart));

        alert("Product Added to Cart Successfully!");
    });

    // BUY NOW
    buyButton.addEventListener("click", function () {

        localStorage.setItem(
            "selectedProduct",
            JSON.stringify(product)
        );

        window.location.href = "checkout.html";
    });

});
```
