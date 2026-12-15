const order = JSON.parse(localStorage.getItem("latestOrder"));
const orderDetails = document.getElementById("orderDetails");

function formatPrice(price) {
    return "Rs. " + Number(price || 0).toLocaleString("en-PK");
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

if (order && orderDetails) {

    // Support both old single-product orders and new multi-product orders
    const products = Array.isArray(order.products)
        ? order.products
        : [{
            name: order.product,
            price: order.price,
            quantity: order.quantity,
            subtotal: Number(order.price) * Number(order.quantity)
        }];

    const productHTML = products.map(item => `
        <div style="padding:10px 0;border-bottom:1px solid #ddd;">
            <p><strong>Product:</strong> ${escapeHTML(item.name)}</p>
            <p><strong>Price:</strong> ${formatPrice(item.price)}</p>
            <p><strong>Quantity:</strong> ${Number(item.quantity) || 1}</p>
            <p><strong>Subtotal:</strong> ${formatPrice(
                item.subtotal ?? Number(item.price) * Number(item.quantity)
            )}</p>
        </div>
    `).join("");

    const total = Number(order.total || 0);

    orderDetails.innerHTML = `
        <h3>Order Details</h3>

        ${productHTML}

        <h3>Total: ${formatPrice(total)}</h3>

        <p><strong>Order ID:</strong> ${escapeHTML(order.id)}</p>
        <p><strong>Payment:</strong> ${escapeHTML(order.payment)}</p>

        <hr>

        <h3>Customer Information</h3>

        <p><strong>Name:</strong>
            ${escapeHTML(order.firstName)} ${escapeHTML(order.lastName)}
        </p>

        <p><strong>Phone:</strong> ${escapeHTML(order.phone)}</p>
        <p><strong>Address:</strong> ${escapeHTML(order.address)}</p>
        <p><strong>City:</strong> ${escapeHTML(order.city)}</p>
        <p><strong>Province:</strong> ${escapeHTML(order.province)}</p>
    `;

    const message = `
New TechWorld Order!

Order ID: ${order.id}

${products.map((item, index) => `
Product ${index + 1}: ${item.name}
Price: Rs. ${item.price}
Quantity: ${item.quantity}
Subtotal: Rs. ${item.subtotal ?? Number(item.price) * Number(item.quantity)}
`).join("\n")}

Total: Rs. ${total}

Customer: ${order.firstName} ${order.lastName}
Phone: ${order.phone}
Address: ${order.address}
City: ${order.city}
Province: ${order.province}
Payment: ${order.payment}
`;

    const whatsappButton = document.createElement("button");

    whatsappButton.type = "button";
    whatsappButton.textContent = "Send Order on WhatsApp";

    whatsappButton.addEventListener("click", () => {

        const YOUR_NUMBER = "923448692360";

        const whatsappURL =
            "https://wa.me/" + YOUR_NUMBER +
            "?text=" + encodeURIComponent(message);

        window.open(whatsappURL, "_blank", "noopener,noreferrer");
    });

    orderDetails.appendChild(whatsappButton);

} else {
    orderDetails.textContent = "No order found.";
}
