import { db } from "./firebase.js";

import {
    collection,
    addDoc,
    serverTimestamp
} from "https://www.gstatic.com/firebasejs/11.0.0/firebase-firestore.js";

const form = document.getElementById("orderForm");
const itemsContainer = document.getElementById("checkoutItems");
const grandTotalElement = document.getElementById("checkoutGrandTotal");
const submitButton = form.querySelector('[type="submit"]');

function formatPrice(price) {
    return "Rs. " + Number(price).toLocaleString("en-PK");
}

function escapeHTML(value) {
    return String(value ?? "").replace(/[&<>"']/g, char => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#039;"
    })[char]);
}

let orderItems = [];

try {
    const cartItems = JSON.parse(localStorage.getItem("cartItems")) || [];
    const selectedProduct = JSON.parse(localStorage.getItem("selectedProduct"));

    if (cartItems.length > 0) {
        orderItems = cartItems.map(item => ({
            id: item.id || "",
            name: item.name || "Product",
            price: Number(item.price),
            image: item.image || "",
            quantity: Math.max(1, Number(item.quantity) || 1)
        }));
    } else if (selectedProduct) {
        orderItems = [{
            id: selectedProduct.id || "",
            name: selectedProduct.name || "Product",
            price: Number(selectedProduct.price),
            image: selectedProduct.image || "",
            quantity: 1
        }];
    }
} catch (error) {
    console.error("Checkout data error:", error);
}

if (
    !orderItems.length ||
    orderItems.some(item =>
        !Number.isFinite(item.price) || item.price <= 0
    )
) {
    alert("No valid products found!");
    window.location.href = "index.html";
} else {

    function calculateTotal() {
        return orderItems.reduce(
            (sum, item) => sum + item.price * item.quantity,
            0
        );
    }

    function renderCheckout() {
        itemsContainer.innerHTML = orderItems.map((item, index) => `
            <div class="checkout-item"
                 style="display:flex;gap:15px;align-items:center;margin-bottom:20px;padding:12px;border-bottom:1px solid #ddd;">

                <img
                    src="${escapeHTML(item.image)}"
                    alt="${escapeHTML(item.name)}"
                    style="width:100px;height:100px;object-fit:contain;"
                >

                <div>
                    <h2>${escapeHTML(item.name)}</h2>

                    <p>Price: ${formatPrice(item.price)}</p>

                    <div class="quantity-control">
                        <button type="button"
                            class="decrease-item"
                            data-index="${index}">−</button>

                        <span>${item.quantity}</span>

                        <button type="button"
                            class="increase-item"
                            data-index="${index}">+</button>
                    </div>

                    <p>
                        Subtotal:
                        ${formatPrice(item.price * item.quantity)}
                    </p>
                </div>
            </div>
        `).join("");

        grandTotalElement.textContent =
            "Total: " + formatPrice(calculateTotal());
    }

    itemsContainer.addEventListener("click", event => {
        const increaseButton = event.target.closest(".increase-item");
        const decreaseButton = event.target.closest(".decrease-item");

        if (increaseButton) {
            const index = Number(increaseButton.dataset.index);
            orderItems[index].quantity++;
            renderCheckout();
        }

        if (decreaseButton) {
            const index = Number(decreaseButton.dataset.index);

            if (orderItems[index].quantity > 1) {
                orderItems[index].quantity--;
                renderCheckout();
            }
        }
    });

    renderCheckout();

    form.addEventListener("submit", async event => {
        event.preventDefault();

        if (!form.reportValidity()) return;

        submitButton.disabled = true;
        submitButton.textContent = "Processing...";

        try {
            const order = {
                products: orderItems.map(item => ({
                    id: item.id,
                    name: item.name,
                    price: item.price,
                    image: item.image,
                    quantity: item.quantity,
                    subtotal: item.price * item.quantity
                })),

                total: calculateTotal(),

                firstName: document.getElementById("firstName").value.trim(),
                lastName: document.getElementById("lastName").value.trim(),
                email: document.getElementById("email").value.trim(),
                phone: document.getElementById("phone").value.trim(),
                address: document.getElementById("address").value.trim(),
                city: document.getElementById("city").value.trim(),
                province: document.getElementById("province").value.trim(),

                payment: form.querySelector(
                    'input[name="payment"]:checked'
                )?.value || "Cash on Delivery",

                status: "Pending",
                createdAt: serverTimestamp()
            };

            const docRef = await addDoc(
                collection(db, "orders"),
                order
            );

            const localOrder = {
                ...order,
                id: docRef.id,
                createdAt: new Date().toLocaleString("en-PK")
            };

            localStorage.setItem(
                "latestOrder",
                JSON.stringify(localOrder)
            );

            localStorage.removeItem("cartItems");
            localStorage.removeItem("selectedProduct");

            alert("Your order has been placed successfully!");

            window.location.href = "success.html";

        } catch (error) {
            console.error("Order Error:", error);

            alert("Order could not be placed. Please try again.");

            submitButton.disabled = false;
            submitButton.textContent = "Place Order";
        }
    });
}
