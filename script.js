const productsContainer = document.getElementById("products");
const searchInput = document.getElementById("search");

searchInput.addEventListener("input", () => {
  const value = searchInput.value.toLowerCase();

  const cards = document.querySelectorAll(".card");

  cards.forEach(card => {
    const title = card.querySelector("h3")
                      .innerText
                      .toLowerCase();

    if(title.includes(value)){
      card.style.display = "block";
    }else{
      card.style.display = "none";
    }
  });
});

fetch("https://dummyjson.com/products?limit=194")
  .then((response) => response.json())
  .then((data) => {

    data.products.forEach((product) => {

      productsContainer.innerHTML += `
        <div class="card">
            <img src="${product.thumbnail}">
            <h3>${product.title}</h3>
            <p>₹ ${product.price}</p>

            <button onclick="openProduct(${product.id})">
                View Details
            </button>
        </div>
      `;
    });

  })
  .catch((error)=>{
      console.log(error);
  });

function openProduct(id){
    window.location.href = `product.html?id=${id}`;
}

let cart = JSON.parse(localStorage.getItem("cart")) || [];

const cartCount = document.getElementById("cart-count");

if(cartCount){
    cartCount.innerText = cart.length;
}