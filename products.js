const productGrid = document.getElementById("productGrid");
const ratingFilter = document.getElementById("ratingFilter");
const sortBy = document.getElementById("sortBy");

let products = [];

async function fetchProducts() {
  const res = await fetch("https://dummyjson.com/recipes");
  const data = await res.json();
  products = data.recipes;
  renderProducts(products);
}

function renderProducts(data) {
  productGrid.innerHTML = "";

  data.forEach(product => {
    const card = document.createElement("div");
    card.className = "bg-white p-4 rounded shadow cursor-pointer";

    card.innerHTML = `
      <img src="${product.image}" class="h-40 w-full object-cover mb-3">
      <h3 class="text-sm font-semibold">${product.name}</h3>
      <p>⭐ ${product.rating}</p>
    `;

    card.onclick = () => {
      localStorage.setItem("product", JSON.stringify(product));
      location.href = "product.html";
    };

    productGrid.appendChild(card);
  });
}

function applyFilters() {
  let filtered = [...products];

  if (ratingFilter.value) {
    filtered = filtered.filter(p => p.rating >= ratingFilter.value);
  }

  if (sortBy.value === "az") {
    filtered.sort((a, b) => a.name.localeCompare(b.name));
  }

  if (sortBy.value === "rating") {
    filtered.sort((a, b) => b.rating - a.rating);
  }

  renderProducts(filtered);
}

ratingFilter.onchange = applyFilters;
sortBy.onchange = applyFilters;

fetchProducts();
