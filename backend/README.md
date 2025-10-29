# PetNest Backend

Node.js + Express + MongoDB backend for PetNest (customer perspective).

## Folder Structure

- `.env.example` — Sample config, copy to `.env` and fill with credentials.
- `src/server.js` — Starts server, connects to database.
- `src/app.js` — Express app, sets up middleware and API routes.
- `src/config/` — Configuration (database, JWT, payment).
- `src/models/` — MongoDB models.
- `src/controllers/` — Route handlers for business logic.
- `src/routes/` — API route definitions.
- `src/middleware/` — Express middleware (auth, validation, errors).
- `src/utils/` — Utility scripts (dummy data seeding).

## Main Features

- Customer sign up/login (JWT)
- Browse/search/nearby shops and products
- Order creation, payment (Razorpay), and commission split logic
- CORS, validation, modular structure

## Setup

1. `npm install`
2. Copy `.env.example` → `.env` and fill in values
3. `npm run dev` (or `npm start` for production)
4. `npm run seed` (to load dummy data)

## API

- `/api/auth/signup` — Create user
- `/api/auth/login` — Login, get JWT
- `/api/shops` — List/search/nearby shops
- `/api/products` — List/search products
- `/api/orders` — Create order, update status, mark paid (handles commission split)

## Commission Split

On payment:
- Platform takes commission (e.g., 25%)
- Restaurant gets settlement (food total - commission)
- Delivery payout and fees can be extended

---

MIT License