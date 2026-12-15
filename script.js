// =====================================
// TECHWORLD PRODUCTS
// =====================================

const products = [
    {
        id: 1,
        name: "Wireless Earbuds Pro",
        price: 1799,
        oldPrice: 2999,
        image: "images/earbuds.jpg",
        description: "Wireless earbuds for everyday listening. Compact design for music, calls and daily use."
    },
    {
        id: 2,
        name: "Smart Watch Series 9",
        price: 2999,
        oldPrice: 4599,
        image: "images/smartwatch.jpg",
        description: "Smart watch with a modern design for everyday use."
    },
    {
        id: 3,
        name: "Premium Smartphone",
        price: 45999,
        oldPrice: 52999,
        image: "images/phone.jpg",
        description: "Premium smartphone for communication, apps, photos and entertainment."
    },
    {
        id: 4,
        name: "Fast Charger 33W",
        price: 699,
        oldPrice: 999,
        image: "images/charger.jpg",
        description: "33W fast charger for compatible devices."
    },
    {
        id: 5,
        name: "Power Bank 20000mAh",
        price: 1099,
        oldPrice: 1999,
        image: "images/powerbank.jpg",
        description: "20000mAh portable power bank for charging devices."
    },
    {
        id: 6,
        name: "Wireless Headphones",
        price: 2499,
        oldPrice: 3499,
        image: "images/headphones.jpg",
        description: "Wireless headphones for music, videos and calls."
    },
    {
        id: 7,
        name: "Premium Mobile Cover",
        price: 499,
        oldPrice: 999,
        image: "images/cover.jpg",
        description: "Premium mobile cover for everyday phone protection."
    },
    {
        id: 8,
        name: "Bluetooth Speaker",
        price: 1999,
        oldPrice: 2999,
        image: "images/speaker.jpg",
        description: "Bluetooth speaker for wireless music."
    },
    {
        id: 9,
        name: "Fast Charging Cable",
        price: 399,
        oldPrice: 699,
        image: "images/cable.jpg",
        description: "Fast charging cable for compatible devices."
    },
    {
        id: 10,
        name: "Everyday Smartphone",
        price: 32999,
        oldPrice: 37999,
        image: "images/phone2.jpg",
        description: "Smartphone for everyday communication and entertainment."
    }
];


// =====================================
// PRICE FORMAT
// =====================================

function formatPrice(price) {

    return "Rs. " + Number(price).toLocaleString("en-PK");

}


// =====================================
// OPEN PRODUCT DETAILS PAGE
// =====================================

function openProduct(productId) {

    const product = products.find(
        item => item.id === Number(productId)
    );

    if (!product) return;

    localStorage.setItem(
        "selectedProduct",
        JSON.stringify(product)
    );

    window.location.href = "product.html";

}


// =====================================
// DISPLAY ALL PRODUCTS
// =====================================

function showProducts(productList = products) {

    const productGrid = document.getElementById("productGrid");

    if (!productGrid) return;

    productGrid.innerHTML = "";

    productList.forEach(product => {

        const card = document.createElement("div");

        card.className = "product-card";

        card.innerHTML = `

            <img
                src="${product.image}"
                alt="${product.name}"
                class="product-image"
            >

            <h3 class="product-name">
                ${product.name}
            </h3>

            <div class="rating">
                ★★★★★
            </div>

            <div class="price">

                ${formatPrice(product.price)}

                <span class="old-price">
                    ${formatPrice(product.oldPrice)}
                </span>

            </div>

            <button
                class="buy-btn view-details-btn"
                type="button"
            >
                View Details →
            </button>
<button
    class="add-to-cart-btn"
    data-name="${product.name}"
    data-price="${product.price}"
    data-image="${product.image}">
    Add to Cart 🛒
</button>
        `;


        // PRODUCT IMAGE CLICK

        card.querySelector(".product-image")
            .addEventListener("click", function() {

                openProduct(product.id);

            });


        // PRODUCT NAME CLICK

        card.querySelector(".product-name")
            .addEventListener("click", function() {

                openProduct(product.id);

            });


        // VIEW DETAILS BUTTON CLICK

        card.querySelector(".view-details-btn")
            .addEventListener("click", function() {

                openProduct(product.id);

            });


        productGrid.appendChild(card);

    });

}


// =====================================
// PRODUCT SEARCH
// =====================================

function searchProducts() {

    const searchInput = document.getElementById("searchInput");

    if (!searchInput) return;

    const searchValue = searchInput.value
        .toLowerCase()
        .trim();

    const filteredProducts = products.filter(product =>

        product.name.toLowerCase().includes(searchValue)

    );

    showProducts(filteredProducts);

}


// =====================================
// WEBSITE START
// =====================================

document.addEventListener("DOMContentLoaded", function() {

    // Show all products

    showProducts();


    // Search button

    const searchButton = document.getElementById("searchBtn");

    if (searchButton) {

        searchButton.addEventListener("click", searchProducts);

    }


    // Live product search

    const searchInput = document.getElementById("searchInput");

    if (searchInput) {

        searchInput.addEventListener("input", searchProducts);

    }

});
// GET CART
function getCart() {
    return JSON.parse(localStorage.getItem("cartItems")) || [];
}

// ADD TO CART
function addToCart(name, price, image) {
    let cart = getCart();

    let existing = cart.find(item => item.name === name);

    if (existing) {
        existing.quantity++;
    } else {
        cart.push({
            name: name,
            price: Number(price),
            image: image,
            quantity: 1
        });
    }

    localStorage.setItem("cartItems", JSON.stringify(cart));

    updateCartCount();

    alert("Product Added to Cart!");
}

// BUTTON CLICK
document.addEventListener("click", function(e) {
    if (e.target.classList.contains("add-to-cart-btn")) {
        const btn = e.target;

        addToCart(
            btn.dataset.name,
            btn.dataset.price,
            btn.dataset.image
        );
    }
});

// CART COUNT
function updateCartCount() {
    let cart = getCart();

    let count = cart.reduce(
        (total, item) => total + item.quantity, 0
    );

    document.querySelectorAll("#cartCount").forEach(el => {
        el.textContent = count;
    });
}

updateCartCount();
