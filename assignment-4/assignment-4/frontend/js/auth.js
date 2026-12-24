const form = document.querySelector("#auth-form");

form.addEventListener("submit", async (event) => {
  event.preventDefault();

  // data-type is "login" or "register"
  const response = await fetch(`/api/auth/${form.dataset.type}`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(Object.fromEntries(new FormData(form))),
  });
  const data = await response.json();

  if (response.ok) {
    localStorage.setItem("token", data.token);
    location.href = "index.html";
  } else {
    document.querySelector("#message").textContent = data.message;
  }
});
