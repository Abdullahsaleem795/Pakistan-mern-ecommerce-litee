# Pakistan-Ready MERN E-Commerce Starter Kit — FREE LITE version

A working, runnable online storefront built with the MERN stack.
**JavaScript (not TypeScript)** · MongoDB · Express · React (Vite) · Node.js · Tailwind CSS

This is the **free lite version**. It is real, working code — not a demo
or a screenshot. Use it to learn MERN, build a portfolio project, or
test-drive the store before buying the full kit.

## What is free here, and what is paid

| Feature | FREE lite (this repo) | Paid full kit — $49 |
|---|---|---|
| Storefront: catalogue, search / filter / sort, product pages | ✅ | ✅ |
| Cart (localStorage), PKR pricing, free delivery over Rs 5,000 | ✅ | ✅ |
| Auth: register / login, JWT + refresh tokens in http-only cookies, bcrypt, email verification, password reset | ✅ | ✅ |
| Seed data: 10 Pakistani products, demo customer account | ✅ | ✅ |
| Checkout | ❌ | ✅ COD checkout |
| Pakistan payments: COD, JazzCash / Easypaisa manual payment (transaction ID + admin verification) | ❌ | ✅ |
| WhatsApp ordering (`wa.me` link, no paid API) | ❌ | ✅ |
| Order tracking page | ❌ | ✅ |
| Admin dashboard: orders, inventory / low-stock, coupons, customers, sales analytics | ❌ | ✅ |
| Coupons | ❌ | ✅ |
| Tests for auth / cart / checkout | ❌ (auth + cart only) | ✅ |
| Portfolio / Job-Hunt Pack (FYP outline, resume bullets, 30 interview Q&As) | ❌ | ✅ |
| Deployment guide (Vercel + Render/Railway + MongoDB Atlas) | Basic, below | ✅ Full guide |

**Get the full kit — $49 single-project / $99 freelance-commercial:**
https://saleemcraft43.gumroad.com/l/jtplf

Honest notes, same as the paid kit: JazzCash / Easypaisa are **manual**
payments in the full kit (buyer pays your account, you verify it) — there
is no live JazzCash / Easypaisa API. Stripe is test-mode only and optional.
The full kit is plain JavaScript, not TypeScript.

## Quick start — 5 steps, under 10 minutes

```bash
# 1. Install everything (from the lite root)
npm install && npm run install:all

# 2. Configure the server
cp server/.env.example server/.env
#    Edit server/.env: set MONGO_URI and the two JWT secrets
#    (generate them with: node -e "console.log(require('crypto').randomBytes(32).toString('hex'))")

# 3. Start MongoDB locally (or use a free MongoDB Atlas cluster —
#    put its connection string in MONGO_URI instead)
#    macOS:  brew services start mongodb-community
#    Linux:  sudo systemctl start mongod
#    Or:     docker run -d -p 27017:27017 mongo:7

# 4. Seed demo data (10 Pakistani products, 1 demo customer account)
npm run seed

# 5. Run it
npm run dev
#    Frontend: http://localhost:5173
#    API:      http://localhost:5000/api/health
```

**Demo account (after seeding):**
- Customer: `customer@shop.pk` / `Customer123!`

There is no admin account in the lite version — there is no admin
dashboard to log into. That is in the full kit.

## What you can do with this lite version

- Run a real storefront locally and show it in your portfolio
- Learn how a MERN catalogue, cart and JWT auth fit together — the code
  is commented and the folder map below shows where everything lives
- Customise the shop name, products and prices, and deploy the frontend
  + backend yourself (see "Deployment" below)
- Decide whether the full kit is worth $49 — the lite version is the
  same storefront and auth code the paid kit is built on

## What you cannot do with this lite version

- Take orders: there is no checkout, no order is created, and the cart
  page tells visitors exactly that, with a link to the full kit
- Manage products from a dashboard: products are seeded from
  `server/src/seed/seed.js` — edit that file, re-run `npm run seed`,
  and the catalogue updates
- Accept COD, JazzCash, Easypaisa or WhatsApp orders — those need the
  full kit

## Architecture (text diagram)

```
┌────────────────────────────┐      ┌────────────────────────────┐
│  React + Vite + Tailwind   │      │  Express + Mongoose        │
│  client/  (port 5173)      │─────▶│  server/  (port 5000)      │
│  • Home / Product / Cart   │ JSON │  • /api/auth  JWT +        │
│  • Cart in localStorage    │      │    refresh in http-only    │
│                            │      │    cookies, bcrypt         │
│                            │      │  • /api/products  search/  │
│                            │      │    filter (public, read-   │
│                            │      │    only in lite)           │
└────────────────────────────┘      └──────────────┬─────────────┘
                                                   │ Mongoose
                                          ┌────────▼────────┐
                                          │  MongoDB        │
                                          │  (local / Atlas)│
                                          └─────────────────┘
Email: Nodemailer (SMTP) — logs to console if SMTP is not configured.
```

