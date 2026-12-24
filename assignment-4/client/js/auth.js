const logout = async () => {
  try {
    await postJson("/api/auth/logout", {});
    location.reload();
  } catch {
    document.querySelector("#account").textContent = "Logout failed";
  }
};

const showUser = (account, user) => {
  account.innerHTML = `
    <span class="account-name"></span>
    <button type="button" class="text-button">Logout</button>
  `;
  account.querySelector(".account-name").textContent = user.name;
  account.querySelector("button").addEventListener("click", logout);
};

const showAccount = async () => {
  const account = document.querySelector("#account");

  try {
    const user = await getJson("/api/auth/me");
    showUser(account, user);
  } catch {
    account.innerHTML = `<a href="login.html">Login</a>`;
  }
};

const sendAccountForm = async (url, data) => {
  try {
    const response = await postJson(url, data);
    if (response.ok) {
      location.href = "index.html";
    } else {
      const result = await response.json();
      showFormMessage(result.msg);
    }
  } catch {
    showFormMessage("Could not reach the server.");
  }
};

const listenForAccountForms = () => {
  const loginForm = document.querySelector("#login-form");
  const registerForm = document.querySelector("#register-form");
  const passwordField = {
    id: "password",
    pattern: /^.{8,}$/,
    message: "Enter at least 8 characters.",
  };
  const readPassword = () => document.querySelector("#password").value;

  if (loginForm) {
    listenForForm(loginForm, [emailField, passwordField], () => {
      sendAccountForm("/api/auth/login", {
        email: readValue("email"),
        password: readPassword(),
      });
    });
  }

  if (registerForm) {
    listenForForm(registerForm, [nameField, emailField, passwordField], () => {
      sendAccountForm("/api/auth/register", {
        name: readValue("name"),
        email: readValue("email"),
        password: readPassword(),
      });
    });
  }
};

showAccount();
listenForAccountForms();
