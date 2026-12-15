// TechWorld cart page
// Uses the same localStorage key as the Add to Cart code: cartItems.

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
  return "Rs. " + Number(value || 0).toLocaleString();
}

function renderCart() {
  const items = getCartItems();
  const container = document.getElementById("cartContainer");
  const totalElement = document.getElementById("cartTotal");
  const checkoutButton = document.getElementById("checkoutBtn");

  if (!items.length) {
    container.innerHTML = '<div class="empty-cart"><h2>Your cart is empty</h2><p>Add products to your cart to see them here.</p></div>';
    totalElement.textContent = formatPrice(0);
    checkoutButton.disabled = true;
    return;
  }

  checkoutButton.disabled = false;
  let total = 0;

  container.innerHTML = items.map((item, index) => {
    const price = Number(item.price) || 0;
    const quantity = Math.max(1, Number(item.quantity) || 1);
    const subtotal = price * quantity;
    total += subtotal;

    const image = item.image || "";
    const name = item.name || "Product";

    return `
      <article class="cart-item">
        <img src="${image}" alt="${name.replace(/&/g, "&amp;").replace(/"/g, "&quot;")}"
             onerror="this.style.visibility='hidden'">
        <div class="cart-item-info">
          <h3>${name}</h3>
          <p>Price: ${formatPrice(price)}</p>
          <div class="quantity-controls">
            <button type="button" onclick="changeCartQuantity(${index}, -1)" aria-label="Decrease quantity">−</button>
            <strong>${quantity}</strong>
            <button type="button" onclick="changeCartQuantity(${index}, 1)" aria-label="Increase quantity">+</button>
          </div>
          <p class="item-subtotal">Subtotal: ${formatPrice(subtotal)}</p>
        </div>
        <button class="remove-btn" type="button" onclick="removeCartItem(${index})">Remove</button>
      </article>
    `;
  }).join("");

  totalElement.textContent = formatPrice(total);
}

function changeCartQuantity(index, change) {
  const items = getCartItems();
  if (!items[index]) return;

  items[index].quantity = (Number(items[index].quantity) || 1) + change;
  if (items[index].quantity <= 0) items.splice(index, 1);

  saveCartItems(items);
  renderCart();
}

function removeCartItem(index) {
  const items = getCartItems();
  items.splice(index, 1);
  saveCartItems(items);
  renderCart();
}

document.getElementById("clearCartBtn").addEventListener("click", () => {
  localStorage.removeItem("cartItems");
  renderCart();
});

document.getElementById("checkoutBtn").addEventListener("click", () => {
  // Your existing checkout page may need updating to read all cartItems.
  window.location.href = "checkout.html";
});

renderCart();
