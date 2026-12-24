const button = document.querySelector(".buy-btn");

button.addEventListener("click", () => {
  const input = document.querySelector("#quantity");
  input.value = Math.min(10, Math.max(1, Math.round(Number(input.value))));
  addToCart(button.dataset.id, Number(input.value));
  updateBadge();
});
