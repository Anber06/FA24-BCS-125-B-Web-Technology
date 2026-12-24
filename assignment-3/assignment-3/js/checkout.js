const showError = (input, message) => {
  input.classList.toggle("input-error", message !== "");
  document.querySelector(`#${input.id}-error`).textContent = message;
};

const validateField = (field) => {
  const input = document.querySelector(`#${field.id}`);
  const isValid = field.pattern.test(input.value.trim());
  showError(input, isValid ? "" : field.message);
  return isValid;
};

const placeOrder = () => {
  saveCart([]);
  updateBadge();
  document.querySelector("#checkout-content").innerHTML = `
    <p>Order placed. Thank you!</p>
    <a class="shop-link" href="index.html">Continue shopping</a>
  `;
};

const getFields = () => [
  {
    id: "name",
    pattern: /^[A-Za-z ]{3,}$/,
    message: "Enter at least 3 letters. Only letters and spaces.",
  },
  {
    id: "email",
    pattern: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
    message: "Enter a valid email, like name@example.com.",
  },
  {
    id: "phone",
    pattern: /^03\d{2}-\d{7}$/,
    message: "Use the format 03XX-XXXXXXX.",
  },
  {
    id: "address",
    pattern: /^.{10,}$/,
    message: "Enter at least 10 characters.",
  },
];

const listenForCheckout = () => {
  const form = document.querySelector("#checkout-form");
  const fields = getFields();

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const results = fields.map(validateField);
    if (results.every((isValid) => isValid)) {
      placeOrder();
    }
  });

  form.addEventListener("input", (event) => {
    showError(event.target, "");
  });
};

listenForCheckout();
