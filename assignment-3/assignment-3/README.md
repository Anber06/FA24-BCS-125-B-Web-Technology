# Assignment 3 - NeutraGlow: Cart, Validation and Live Data

- **Name:** Anber Tabassum
- **Roll number:** FA24-BCS-125

Same reference site as Assignment 2: NeutraGlow.

## How to run

The pages use `fetch()`, so open them through a local server such as VS Code Live Server.
Opening the files by double-click will not load the products.

## Folder structure

```
assignment-2/
  index.html        home page, product grid built from products.json
  product.html      one product, chosen with ?id=
  cart.html         the cart
  checkout.html     the checkout form
  products.json     product data
  css/style.css     the only stylesheet
  images/
  js/
    cart.js         shared: cart storage, header count, loading products
    shop.js         home page
    product.js      product page
    cart-page.js    cart page
    checkout.js     checkout validation
```

## Features

- **Add to Cart:** updates the count on the header cart icon. The cart is kept in `localStorage`.
- **Cart page:** change quantity, remove an item, total calculated with `reduce()`.
- **Checkout validation:** name, email, phone (03XX-XXXXXXX) and address checked with regular expressions.
- **Fetch:** products are loaded from `products.json` with `fetch()`.
- **Product page:** shows the product from the `id` in the address and adds the chosen quantity.
