function displayProducts(list) {
  const container = document.getElementById("products");

  container.innerHTML = list
    .map(
      (item) => `
    <div class="product-card">
      <img src="${item.image}" />
      <h3>${item.name}</h3>
      <p>₹${item.price}</p>
      <p>⭐ ${item.rating}</p>
      <button onclick="addToCart(${item.id})">Add to Cart</button>
    </div>
  `
    )
    .join("");
}

displayProducts(products);

// FILTER BY CATEGORY
function filterCategory(cat) {
  if (cat === "all") return displayProducts(products);
  const filtered = products.filter((p) => p.category === cat);
  displayProducts(filtered);
}

// SORTING
function handleSort() {
  const value = document.getElementById("sort").value;

  if (value === "low") {
    const sorted = [...products].sort((a, b) => a.price - b.price);
    displayProducts(sorted);
  }
  if (value === "high") {
    const sorted = [...products].sort((a, b) => b.price - a.price);
    displayProducts(sorted);
  }
}
