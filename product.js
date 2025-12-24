const productRaw = localStorage.getItem("product");

if (!productRaw) {
  alert("No product found. Redirecting...");
  window.location.href = "products.html";
}

const product = JSON.parse(productRaw);

// DEBUG (remove later)
console.log("Loaded product:", product);

// Dummy price (recipes API has no price)
const price = (Math.random() * 40 + 20).toFixed(2);
const reviews = Math.floor(Math.random() * 100 + 20);

// DOM injection
document.getElementById("productImage").src = product.image;
document.getElementById("productName").innerText = product.name;
document.getElementById("productPrice").innerText = `$${price}`;
document.getElementById("productRating").innerText = `(${product.rating})`;
document.getElementById("productReviews").innerText = `${reviews} Reviews`;

document.getElementById("productDescription").innerText =
  "Your new cooking BFF! You can add this to virtually everything — rice, meat, tofu, ramen, burgers, and more.";

document.getElementById("productIngredients").innerText =
  product.ingredients.join(", ");

let cart = Number(localStorage.getItem("cart")) || 0;

// Display initial cart counter
function displayCartCounter() {
  const cartDisplay = document.getElementById("cartCounter");
  if (cartDisplay) {
    cartDisplay.innerText = `Items in Cart: ${cart}`;
  }
}

// Initial display
displayCartCounter();

function addToCart() {
  cart++;
  localStorage.setItem("cart", cart);
  displayCartCounter();
  alert(`Added to cart! Total items: ${cart}`);
}

function increaseCart() {
  cart++;
  localStorage.setItem("cart", cart);
  displayCartCounter();
}

function decreaseCart() {
  if (cart > 0) {
    cart--;
    localStorage.setItem("cart", cart);
    displayCartCounter();
  }
}
