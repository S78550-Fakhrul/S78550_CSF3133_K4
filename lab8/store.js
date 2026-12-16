// ===== CART DATA =====
let cart = [];                                       // each item: { name, price }

const cartCount = document.getElementById("cartCount");
const cartItems = document.getElementById("cartItems");
const cartTotal = document.getElementById("cartTotal");
const toastMessage = document.getElementById("toastMessage");
const toast = new bootstrap.Toast(document.getElementById("cartToast"), { delay: 2000 });

// ===== updateCart(): refresh the badge, the modal list and the total =====
function updateCart() {
  cartCount.textContent = cart.length;               // badge in the navbar
  cartItems.innerHTML = "";

  if (cart.length === 0) {
    cartItems.innerHTML = '<li class="list-group-item">Your cart is empty.</li>';
  }

  let total = 0;
  for (let i = 0; i < cart.length; i++) {
    total += cart[i].price;
    const li = document.createElement("li");
    li.className = "list-group-item d-flex justify-content-between";
    li.innerHTML = "<span>" + cart[i].name + "</span><span>RM " + cart[i].price.toFixed(2) + "</span>";
    cartItems.appendChild(li);
  }
  cartTotal.textContent = total.toFixed(2);
}

// ===== Add to Cart buttons =====
const buttons = document.querySelectorAll(".add-to-cart");
for (let i = 0; i < buttons.length; i++) {
  buttons[i].addEventListener("click", function () {
    const name = this.dataset.name;                   // read data-name from the button
    const price = parseFloat(this.dataset.price);     // read data-price as a number

    cart.push({ name: name, price: price });
    updateCart();

    toastMessage.textContent = name + " added to cart";   // toast confirms each item
    toast.show();
  });
}

// ===== Clear cart button in the modal =====
document.getElementById("clearCart").addEventListener("click", function () {
  cart = [];
  updateCart();
});

updateCart();                                         // show an empty cart on load