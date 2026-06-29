const productContainer = document.getElementById("product-details");

//Get id from Url
const params = new URLSearchParams(window.location.search);
const id = params.get("id");

// API call
fetch(`https://dummyjson.com/products/${id}`)
  .then(response => response.json())
  .then(product => {

    productContainer.innerHTML = `
      <div class="card">
        <img src="${product.thumbnail}" alt="${product.title}">
        
        <h2>${product.title}</h2>
        
        <p>${product.description}</p>
        
        <h3>₹ ${product.price}</h3>

        <p>⭐ Rating: ${product.rating}</p>

        <button onclick="addToCart(${product.id})">
          Add To Cart
        </button>

        <button onclick="goToCart()">
         Go To Cart
        </button>
      </div>
    `;
  })
  .catch(error => console.log(error));

function addToCart(id) {

    let cart = JSON.parse(localStorage.getItem("cart")) || [];

    let existing = cart.find(item => item.id === id);

    if (existing) {
        existing.quantity++;
    } else {
        cart.push({
            id: id,
            quantity: 1
        });
    }

    localStorage.setItem("cart", JSON.stringify(cart));

    alert("Added To Cart");
}
  function goToCart(){
    window.location.href = "cart.html";
} 

let cart = JSON.parse(localStorage.getItem("cart")) || [];

const cartCount = document.getElementById("cart-count");

if(cartCount){
    cartCount.innerText = cart.length;
}