## Folder map

```
pakistan-mern-ecommerce-kit-lite/
├── README.md                    # this file
├── package.json  .env.example  .gitignore
├── server/
│   ├── package.json  .env.example
│   ├── src/server.js            # Express app + routes (exports `app` for tests)
│   ├── src/config/db.js         # MongoDB connection
│   ├── src/models/              # User, Product
│   ├── src/routes/              # auth, products (public read-only)
│   ├── src/middleware/          # protect (JWT), error handler
│   ├── src/utils/               # money (PKR/cart totals), JWT, email, tokens
│   ├── src/seed/seed.js         # Pakistani demo data
│   └── tests/                   # node:test unit tests + API smoke test
└── client/
    ├── package.json  vite.config.js  index.html  .env.example
    └── src/
        ├── main.jsx  App.jsx  index.css
        ├── lib/                 # api client, PKR money
        ├── context/             # AuthContext, CartContext
        ├── components/          # Navbar, ProductCard
        └── pages/               # Home, ProductDetail, Cart, Auth
```

## How to customise

| Change | Where |
|---|---|
| Shop name | `server/.env` — `SHOP_NAME` |
| Currency / prices | Prices are PKR integers in the database. Formatting is `Intl.NumberFormat("en-PK", {currency:"PKR"})` in `server/src/utils/money.js` and `client/src/lib/money.js` |
| Delivery fee & free-delivery threshold | `server/src/utils/money.js` (`deliveryFee = 200`, free over Rs 5,000) and the same values in `client/src/lib/money.js` — keep them in sync |
| Products | Edit `server/src/seed/seed.js`, then re-run `npm run seed` |
| Email | `server/.env` — `SMTP_*`. If SMTP is not configured, the server logs the email to the console instead of sending it |

## Deployment — basic

Same shape as the full kit, with only two pieces to deploy:

1. **MongoDB Atlas (free tier):** create a free cluster, create a
   database user, allow network access from anywhere (`0.0.0.0/0`)
   while testing, and put the connection string in `MONGO_URI`.
2. **Backend — Render or Railway (free tier):** deploy `server/`,
   build `npm install`, start `npm start`, set the env vars from
   `server/.env.example` (Atlas `MONGO_URI`, real JWT secrets,
   `CLIENT_URL` = your frontend URL).
3. **Frontend — Vercel:** import `client/`, framework preset **Vite**,
   build `npm run build`, output `dist`, set `VITE_API_URL` to your
   backend URL.
4. After deploy, seed once against Atlas
   (`MONGO_URI=<atlas> npm run seed`) and change the demo customer
   password immediately.

The full, step-by-step deployment guide is in the paid kit.

## Tests

```bash
cd server && npm test
# Unit tests (no database needed): cart totals, PKR formatting,
# password hashing, one-time tokens.
# API smoke test is skipped unless MONGO_URI is set; with a local MongoDB:
#   MONGO_URI=mongodb://127.0.0.1:27017/pakistan-shop-lite-test npm test
```

## Common errors

| Error | Fix |
|---|---|
| `MONGO_URI is not set` | Copy `server/.env.example` to `server/.env` and set `MONGO_URI` |
| `MongooseServerSelectionError` / connect timeout | MongoDB is not running locally, or the Atlas IP allow-list blocks you. Start local MongoDB, or allow `0.0.0.0/0` in Atlas while testing |
| `Not logged in` / 401 after login | Cookies are http-only — the frontend must send `credentials: "include"` (it does in `client/src/lib/api.js`) and `CLIENT_URL` must match the frontend origin exactly |
| Products page empty | Run `npm run seed`, and check the API is running at `http://localhost:5000/api/health` |
| Tailwind classes not styling | Make sure you ran `npm install` in `client/` and that `client/src/index.css` starts with `@import "tailwindcss";` |

## Licence

MIT — free to use, modify and share. The full paid kit has its own
licence ($49 single-project / $99 freelance-commercial, no resale of
the kit itself). This lite version is not the paid kit: do not sell
this lite version, and do not claim the paid features are included.

## Changelog

### 1.0.0-lite — 2026-11-28
- Initial lite release, cut from the paid kit v1.0.0: storefront,
  catalogue, cart and auth only. No checkout, payments, WhatsApp,
  order tracking, admin dashboard, coupons or Portfolio Pack.
