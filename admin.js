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
loginBtn.addEventListener("click", async () => {

    loginMessage.textContent = "";

    try {

        const email = document.getElementById("adminEmail").value.trim();
        const password = document.getElementById("adminPassword").value;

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
onAuthStateChanged(auth, async (user) => {

    if (user && user.uid === ADMIN_UID) {

        loginBox.style.display = "none";

        await loadOrders();

    } else {

        loginBox.style.display = "block";

    }

});

// LOAD ORDERS FROM FIRESTORE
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

        // DASHBOARD STATS
        const totalSales = orders.reduce(
            (sum, order) => sum + Number(order.total || 0),
            0
        );

        const pendingOrders = orders.filter(
            order => order.status === "Pending"
        ).length;

        dashboardStats.innerHTML = `
            <div class="admin-order-card">
                <h3>Total Orders</h3>
                <h2>${orders.length}</h2>
            </div>

            <div class="admin-order-card">
                <h3>Total Sales</h3>
                <h2>Rs. ${totalSales.toLocaleString("en-PK")}</h2>
            </div>

            <div class="admin-order-card">
                <h3>Pending Orders</h3>
                <h2>${pendingOrders}</h2>
            </div>
        `;

        ordersContainer.innerHTML = "";

        if (orders.length === 0) {

            ordersContainer.textContent = "No orders found!";
            return;

        }

        // DISPLAY ORDERS
        orders.forEach((order, index) => {

            const card = document.createElement("div");
            card.className = "admin-order-card";

            const details = [
                `Order #${index + 1}`,
                `Order ID: ${order.id}`,
                `Product: ${order.product || ""}`,
                `Price: Rs. ${order.price || 0}`,
                `Quantity: ${order.quantity || 0}`,
                `Total: Rs. ${order.total || 0}`,
                `Customer: ${order.firstName || ""} ${order.lastName || ""}`,
                `Email: ${order.email || ""}`,
                `Phone: ${order.phone || ""}`,
                `Address: ${order.address || ""}`,
                `City: ${order.city || ""}`,
                `Province: ${order.province || ""}`,
                `Payment: ${order.payment || ""}`
            ];

            details.forEach((text, i) => {

                const element = document.createElement(
                    i === 0 ? "h3" : "p"
                );

                element.textContent = text;
                card.appendChild(element);

            });

            // ORDER DATE
            const dateElement = document.createElement("p");

            if (order.createdAt && order.createdAt.toDate) {
                dateElement.textContent =
                    "Date: " + order.createdAt.toDate().toLocaleString("en-PK");
            } else {
                dateElement.textContent = "Date: Not available";
            }

            card.appendChild(dateElement);

            // ORDER STATUS
            const status = document.createElement("h3");

            status.textContent =
                "Status: " + (order.status || "Pending");

            card.appendChild(status);

            // COMPLETE ORDER BUTTON
            if (order.status !== "Completed") {

                const button = document.createElement("button");

                button.textContent = "Mark as Completed";

                button.style.background = "#ff8c00";
                button.style.color = "white";
                button.style.padding = "12px 20px";
                button.style.border = "none";
                button.style.borderRadius = "6px";
                button.style.cursor = "pointer";

                button.addEventListener("click", async () => {

                    button.disabled = true;
                    button.textContent = "Updating...";

                    try {

                        await updateDoc(
                            doc(db, "orders", order.id),
                            {
                                status: "Completed"
                            }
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

                const completed = document.createElement("p");

                completed.textContent = "✓ Order Completed";
                completed.style.color = "green";

                card.appendChild(completed);

            }

            ordersContainer.appendChild(card);

        });

    } catch (error) {

        console.error("Firestore Error:", error);

        ordersContainer.textContent =
            "Could not load orders: " + error.message;

    }

}
