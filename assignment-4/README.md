# Assignment 4 - NeutraGlow: A Real Backend (API, Database and Login)

- **Name:** Anber Tabassum
- **Roll number:** FA24-BCS-125

Same reference site as Assignment 2: NeutraGlow.

## How to run

See [server/README.md](server/README.md). In short, with MongoDB running:

```
cd server
npm install
node seed.js
npm run dev
```

Then open http://localhost:5000

## Folder structure

```
assignment-3/
  README.md
  client/                 frontend
    index.html, product.html, cart.html, checkout.html, login.html, register.html
    css/style.css
    images/
    js/cart.js, shop.js, product.js, cart-page.js, checkout.js, auth.js
  server/                 backend
    server.js
    seed.js
    package.json, package-lock.json
    config/
    middlewares/          logger.js, auth.js
    models/               Product.js, User.js, Order.js
    routes/api/           products.js, auth.js, orders.js
```

## Features

- **REST API:** products, accounts and orders are given through `/api/...` addresses as JSON,
  with status codes 200, 201, 400, 401 and 404. Code: `server/routes/api/`.
- **MongoDB:** products, users and orders are saved with Mongoose models. They replace
  `products.json` of the previous assignment. Code: `server/models/`.
- **Password hashing:** passwords are hashed with bcrypt before saving and are never sent back.
- **Session login:** after register or login the server keeps the user in a session (cookie, 30 minutes).
  Only a logged-in user can place an order.
- **Custom middleware:** `logger` prints every request, `requireLogin` answers 401 when nobody is logged in.
- **Frontend fetch:** the pages use `fetch()` for products, register, login, logout and orders.
  The login and register forms are checked with regular expressions first.
