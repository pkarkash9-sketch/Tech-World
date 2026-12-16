// =====================================
// TECHWORLD PRODUCTS
// =====================================

var products = [
    {id:1,name:"Wireless Earbuds Pro",price:1799,oldPrice:2999,image:"earbuds.jpg",description:"Wireless earbuds for everyday listening."},
    {id:2,name:"Smart Watch Series 9",price:2999,oldPrice:4599,image:"smartwatch.jpg",description:"Smart watch with a modern design."},
    {id:3,name:"Premium Smartphone",price:45999,oldPrice:52999,image:"phone.jpg",description:"Premium smartphone for everyday use."},
    {id:4,name:"Fast Charger 33W",price:699,oldPrice:999,image:"charger.jpg",description:"33W fast charger for compatible devices."},
    {id:5,name:"Power Bank 20000mAh",price:1099,oldPrice:1999,image:"powerbank.jpg",description:"20000mAh portable power bank."},
    {id:6,name:"Wireless Headphones",price:2499,oldPrice:3499,image:"headphones.jpg",description:"Wireless headphones for music and calls."},
    {id:7,name:"Premium Mobile Cover",price:499,oldPrice:999,image:"cover.jpg",description:"Premium mobile cover."},
    {id:8,name:"Bluetooth Speaker",price:1999,oldPrice:2999,image:"speaker.jpg",description:"Bluetooth speaker for wireless music."},
    {id:9,name:"Fast Charging Cable",price:399,oldPrice:699,image:"cable.jpg",description:"Fast charging cable."},
    {id:10,name:"Everyday Smartphone",price:32999,oldPrice:37999,image:"phone2.jpg",description:"Smartphone for everyday use."}
];

function formatPrice(price) {
    return "Rs. " + Number(price).toLocaleString("en-PK");
}

function openProduct(productId) {
    var product = null;

    for (var i = 0; i < products.length; i++) {
        if (products[i].id === Number(productId)) {
            product = products[i];
            break;
        }
    }

    if (!product) return;

    localStorage.setItem("selectedProduct", JSON.stringify(product));
    window.location.href = "product.html";
}

function showProducts(productList) {
    var productGrid = document.getElementById("productGrid");

    if (!productGrid) return;

    if (!productList) {
        productList = products;
    }

    productGrid.innerHTML = "";

    if (productList.length === 0) {
        productGrid.innerHTML = "<p>No products found.</p>";
        return;
    }

    for (var i = 0; i < productList.length; i++) {
        var product = productList[i];

        var card = document.createElement("div");
        card.className = "product-card";

        card.innerHTML =
            '<img src="' + product.image + '" alt="' + product.name + '" class="product-image">' +
            '<h3 class="product-name">' + product.name + '</h3>' +
            '<div class="rating">★★★★★</div>' +
            '<div class="price">' + formatPrice(product.price) +
            '<span class="old-price">' + formatPrice(product.oldPrice) + '</span></div>' +
            '<button class="buy-btn view-details-btn" type="button">View Details →</button>';

        card.querySelector(".product-image").onclick = function(id) {
            return function() {
                openProduct(id);
            };
        }(product.id);

        card.querySelector(".product-name").onclick = function(id) {
            return function() {
                openProduct(id);
            };
        }(product.id);

        card.querySelector(".view-details-btn").onclick = function(id) {
            return function() {
                openProduct(id);
            };
        }(product.id);

        productGrid.appendChild(card);
    }
}

function searchProducts() {
    var searchInput = document.getElementById("searchInput");

    if (!searchInput) return;

    var searchValue = searchInput.value.toLowerCase().trim();
    var filteredProducts = [];

    for (var i = 0; i < products.length; i++) {
        if (products[i].name.toLowerCase().indexOf(searchValue) !== -1) {
            filteredProducts.push(products[i]);
        }
    }

    showProducts(filteredProducts);
}

function getCart() {
    try {
        return JSON.parse(localStorage.getItem("cartItems")) || [];
    } catch (error) {
        return [];
    }
}

function updateCartCount() {
    var cart = getCart();
    var count = 0;

    for (var i = 0; i < cart.length; i++) {
        count += Number(cart[i].quantity) || 0;
    }

    var elements = document.querySelectorAll("#cartCount");

    for (var i = 0; i < elements.length; i++) {
        elements[i].textContent = count;
    }
}

document.addEventListener("DOMContentLoaded", function() {
    showProducts();

    var searchButton = document.getElementById("searchBtn");

    if (searchButton) {
        searchButton.onclick = searchProducts;
    }

    var searchInput = document.getElementById("searchInput");

    if (searchInput) {
        searchInput.oninput = searchProducts;
    }

    updateCartCount();
});
