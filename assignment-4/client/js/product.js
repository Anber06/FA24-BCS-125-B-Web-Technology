const fillProduct = (product) => {
  document.title = `${product.name} - NeutraGlow`;
  document.querySelector("h1").textContent = product.name;
  document.querySelector(".price").textContent = formatPrice(product.price);
  document.querySelector("#description").textContent = product.description;
  document.querySelector("#ingredients").textContent = product.ingredients;
  document.querySelector("#how-to-use").textContent = product.howToUse;

  const picture = document.querySelector(".product-photo");
  picture.src = product.largeImage || product.image;
  picture.alt = product.name;
};

const readQty = () => {
  const input = document.querySelector("#quantity");
  const qty = limitQty(Math.round(Number(input.value)));
  input.value = qty;
  return qty;
};

const listenForAddToCart = (id) => {
  document.querySelector(".buy-btn").addEventListener("click", () => {
    addToCart(id, readQty());
    updateBadge();
  });
};

const showProduct = async () => {
  try {
    const id = new URLSearchParams(location.search).get("id");
    const product = await loadProduct(id);
    fillProduct(product);
    listenForAddToCart(product._id);
  } catch {
    document.querySelector("main").innerHTML = `
      <p>Sorry, this product could not be loaded.
        <a class="shop-link" href="index.html">Back to the shop</a></p>
    `;
  }
};

showProduct();
