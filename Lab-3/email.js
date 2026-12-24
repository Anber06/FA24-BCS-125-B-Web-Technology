const email = document.getElementById("email");
const message = document.getElementById("message");
const pattern = /^[^ @]+@[^ @]+\.[^ @]+$/;

email.oninput = function () {
  if (pattern.test(email.value)) {
    message.textContent = "✔ Valid email";
    message.style.color = "green";
  } else {
    message.textContent = "✖ Invalid email";
    message.style.color = "red";
  }
};
