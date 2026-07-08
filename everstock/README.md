# Everstock — demo storefront

## Run in VS Code

1. Unzip this folder and open it in VS Code.
2. Open a terminal (`` Ctrl+` ``) and run:
   ```
   npm install
   npm run dev
   ```
3. Open the URL Vite prints (usually http://localhost:5173).

## What's inside
- `src/App.jsx` — the whole storefront: product grid, cart, mock login, order tracking
- `src/main.jsx` — React entry point
- Tailwind is preconfigured (`tailwind.config.js`, `postcss.config.js`, `src/index.css`)

## Notes
- Login and checkout are in-memory mocks — no backend, no real payments.
- To add real persistence: a Node/Express (or similar) API + a database (Postgres/MongoDB) for users and orders, plus Stripe for payments.
