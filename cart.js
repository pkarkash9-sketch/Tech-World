// TECHWORLD CART PAGE

function getCartItems() {
    try {
        return JSON.parse(localStorage.getItem("cartItems")) || [];
    } catch (error) {
        return [];
    }
}

function saveCartItems(items) {
    localStorage.setItem("cartItems", JSON.stringify(items));
}

function formatPrice(value) {
    return "Rs. " + Number(value || 0).toLocaleString("en-PK");
}

// UPDATE CART COUNT
function updateCartCount() {
    var items = getCartItems();
    var count = 0;

    for (var i = 0; i < items.length; i++) {
        count += Number(items[i].quantity) || 0;
    }

    var badges = document.querySelectorAll("#cartCount");

    for (var j = 0; j < badges.length; j++) {
        badges[j].textContent = count;
    }
}

// DISPLAY CART
function renderCart() {
    var items = getCartItems();

    var container = document.getElementById("cartContainer");
    var totalElement = document.getElementById("cartTotal");
    var checkoutButton = document.getElementById("checkoutBtn");

    if (!container || !totalElement || !checkoutButton) return;

    updateCartCount();

    if (items.length === 0) {
        container.innerHTML =
            '<div class="empty-cart"><h2>Your cart is empty</h2><p>Add products to your cart to see them here.</p></div>';

        totalElement.textContent = formatPrice(0);
        checkoutButton.disabled = true;
        return;
    }

    checkoutButton.disabled = false;

    var total = 0;
    var html = "";

    for (var i = 0; i < items.length; i++) {
        var item = items[i];

        var price = Number(item.price) || 0;
        var quantity = Math.max(1, Number(item.quantity) || 1);
        var subtotal = price * quantity;

        total += subtotal;

        var image = item.image || "";
        var name = item.name || "Product";

        html +=
            '<article class="cart-item">' +
                '<img src="' + image + '" alt="Product image" onerror="this.style.visibility=\'hidden\'">' +
                '<div class="cart-item-info">' +
                    '<h3>' + escapeCartText(name) + '</h3>' +
                    '<p>Price: ' + formatPrice(price) + '</p>' +
                    '<div class="quantity-controls">' +
                        '<button type="button" onclick="changeCartQuantity(' + i + ',-1)">−</button>' +
                        '<strong>' + quantity + '</strong>' +
                        '<button type="button" onclick="changeCartQuantity(' + i + ',1)">+</button>' +
                    '</div>' +
                    '<p class="item-subtotal">Subtotal: ' + formatPrice(subtotal) + '</p>' +
                '</div>' +
                '<button class="remove-btn" type="button" onclick="removeCartItem(' + i + ')">Remove</button>' +
            '</article>';
    }

    container.innerHTML = html;
    totalElement.textContent = formatPrice(total);
}

// ESCAPE PRODUCT NAME
function escapeCartText(value) {
    return String(value).replace(/[&<>"']/g, function(character) {
        var replacements = {
            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#39;"
        };

        return replacements[character];
    });
}

// CHANGE QUANTITY
function changeCartQuantity(index, change) {
    var items = getCartItems();

    if (!items[index]) return;

    items[index].quantity =
        (Number(items[index].quantity) || 1) + change;

    if (items[index].quantity <= 0) {
        items.splice(index, 1);
    }

    saveCartItems(items);
    renderCart();
}

// REMOVE PRODUCT
function removeCartItem(index) {
    var items = getCartItems();

    items.splice(index, 1);

    saveCartItems(items);
    renderCart();
}

// CLEAR CART
function clearCart() {
    localStorage.removeItem("cartItems");
    renderCart();
}

// CHECKOUT
function goToCheckout() {
    if (getCartItems().length === 0) {
        alert("Your cart is empty!");
        return;
    }

    window.location.href = "checkout.html";
}

// PAGE EVENTS
document.addEventListener("DOMContentLoaded", function() {

    var clearButton = document.getElementById("clearCartBtn");
    var checkoutButton = document.getElementById("checkoutBtn");

    if (clearButton) {
        clearButton.addEventListener("click", clearCart);
    }

    if (checkoutButton) {
        checkoutButton.addEventListener("click", goToCheckout);
    }

    renderCart();
});

// IMPORTANT: UPDATE WHEN RETURNING TO CART PAGE
window.addEventListener("pageshow", function() {
    renderCart();
});

// UPDATE WHEN CART CHANGES IN ANOTHER TAB
window.addEventListener("storage", function(event) {
    if (event.key === "cartItems") {
        renderCart();
    }
});

// UPDATE WHEN PAGE BECOMES VISIBLE AGAIN
document.addEventListener("visibilitychange", function() {
    if (!document.hidden) {
        renderCart();
    }
});
