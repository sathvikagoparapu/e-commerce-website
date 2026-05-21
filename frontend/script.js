const API = "http://localhost:5000/api/products";

const productsDiv = document.getElementById("products");

async function fetchProducts() {

  const response = await fetch(API);

  const products = await response.json();

  productsDiv.innerHTML = "";

  products.forEach(product => {

    productsDiv.innerHTML += `
      <div class="card">

        <img src="${product.image}" width="100%">

        <h3>${product.name}</h3>

        <p>${product.description}</p>

        <h4>₹${product.price}</h4>

        <button onclick="addToCart('${product._id}')">
          Add to Cart
        </button>

      </div>
    `;
  });
}

async function addToCart(productId) {

  const token = localStorage.getItem("token");

  await fetch("http://localhost:5000/api/cart",{
    method:"POST",
    headers:{
      "Content-Type":"application/json",
      Authorization:`Bearer ${token}`
    },
    body:JSON.stringify({
      productId
    })
  });

  alert("Added to cart");
}

fetchProducts();