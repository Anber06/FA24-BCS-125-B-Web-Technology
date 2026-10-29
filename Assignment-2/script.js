const LIMIT = 3;   // (N mod 4) + 2 = (25 mod 4) + 2 = 3
let cart = [];

const badge = document.getElementById("badge");
const miniCart = document.getElementById("mini-cart");
const cartLink = document.getElementById("cart-link");
const list = document.getElementById("cart-list");
const total = document.getElementById("cart-total");
const buttons = document.querySelectorAll(".product button");

// Add to cart: read name and price from the card itself
buttons.forEach(function (button) {
  button.addEventListener("click", function () {
    const card = button.closest(".product");
    const name = card.querySelector("h3").textContent;
    const priceText = card.querySelector(".price").textContent;
    const price = parseFloat(priceText.replace(/,/g, "").match(/\d+(\.\d+)?/)[0]);

    cart.push({ name: name, price: price });
    render();
  });
});

// Cart icon: open / close the mini cart
cartLink.addEventListener("click", function (e) {
  e.preventDefault();
  miniCart.hidden = !miniCart.hidden;
});

// Remove button inside the mini cart
list.addEventListener("click", function (e) {
  if (e.target.tagName === "BUTTON") {
    cart.splice(e.target.dataset.index, 1);
    render();
  }
});

// Redraw badge, list, total and buttons
function render() {
  badge.textContent = cart.length;

  let html = "";
  cart.forEach(function (item, i) {
    html += "<li>" + item.name + " - Rs." + item.price.toLocaleString() +
            ' <button data-index="' + i + '">Remove</button></li>';
  });
  list.innerHTML = html;

  total.textContent = cart.reduce(function (sum, item) {
    return sum + item.price;
  }, 0).toLocaleString();

  buttons.forEach(function (button) {
    const name = button.closest(".product").querySelector("h3").textContent;
    const count = cart.filter(function (item) { return item.name === name; }).length;
    button.disabled = count >= LIMIT;
    button.textContent = count >= LIMIT ? "Limit reached" : "Add to cart";
  });
}