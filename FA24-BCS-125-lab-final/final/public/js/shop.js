document.querySelector("main").addEventListener("click", (event) => {
  if (event.target.dataset.id) {
    addToCart(event.target.dataset.id, 1);
    updateBadge();
  }
});
