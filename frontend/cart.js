const CART_API = "http://localhost:5000/api/cart";

const ORDER_API = "http://localhost:5000/api/orders";

const token = localStorage.getItem("token");

const cartItemsDiv = document.getElementById("cart-items");

let cartItems = [];

async function fetchCart() {

  const response = await fetch(CART_API,{
    headers:{
      Authorization:`Bearer ${token}`
    }
  });

  cartItems = await response.json();

  cartItemsDiv.innerHTML = "";

  let total = 0;

  cartItems.forEach(item => {

    total += 1000;

    cartItemsDiv.innerHTML += `
      <div class="card">

        <h3>Product ID: ${item.productId}</h3>

        <p>Quantity: ${item.quantity}</p>

      </div>
    `;
  });

  cartItemsDiv.innerHTML += `
    <h2>Total: ₹${total}</h2>
  `;
}

async function placeOrder() {

  let total = cartItems.length * 1000;

  await fetch(ORDER_API,{
    method:"POST",
    headers:{
      "Content-Type":"application/json",
      Authorization:`Bearer ${token}`
    },
    body:JSON.stringify({
      products: cartItems,
      totalAmount: total
    })
  });

  alert("Order Placed Successfully");
}

fetchCart();