let cart = [];

// Add item to cart
function addToCart(name, price) {
  const existing = cart.find(item => item.name === name);
  if (existing) {
    existing.quantity += 1;
  } else {
    cart.push({ name, price, quantity: 1 });
  }
  updateCartDisplay();
  updatePopupCart();
}

// Toggle Cart Popup
function toggleCart() {
  const popup = document.getElementById("cart-popup");
  popup.style.display = popup.style.display === "block" ? "none" : "block";
}

// Update Popup Cart Display
function updatePopupCart() {
  const cartDiv = document.getElementById("cart-items-popup");
  const totalSpan = document.getElementById("cart-total-popup");
  if (!cartDiv) return;
  if (cart.length === 0) {
    cartDiv.innerHTML = "<p>No items in cart yet.</p>";
    totalSpan.innerText = "0.00";
    return;
  }
  cartDiv.innerHTML = "";
  let total = 0;
  cart.forEach((item, index) => {
    total += item.price * item.quantity;
    const div = document.createElement("div");
    div.innerHTML = `${item.name} x${item.quantity} - $${(item.price*item.quantity).toFixed(2)}
    <button style="margin-left:5px;" onclick="removeItem(${index})">❌</button>`;
    cartDiv.appendChild(div);
  });
  totalSpan.innerText = total.toFixed(2);
}

// Remove item from cart
function removeItem(index) {
  cart.splice(index,1);
  updatePopupCart();
  updateCartDisplay();
}

// Mini cart display (for order page)
function updateCartDisplay() {
  const cartDiv = document.getElementById("cart-items");
  const totalSpan = document.getElementById("cart-total");
  if (!cartDiv) return;
  if (cart.length === 0) {
    cartDiv.innerHTML = "<p>No items in cart yet.</p>";
    totalSpan.innerText = "0.00";
    return;
  }
  cartDiv.innerHTML = "";
  let total = 0;
  cart.forEach(item => {
    total += item.price * item.quantity;
    const p = document.createElement("p");
    p.innerText = `${item.name} x${item.quantity} - $${(item.price*item.quantity).toFixed(2)}`;
    cartDiv.appendChild(p);
  });
  totalSpan.innerText = total.toFixed(2);
}

// Checkout function
function checkout() {
  if (cart.length === 0) {
    alert("Your cart is empty! 🎄");
    return;
  }
  alert("Thank you for your order! We will contact you soon. 🎁");
  cart = [];
  updatePopupCart();
  updateCartDisplay();
  toggleCart();
}
