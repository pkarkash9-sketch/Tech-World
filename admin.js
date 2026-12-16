import { auth, db } from "./firebase.js";

import {
    signInWithEmailAndPassword,
    signOut,
    onAuthStateChanged
} from "https://www.gstatic.com/firebasejs/11.0.0/firebase-auth.js";

import {
    collection,
    getDocs,
    doc,
    updateDoc,
    query,
    orderBy
} from "https://www.gstatic.com/firebasejs/11.0.0/firebase-firestore.js";

const ADMIN_UID = "9Njfrnpra9SKwzzzauMAAwyKFsW2";

const loginBox = document.getElementById("loginBox");
const loginBtn = document.getElementById("loginBtn");
const loginMessage = document.getElementById("loginMessage");

const dashboardStats = document.getElementById("dashboardStats");
const ordersContainer = document.getElementById("ordersContainer");

// ADMIN LOGIN
loginBtn.addEventListener("click", async function () {
    loginMessage.textContent = "";

    const email = document.getElementById("adminEmail").value.trim();
    const password = document.getElementById("adminPassword").value;

    try {
        const result = await signInWithEmailAndPassword(
            auth,
            email,
            password
        );

        if (result.user.uid !== ADMIN_UID) {
            await signOut(auth);
            loginMessage.textContent = "Not authorized!";
        }

    } catch (error) {
        loginMessage.textContent = error.message;
    }
});

// CHECK ADMIN LOGIN
onAuthStateChanged(auth, async function (user) {

    if (user && user.uid === ADMIN_UID) {
        loginBox.style.display = "none";
        await loadOrders();

    } else {
        loginBox.style.display = "block";
        ordersContainer.textContent = "";
    }

});

// SAFE TEXT
function addText(parent, tag, text) {
    const element = document.createElement(tag);
    element.textContent = text;
    parent.appendChild(element);
    return element;
}

// LOAD ORDERS
async function loadOrders() {

    ordersContainer.textContent = "Loading orders...";

    try {
        const ordersQuery = query(
            collection(db, "orders"),
            orderBy("createdAt", "desc")
        );

        const snapshot = await getDocs(ordersQuery);

        const orders = snapshot.docs.map(document => ({
            id: document.id,
            ...document.data()
        }));

        const totalSales = orders.reduce(
            (sum, order) => sum + Number(order.total || 0),
            0
        );

        const pendingOrders = orders.filter(
            order => order.status === "Pending"
        ).length;

        dashboardStats.innerHTML = "";

        addText(
            dashboardStats,
            "h3",
            "Total Orders: " + orders.length
        );

        addText(
            dashboardStats,
            "h3",
            "Total Sales: Rs. " + totalSales.toLocaleString("en-PK")
        );

        addText(
            dashboardStats,
            "h3",
            "Pending Orders: " + pendingOrders
        );

        ordersContainer.innerHTML = "";

        if (orders.length === 0) {
            ordersContainer.textContent = "No orders found!";
            return;
        }

        orders.forEach(function (order, index) {

            const card = document.createElement("div");
            card.className = "admin-order-card";

            addText(card, "h3", "Order #" + (index + 1));
            addText(card, "p", "Order ID: " + order.id);

            // SUPPORT NEW AND OLD ORDER FORMATS
            let products = [];

            if (Array.isArray(order.products)) {
                products = order.products;
            } else if (order.product) {
                products = [{
                    name: order.product,
                    price: order.price || 0,
                    quantity: order.quantity || 1,
                    subtotal: Number(order.price || 0) *
                        Number(order.quantity || 1)
                }];
            }

            addText(card, "h3", "Products:");

            products.forEach(function (product) {

                const productBox = document.createElement("div");
                productBox.style.padding = "10px";
                productBox.style.borderBottom = "1px solid #ddd";

                addText(
                    productBox,
                    "p",
                    "Product: " + (product.name || "Product")
                );

                addText(
                    productBox,
                    "p",
                    "Price: Rs. " +
                    Number(product.price || 0).toLocaleString("en-PK")
                );

                addText(
                    productBox,
                    "p",
                    "Quantity: " + Number(product.quantity || 1)
                );

                addText(
                    productBox,
                    "p",
                    "Subtotal: Rs. " +
                    Number(
                        product.subtotal ??
                        (Number(product.price || 0) *
                        Number(product.quantity || 1))
                    ).toLocaleString("en-PK")
                );

                card.appendChild(productBox);
            });

            addText(
                card,
                "h3",
                "Order Total: Rs. " +
                Number(order.total || 0).toLocaleString("en-PK")
            );

            addText(
                card,
                "p",
                "Customer: " +
                (order.firstName || "") + " " +
                (order.lastName || "")
            );

            addText(card, "p", "Email: " + (order.email || ""));
            addText(card, "p", "Phone: " + (order.phone || ""));
            addText(card, "p", "Address: " + (order.address || ""));
            addText(card, "p", "City: " + (order.city || ""));
            addText(card, "p", "Province: " + (order.province || ""));
            addText(card, "p", "Payment: " + (order.payment || ""));

            // ORDER DATE
            let dateText = "Date: Not available";

            if (order.createdAt && order.createdAt.toDate) {
                dateText =
                    "Date: " +
                    order.createdAt.toDate().toLocaleString("en-PK");
            }

            addText(card, "p", dateText);

            // ORDER STATUS
            const status = order.status || "Pending";

            addText(card, "h3", "Status: " + status);

            // COMPLETE ORDER
            if (status !== "Completed") {

                const button = document.createElement("button");

                button.textContent = "Mark as Completed";
                button.style.background = "#ff8c00";
                button.style.color = "white";
                button.style.padding = "12px 20px";
                button.style.border = "none";
                button.style.borderRadius = "6px";
                button.style.cursor = "pointer";

                button.addEventListener("click", async function () {

                    button.disabled = true;
                    button.textContent = "Updating...";

                    try {
                        await updateDoc(
                            doc(db, "orders", order.id),
                            { status: "Completed" }
                        );

                        await loadOrders();

                    } catch (error) {
                        alert("Status update failed: " + error.message);
                        button.disabled = false;
                        button.textContent = "Mark as Completed";
                    }

                });

                card.appendChild(button);

            } else {
                const completed = addText(
                    card,
                    "p",
                    "✓ Order Completed"
                );

                completed.style.color = "green";
            }

            ordersContainer.appendChild(card);

        });

    } catch (error) {

        console.error("Firestore Error:", error);

        ordersContainer.textContent =
            "Could not load orders: " + error.message;
    }
}
