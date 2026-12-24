const search = document.getElementById("search");
const items = document.querySelectorAll("li");

search.oninput = function () {
  const text = search.value.toLowerCase();
  for (const item of items) {
    if (item.textContent.toLowerCase().includes(text)) {
      item.style.display = "";
    } else {
      item.style.display = "none";
    }
  }
};
