const getFields = () => [
  nameField,
  emailField,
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

const showOrderPlaced = () => {
  saveCart([]);
  updateBadge();
  document.querySelector("#checkout-content").innerHTML = `
    <p>Order placed. Thank you!</p>
    <a class="shop-link" href="index.html">Continue shopping</a>
  `;
};

const placeOrder = async () => {
  const items = getCart().map((item) => ({ productId: item.id, quantity: item.qty }));
  const shippingInfo = {
    name: readValue("name"),
    email: readValue("email"),
    phone: readValue("phone"),
    address: readValue("address"),
  };

  if (items.length === 0) {
    showFormMessage("Your cart is empty.");
    return;
  }

  try {
    const response = await postJson("/api/orders", { items, shippingInfo });
    if (response.status === 401) {
      location.href = "login.html";
    } else if (response.status === 201) {
      showOrderPlaced();
    } else {
      const result = await response.json();
      showFormMessage(result.msg);
    }
  } catch {
    showFormMessage("Could not reach the server.");
  }
};

listenForForm(document.querySelector("#checkout-form"), getFields(), placeOrder);
