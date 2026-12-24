const form = document.querySelector("#auth-form");

form.addEventListener("submit", async (event) => {
  event.preventDefault();
  const response = await fetch(`/api/auth/${form.dataset.type}`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(Object.fromEntries(new FormData(form))),
  });
  const data = await response.json();
  if (!response.ok) {
    document.querySelector("#message").textContent = data.message;
    return;
  }
  localStorage.setItem("token", data.token);
  location.href = "/";
});
