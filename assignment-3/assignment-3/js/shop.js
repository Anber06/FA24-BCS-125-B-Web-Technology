const createCard = (product) => `
  <div class="col-12 col-sm-6 col-lg-3">
    <div class="product">
      <a href="product.html?id=${product.id}">
        <img src="${product.image}" alt="${product.name}">
        <h3>${product.name}</h3>
        <p class="price">${formatPrice(product.price)}</p>
      </a>
      <button data-id="${product.id}">Add to cart</button>
    </div>
  </div>
`;

const showProducts = async () => {
  const grids = document.querySelectorAll(".product-grid");

  try {
    const products = await loadProducts();

    grids.forEach((grid) => {
      const list = products.filter((product) => product.category === grid.dataset.category);
      grid.innerHTML = list.map(createCard).join("");
    });
  } catch {
    grids.forEach((grid) => {
      grid.innerHTML = `<p class="col-12">Sorry, the products could not be loaded.</p>`;
    });
  }
};

const listenForAddToCart = () => {
  document.querySelector("main").addEventListener("click", (event) => {
    if (event.target.dataset.id) {
      addToCart(Number(event.target.dataset.id), 1);
      updateBadge();
    }
  });
};

listenForAddToCart();
showProducts();
