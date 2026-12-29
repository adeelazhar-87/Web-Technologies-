# Mobile Hub — Web Technologies Lab Final

**Name:** Muhammad Adeel Azhar  
**Registration No.:** FA24-BCS-166

## Personal numbers
- N = 66
- P = (66 mod 5) + 8 = 9 products
- Q = (66 mod 5) + 3 = 4 units per product
- T = 66 × 100 = Rs. 6,600 free-shipping threshold

## Run locally
1. Install Node.js and run MongoDB (local or Atlas).
2. In this folder run `npm install`.
3. Copy `.env.example` to `.env` and set `MONGO_URI` and a private `SESSION_SECRET`.
4. Run `npm run seed` (replaces the collection with exactly 9 sample products).
5. Run `npm start`; open http://localhost:3000.

## Routes
- GET `/` — database-driven home page.
- GET `/products/:id` — product detail.
- POST `/cart/add/:id` — add item to session cart.
- GET `/cart` — cart and server-calculated totals.
- POST `/cart/update/:id` — update quantity; zero or less removes item.
- POST `/cart/remove/:id` — remove item.
- POST `/cart/clear` — empty cart.
- Unknown URL — styled 404 page; final error middleware renders generic 500.

## Files added in final/
`app.js`, `middleware.js`, `seed.js`, `models/Product.js`, `routes/products.js`, `routes/cart.js`, all EJS views/partials, `public/css/style.css`, `public/assets/*.svg`, `package.json`, `.env.example`, `.gitignore`. `assignment-2-baseline-catalogue.html` is the original catalogue copied unchanged for reference.

## AI tools used
ChatGPT.

## PDF evidence still required
Capture genuine screenshots after running the project: home page, product detail, cart with items, empty cart, invalid/missing product 404, unknown URL 404, and MongoDB Compass products collection. Put screenshots and the actual code text grouped by task into `FA24-BCS-166-final.pdf` in this folder. Do not submit fabricated screenshots.
