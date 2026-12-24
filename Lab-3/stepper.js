let count = 1;
const qty = document.getElementById("qty");

document.getElementById("plus").onclick = function () {
  count++;
  qty.textContent = count;
};

document.getElementById("minus").onclick = function () {
  if (count > 1) {
    count--;
    qty.textContent = count;
  }
};
