const cartItems = document.getElementById("cart-items");
const totalPrice = document.getElementById("total-price");

let cart = JSON.parse(localStorage.getItem("cart")) || [];

if (cart.length === 0) {
    cartItems.innerHTML = `
        <div class="empty-cart">
            <h2>🛒 Your Cart is Empty</h2>
        </div>
    `;
}

let total = 0;

cart.forEach(item => {

    fetch(`https://dummyjson.com/products/${item.id}`)
        .then(res => res.json())
        .then(product => {

            let itemTotal = product.price * item.quantity;

            total += itemTotal;

            cartItems.innerHTML += `
                <div class="card">

                    <img src="${product.thumbnail}" alt="${product.title}">

                    <div class="card-info">
                        <h3>${product.title}</h3>

                        <p>Price: ₹${product.price}</p>
                        <p>Quantity: ${item.quantity}</p>
                        <p>Total: ₹${itemTotal.toFixed(2)}</p>
                    </div>

                    <button onclick="removeItem(${item.id})">
                        Remove
                    </button>

                </div>
            `;

            totalPrice.innerText =
                `Grand Total: ₹${total.toFixed(2)}`;
        });
});

function removeItem(id) {

    let cart =
        JSON.parse(localStorage.getItem("cart")) || [];

    cart = cart.filter(item => item.id !== id);

    localStorage.setItem(
        "cart",
        JSON.stringify(cart)
    );

    location.reload();
}