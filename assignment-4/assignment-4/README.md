# Assignment 4 - NeutraGlow: Backend, Database and Login

Anber Tabassum (FA24-BCS-125). Same reference site as Assignment 2.

Stack: Node.js, Express, MongoDB (Mongoose).

## How to run
1. Install Node.js and MongoDB Community Server, and keep MongoDB running.
2. `cd server`, then `npm install`, then `npm start`.
3. Open http://localhost:3000 (do not use Live Server).

Database: `neutraglow` on `mongodb://127.0.0.1:27017` (change with `MONGO_URL`).
The products are added automatically from `server/products.json` on the first run.
Set `JWT_SECRET` to replace the development secret.

## API
| Method | Route | Login | Success | Errors |
|---|---|---|---|---|
| GET | /api/products | no | 200 | |
| GET | /api/products/:id | no | 200 | 404 |
| POST | /api/auth/register | no | 201 | 400 |
| POST | /api/auth/login | no | 200 | 401 |
| POST | /api/orders | yes | 201 | 400, 401 |
