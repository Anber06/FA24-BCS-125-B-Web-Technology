const getCart = () =>
  (JSON.parse(localStorage.getItem("cart")) || []).filter((item) => typeof item.id === "string");

const escapeHtml = (text) =>
  String(text).replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);

const saveCart = (cart) => {
  localStorage.setItem("cart", JSON.stringify(cart));
};

const addToCart = (id, qty) => {
  const cart = getCart();
  const item = cart.find((cartItem) => cartItem.id === id);

  if (item) {
    item.qty += qty;
  } else {
    cart.push({ id, qty });
  }

  saveCart(cart);
};

const cartCount = () => getCart().reduce((total, item) => total + item.qty, 0);

const formatPrice = (price) =>
  `Rs.${price.toLocaleString("en-US", { minimumFractionDigits: 2 })}`;

const loadProducts = async () => {
  const response = await fetch("/api/products");
  if (!response.ok) {
    throw new Error("Products could not be loaded");
  }
  return response.json();
};

const updateBadge = () => {
  document.querySelector("#cart-count").textContent = cartCount();
};

updateBadge();
