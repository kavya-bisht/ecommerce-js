let cart = JSON.parse(localStorage.getItem("cart")) || [];

function addToCart(id) {
  const item = products.find((p) => p.id === id);
  cart.push(item);
  localStorage.setItem("cart", JSON.stringify(cart));
  updateCartCount();
}

function updateCartCount() {
  document.getElementById("cartCount").innerText = cart.length;
}

updateCartCount();
