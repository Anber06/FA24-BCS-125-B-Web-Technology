const nameField = {
  id: "name",
  pattern: /^[A-Za-z ]{3,}$/,
  message: "Enter at least 3 letters. Only letters and spaces.",
};

const emailField = {
  id: "email",
  pattern: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
  message: "Enter a valid email, like name@example.com.",
};

const getCart = () => JSON.parse(localStorage.getItem("cart")) || [];

const saveCart = (cart) => {
  localStorage.setItem("cart", JSON.stringify(cart));
};

const limitQty = (qty) => Math.min(10, Math.max(1, qty));

const addToCart = (id, qty) => {
  const cart = getCart();
  const item = cart.find((cartItem) => cartItem.id === id);

  if (item) {
    item.qty = limitQty(item.qty + qty);
  } else {
    cart.push({ id, qty: limitQty(qty) });
  }

  saveCart(cart);
};

const cartCount = () => getCart().reduce((total, item) => total + item.qty, 0);

const formatPrice = (price) =>
  `Rs.${price.toLocaleString("en-US", { minimumFractionDigits: 2 })}`;

const getJson = async (url) => {
  const response = await fetch(url);
  if (!response.ok) {
    throw new Error("Request failed");
  }
  return response.json();
};

const postJson = (url, body) =>
  fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });

const loadProducts = () => getJson("/api/products");

const loadProduct = (id) => getJson(`/api/products/${id}`);

const updateBadge = () => {
  document.querySelector("#cart-count").textContent = cartCount();
};

const readValue = (id) => document.querySelector(`#${id}`).value.trim();

const showError = (input, message) => {
  input.classList.toggle("input-error", message !== "");
  document.querySelector(`#${input.id}-error`).textContent = message;
};

const validateField = (field) => {
  const isValid = field.pattern.test(readValue(field.id));
  showError(document.querySelector(`#${field.id}`), isValid ? "" : field.message);
  return isValid;
};

const showFormMessage = (message) => {
  document.querySelector(".form-message").textContent = message;
};

const listenForForm = (form, fields, onValid) => {
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    showFormMessage("");
    const results = fields.map(validateField);
    if (results.every((isValid) => isValid)) {
      onValid();
    }
  });

  form.addEventListener("input", (event) => {
    showError(event.target, "");
  });
};

updateBadge();
