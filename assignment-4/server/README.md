# NeutraGlow Server

A Node.js and Express server with a REST API and a MongoDB database. It also serves the
frontend in `../client`, so the whole site runs on one address.

## Requirements

- Node.js 20.19 or newer
- MongoDB running locally at `mongodb://127.0.0.1:27017/neutraglow`

## How to run

Run these commands inside this `server/` folder:

```
npm install
node seed.js
npm run dev
```

Then open http://localhost:5000

`node seed.js` replaces all products with the 8 NeutraGlow products. It does not touch users or orders.
`npm start` runs the server without automatic restart.

## Database

The database is `neutraglow`, with three collections: `products`, `users` and `orders`.
MongoDB creates them when the first record is saved.

## API

| Method | Path | Login needed | Status codes |
|---|---|---|---|
| GET | `/api/products` | No | 200, 500 |
| GET | `/api/products/:id` | No | 200, 404, 500 |
| POST | `/api/auth/register` | No | 201, 400, 500 |
| POST | `/api/auth/login` | No | 200, 401, 500 |
| POST | `/api/auth/logout` | No | 200, 500 |
| GET | `/api/auth/me` | Yes | 200, 401, 404, 500 |
| POST | `/api/orders` | Yes | 201, 400, 401, 500 |

Any other address returns 404. Errors are sent as `{ "msg": "..." }`.

Request bodies (JSON):

- Register: `{ "name", "email", "password" }`, password of 8 characters or more
- Login: `{ "email", "password" }`
- Order: `{ "items": [{ "productId", "quantity" }], "shippingInfo": { "name", "email", "phone",
  "address" } }`, quantity from 1 to 10

Login is kept in a session cookie for 30 minutes. Restarting the server logs everyone out.

## Settings

The defaults are in `config/default.json`. These environment variables replace them:

| Variable | Setting |
|---|---|
| `NEUTRAGLOW_PORT` | `port` |
| `NEUTRAGLOW_MONGO_URI` | `mongoURI` |
| `NEUTRAGLOW_SESSION_SECRET` | `sessionSecret` |

For example, in PowerShell:

```
$env:NEUTRAGLOW_PORT="8080"; npm start
```
