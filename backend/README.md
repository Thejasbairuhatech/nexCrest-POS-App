# Nexcrest POS — Backend

A Node.js + Express REST API for the Nexcrest POS system. Uses MongoDB (via Mongoose) for data storage and follows an MVC folder structure.

---

## Prerequisites

- Node.js v18 or higher
- A running MongoDB instance (local or MongoDB Atlas)

---

## Environment Setup

Create a `.env` file in the `backend/` root folder:

```
MONGO_URL=mongodb://localhost:27017/nexcrest
PORT=3001
```

- `MONGO_URL` — your MongoDB connection string. For Atlas, replace with your cluster URI.
- `PORT` — the port the server listens on (defaults to `3001` if not set).

---

## Getting Started

```bash
# 1. Navigate to the backend folder
cd backend

# 2. Install dependencies
npm install

# 3. Start the server (production)
npm start

# OR start with auto-restart on file changes (development)
npm run dev
```

The server will run at **http://localhost:3001**

---

## Seeding the Database

The seed script wipes any existing categories and products, then inserts fresh sample data — **5 categories** and **17 products** across those categories.

```bash
npm run seed
```

> **Warning:** Running the seed script will **delete all existing categories and products** in the database before inserting new ones. Orders are not affected.

### What gets seeded

| Category | Products |
|---|---|
| Laptop | ASUS VivoBook 15, Dell XPS 13, HP Pavilion 15, Lenovo IdeaPad 5 |
| Mobile Phone | Redmi Note 12, Samsung Galaxy A54, iPhone 14, OnePlus Nord CE 3 |
| Headset | Sony WH-1000XM5, JBL Tune 510BT, Boat Rockerz 450 |
| Shoes | Nike Air Max 270, Adidas Ultraboost 22, Puma RS-X |
| Watch | Sonata Classic, Titan Edge, Casio G-Shock |

---

## API Endpoints

All responses follow the format: `{ message: "...", data: ... }`

### Categories — `/api/categories`

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/categories` | Get all categories |
| POST | `/api/categories` | Create a new category |
| GET | `/api/categories/:id` | Get a category by ID |
| PUT | `/api/categories/:id` | Update a category |
| DELETE | `/api/categories/:id` | Delete a category |

### Products — `/api/products`

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/products` | Get all products (supports `?search=` and `?categoryId=` query params) |
| POST | `/api/products` | Create a new product |
| GET | `/api/products/:id` | Get a product by ID |
| GET | `/api/products/category/:categoryId` | Get all products in a category |
| PUT | `/api/products/:id` | Update a product |
| DELETE | `/api/products/:id` | Delete a product |

### Orders — `/api/orders`

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/orders` | Get all orders (sorted newest first) |
| POST | `/api/orders` | Create a new order |

---

## Folder Structure

```
backend/
├── App/
│   ├── Controller/
│   │   ├── CategoryController.js   — CRUD logic for categories (Create, GetAll, GetById, Update, Delete)
│   │   ├── ProductController.js    — CRUD logic for products + search/filter by category and name
│   │   └── OrderController.js      — Create order and get all orders (sorted by newest)
│   │
│   ├── Model/
│   │   ├── CategoryModel.js        — Mongoose schema: name (String), image (String), timestamps
│   │   ├── ProductModel.js         — Mongoose schema: name, image, price, stock, categoryId (ref: category), timestamps
│   │   └── OrderModel.js           — Mongoose schema: items[], subtotal, discount, tax, total,
│   │                                  paymentMethod, receivedAmount, payingAmount, change,
│   │                                  paymentReceiver, paymentNote, saleNote, staffNote, status, timestamps
│   │
│   └── Router/
│       ├── CategoryRouter.js       — Express routes mapped to CategoryController functions
│       ├── ProductRouter.js        — Express routes mapped to ProductController functions
│       └── OrderRouter.js          — Express routes mapped to OrderController functions
│
├── Utils/
│   └── DataBase.js                 — Mongoose connection function, reads MONGO_URL from .env
│
├── seed.js                         — Seed script: clears and re-inserts 5 categories and 17 products
├── Server.js                       — Express app entry point: sets up middleware, mounts routers, starts server
├── .env                            — Environment variables (not committed to git)
└── package.json                    — Scripts and dependencies
```

---

## File Descriptions

### `Server.js`
The main entry point. Creates the Express app, enables CORS and JSON body parsing, mounts the three routers under `/api/categories`, `/api/products`, and `/api/orders`, connects to MongoDB, and starts the HTTP server.

### `Utils/DataBase.js`
Async function that reads `MONGO_URL` from `.env` and connects Mongoose to MongoDB. Called once from `Server.js` on startup.

### `App/Model/CategoryModel.js`
Mongoose schema for a product category. Fields: `name` (required), `image` (required), plus auto-generated `createdAt` and `updatedAt` timestamps.

### `App/Model/ProductModel.js`
Mongoose schema for a product. Fields: `name`, `image`, `price`, `stock` (all required), and `categoryId` as a reference to the Category collection. Includes timestamps.

### `App/Model/OrderModel.js`
Mongoose schema for a completed sale. Stores the full order detail including an `items` array (productId, name, price, quantity), financial fields (subtotal, discount, tax, total), payment details (method, receivedAmount, payingAmount, change), optional notes (paymentNote, saleNote, staffNote, paymentReceiver), and a `status` field (default: `'paid'`). Includes timestamps.

### `App/Controller/CategoryController.js`
Handles all category CRUD operations. Each function is an async Express handler that interacts with `CategoryModel` and returns a JSON response with an appropriate status code.

### `App/Controller/ProductController.js`
Handles all product CRUD operations. `GetAllProducts` supports optional `?search=` (case-insensitive regex on product name) and `?categoryId=` query parameters for filtering. Results are populated with the category name and image.

### `App/Controller/OrderController.js`
`CreateOrder` saves a new order document to MongoDB. `GetAllOrders` returns all orders sorted by `createdAt` descending (newest first).

### `App/Router/CategoryRouter.js` / `ProductRouter.js` / `OrderRouter.js`
Express routers that map HTTP methods and URL paths to the corresponding controller functions.

### `seed.js`
Standalone script that connects to MongoDB, deletes all existing categories and products, inserts 5 categories, builds a name-to-ID map, then inserts 17 products linked to their categories. Run with `npm run seed`.

---

## Tech Stack

| Library | Version | Purpose |
|---|---|---|
| Express | 5.x | HTTP server and routing |
| Mongoose | 9.x | MongoDB object modelling (ODM) |
| dotenv | 17.x | Load environment variables from `.env` |
| cors | 2.x | Allow cross-origin requests from the frontend |
| nodemon | 3.x | Auto-restart server on file changes (dev only) |
