const getCartItems = (products) => getCart().filter((c) => products.some((p) => p.id === c.id)).map((cartItem) => {
  const product = products.find((item) => item.id === cartItem.id);
  return { ...product, qty: cartItem.qty };
});

const createRow = (item) => `
  <div class="cart-row">
    <img class="cart-image" src="${escapeHtml(item.image)}" alt="${escapeHtml(item.name)}">
    <div class="cart-name">
      <h3>${escapeHtml(item.name)}</h3>
      <p class="price">${formatPrice(item.price)}</p>
    </div>
    <div class="cart-qty">
      <button class="qty-button" data-action="minus" data-id="${item.id}"
        aria-label="Decrease quantity">-</button>
      <span>${item.qty}</span>
      <button class="qty-button" data-action="plus" data-id="${item.id}"
        aria-label="Increase quantity">+</button>
    </div>
    <p class="line-total">${formatPrice(item.price * item.qty)}</p>
    <button class="remove-button" data-action="remove" data-id="${item.id}">Remove</button>
  </div>
`;

const createSummary = (items) => {
  const total = items.reduce((sum, item) => sum + item.price * item.qty, 0);

  return `
    <div class="cart-summary">
      <p class="cart-total">Total: ${formatPrice(total)}</p>
      <a class="buy-btn" href="/checkout">Checkout</a>
    </div>
  `;
};

const render = (products) => {
  const contents = document.querySelector("#cart-contents");
  const items = getCartItems(products);

  if (items.length === 0) {
    contents.innerHTML = `
      <p>Your cart is empty.</p>
      <a class="shop-link" href="/">Continue shopping</a>
    `;
  } else {
    contents.innerHTML = items.map(createRow).join("") + createSummary(items);
  }

};

const changeQty = (id, change) => {
  const cart = getCart();
  const item = cart.find((cartItem) => cartItem.id === id);
  item.qty = Math.max(1, item.qty + change);
  saveCart(cart);
};

const removeItem = (id) => {
  saveCart(getCart().filter((cartItem) => cartItem.id !== id));
};

const listenForCartButtons = (products) => {
  const contents = document.querySelector("#cart-contents");

  contents.addEventListener("click", (event) => {
    const action = event.target.dataset.action;
    const id = event.target.dataset.id;

    if (action === "plus") {
      changeQty(id, 1);
    } else if (action === "minus") {
      changeQty(id, -1);
    } else if (action === "remove") {
      removeItem(id);
    }

    if (action) {
      render(products);
    }
  });
};

const showCart = async () => {
  try {
    const products = await loadProducts();
    render(products);
    listenForCartButtons(products);
  } catch {
    document.querySelector("#cart-contents").innerHTML =
      `<p>Sorry, your cart could not be loaded.</p>`;
  }
};

showCart();