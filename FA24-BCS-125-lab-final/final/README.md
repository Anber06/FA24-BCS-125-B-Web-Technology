# Lab Final - NeutraGlow

**Name:** Anber Tabassum | **Roll number:** FA24-BCS-125
**N = 25 | P = 8 | S = 5 | L = 3**

## How to run
1. Keep MongoDB running.
2. Copy `.env.example` to `.env` and set `MONGO_URI`, `ADMIN_PASSWORD`, `SESSION_SECRET`, `JWT_SECRET`, `PORT`.
3. `npm install`, `npm run seed`, `npm start`
4. Open http://localhost:3000 (admin: `/admin/login`)

## Routes
- `GET /` - products with search, filter, sort and pages
- `GET /products/:id` - one product
- `GET /cart`, `/checkout`, `/login`, `/register` - customer pages
- `GET /admin/login` - admin login form
- `POST /admin/login` - check admin password
- `POST /admin/logout` - destroy the session
- `GET /admin/products` - product table
- `GET /admin/products/new` - new product form
- `POST /admin/products` - create product
- `GET /admin/products/:id/edit` - edit form
- `POST /admin/products/:id` - update product
- `POST /admin/products/:id/delete` - delete product
- `GET /api/products`, `/api/products/:id` - products as JSON
- `POST /api/auth/register`, `/api/auth/login` - customer account
- `POST /api/orders` - place order (token needed)

## Files changed (from Assignment 4)
- New: app.js, seed.js, package.json, package-lock.json, .env.example, .gitignore, README.md
- New: models/ (Product, User, Order), routes/ (shop, admin, api), middleware/requireAdmin.js
- New: views/ (all .ejs pages and partials), public/js/auth.js
- Changed: public/css/style.css, public/js/ (cart, cart-page, checkout, product, shop)
- Moved: frontend/css, images, js to public/
- Removed: frontend/*.html, server/

## AI tools used
Claude
