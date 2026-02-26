# Nexcrest POS — Frontend

A React-based Point of Sale (POS) frontend for Nexcrest. Built with React 19, Vite, Bootstrap 5, and Axios.

---

## Prerequisites

- Node.js v18 or higher
- The backend server must be running on `http://localhost:3001`

---

## Getting Started

```bash
# 1. Navigate to the frontend folder
cd frontend

# 2. Install dependencies
npm install

# 3. Start the development server
npm run dev
```

The app will open at **http://localhost:5173**

### Other Scripts

| Command | Description |
|---|---|
| `npm run dev` | Start development server with hot reload |
| `npm run build` | Build for production output |
| `npm run preview` | Preview the production build locally |

---

## API Configuration

The frontend connects to the backend using Axios. The base URL is configured in:

```
src/services/api.js
```

```js
const API = axios.create({ baseURL: 'http://localhost:3001' })
```

If your backend runs on a different port, update the `baseURL` in that file.

---

## Folder Structure

```
frontend/
├── public/                  # Static public assets
├── src/
│   ├── components/          # All UI components
│   │   ├── Header.jsx              Top bar with brand name, live clock, user info
│   │   ├── CategoryFilter.jsx      Left sidebar category list (vertical on desktop, horizontal chips on mobile)
│   │   ├── ProductGrid.jsx         Product search bar, grid of cards, and Add Product button
│   │   ├── ProductCard.jsx         Individual product card with +/- quantity controls
│   │   ├── OrderList.jsx           Right panel — cart items, discount, payment summary, payment buttons, Place Order
│   │   ├── OrderItem.jsx           Single row in the cart with quantity controls and remove button
│   │   ├── FinalizeSaleModal.jsx   Modal for entering payment details (received amount, change, notes)
│   │   ├── AddProductModal.jsx     Form popup to add a new product to the database
│   │   ├── ViewOrdersModal.jsx     Order history modal — fetches all past orders from the database
│   │   ├── ReceiptModal.jsx        Receipt preview shown after a successful sale
│   │   └── PaymentModal.jsx        Legacy payment modal
│   │
│   ├── hooks/               # Custom React hooks
│   │   ├── useCart.js              Cart state management — add, remove, increment, decrement, subtotal, tax, total
│   │   ├── useProducts.js          Fetches products from API with debounced search and category filter
│   │   └── useCategories.js        Fetches all categories from API on mount
│   │
│   ├── services/
│   │   └── api.js                  Axios instance and all API call functions (getProducts, createOrder, etc.)
│   │
│   ├── App.jsx              # Root component — overall layout, global state, modal control
│   ├── App.css              # All custom styles for the entire application
│   └── main.jsx             # React entry point — mounts App, imports Bootstrap CSS
│
├── index.html               # HTML shell with viewport meta tag
└── package.json             # Project dependencies and scripts
```

---

## How It Works

### POS Layout
The screen is split into three panels:

- **Left sidebar** — Category filter. Click a category to filter products. On mobile it becomes a horizontal scrollable chip row.
- **Center panel** — Product grid with real-time search (300ms debounce). Click any product card to add it to the cart, or use the +/− buttons to adjust quantity.
- **Right panel** — Order list showing cart items, payment summary (subtotal, 10% tax, optional discount, grand total), payment method buttons, and Print/Place Order actions.

### Placing an Order (step by step)
1. Add products to the cart from the product grid.
2. Optionally enter a discount amount in the Payment Summary section.
3. Click a **payment method button** (Cash, Card, UPI, etc.) — the Finalize Sale modal opens.
4. Fill in Received Amount and Paying Amount. The **Change** field is calculated automatically.
5. Optionally select Payment Type, add Payment Note, Sale Note, or Staff Note.
6. Click **Confirm Sale** — payment details are saved locally and a green confirmation card appears in the order panel.
7. Click **Place Order** — the order is posted to `POST /api/orders` and saved to MongoDB. The cart clears automatically.

### Adding a Product
1. Click the **+ Add Product** button in the product grid toolbar.
2. Fill in: Product Name, Price, Stock, Category (dropdown), and Image URL.
3. Click **Add Product** — the product is saved via `POST /api/products` and the grid refreshes immediately.

### Order History
1. Click **View Orders** in the bottom action bar.
2. All past orders are fetched from `GET /api/orders`.
3. Each order card shows the order ID, date, cashier, customer, item count, payment method badge, and total.
4. You can search by order ID using the search bar in the modal.

---

## Print Output

Print buttons appear in two places in the app. In both cases, clicking a print button **opens a new browser tab/window** with a styled print preview page. The preview page has a dark navy toolbar at the top with a **Print** button. Clicking that button sends the page to the printer. The toolbar is automatically hidden during printing via `@media print` CSS.

| Location | Button Label | What it prints |
|---|---|---|
| Right order panel (below cart) | `Print Order` | Order slip with current cart items, payment method, and totals |
| View Orders modal (on each order card) | `Print` | Full tax invoice receipt for that specific order, including item table, totals, VAT note, and barcode area |

> **Important:** Your browser must allow **pop-up windows** for `localhost` for the print preview to open. If nothing happens when you click Print, check your browser's pop-up blocker settings and allow pop-ups for this site.

---

## Mobile Support

On screens 640px wide and below, the layout switches to a single-panel view:

- A **bottom navigation bar** appears with two tabs: **Products** and **Cart**.
- The Cart tab shows a **red badge** with the number of items in the cart.
- Tapping Products shows the category chips, product grid, and action bar.
- Tapping Cart shows the full order panel.
- All modals (Finalize Sale, View Orders, Add Product, etc.) slide up from the bottom as a bottom sheet.

---

## Tech Stack

| Library | Version | Purpose |
|---|---|---|
| React | 19 | UI framework |
| Vite | 7 | Build tool and dev server |
| Bootstrap | 5.3 | Utility classes and spinner components |
| Axios | 1.x | HTTP requests to the backend API |
