# 🌿 EcoMart — Full-Stack Sustainable E-Commerce Storefront

EcoMart is a full-stack, end-to-end typed e-commerce web application focused on sustainable, plastic-free, and eco-friendly everyday essentials. Built with **React**, **TypeScript**, **React Router**, and a custom **Node.js / Express** REST API with persistent JSON file storage.

Live Demo: https://ecommerce-project-seven-ashen.vercel.app/

![EcoMart Storefront Preview](./screenshots/storefront-preview.png)


✨ Key Features

• Storefront & Eco-Impact Badges: Browse 20 curated eco-friendly products with automatic, color-coded sustainability badges (Solar Powered, Biodegradable, 100% Organic, Plastic-Free, Reusable) derived from product metadata.
• URL-Synchronized Search & Category Filtering: Combine keyword search (?search=) and category filter pills (?category=) using React Router's useSearchParams for bookmarkable, shareable storefront views—plus footer category links that filter and scroll smoothly to the top.
• Interactive Shopping Cart & Checkout:
	• Add items with custom quantities and animated "Added" confirmation badges.
	• Edit item quantities inline (Enter to save, Escape to cancel), remove items, and switch between multiple shipping tiers with live subtotal, shipping, and 10% estimated tax recalculations.
• Order History & One-Click Reorder: View past orders with itemized totals, delivery dates, and one-click "Add to Cart" reordering.
• Live Package Tracking: Dynamic progress bar (Preparing → Shipped → Delivered) calculated in real time from order placement timestamps and estimated delivery windows (/tracking/:orderId/:productId).
• End-to-End TypeScript Safety: Shared TypeScript interfaces (Product, CartItem, DeliveryOption, Order, PaymentSummary) enforcing strict contracts between the frontend UI and Express API.
• Production-Ready Architecture: Centralized Axios client (VITE_API_URL), SPA routing fallbacks (vercel.json), custom 404 and empty states, and a cold-start wake-up banner when the free-tier backend spins up.

🛠️ Tech Stack

Frontend
• React 19 & TypeScript
• Vite
• React Router v7
• Axios (Centralized API Client)
• Day.js
• Custom CSS Design System (CSS Variables)
Backend
• Node.js & Express 5
• TypeScript (tsx)
• CORS & crypto (UUID order generation)
• File-based JSON Persistence (node:fs/promises)
Testing & Deployment
• Vitest & React Testing Library (jsdom)
• Vercel (Frontend Hosting) & Render (Backend Web Service)

## 📁 Project Structure

ecommerce-project/
├── frontend/                   # React + Vite + TypeScript client
│   ├── public/images/          # Product photos, icons, and rating assets
    ├── screenshots/            # Store front view screenshots
│   └── src/
│	│	├── api/ 				# Centralised Axios instanc(client.ts)
│   │   ├── components/         # Reusable Header and Footer components
│   │    ├── pages/              
|   │    |   ├── Checkout        # CartItemDetails, CheckoutPage, DEliveryOptions, OrderSummary, PaymentSummary
|   │    |   ├── home            # HomePage, Product, ProductsGrid, Product.test.tsx
|   │    |   ├── orders 		 # OrdersPage
| 	│	 | 	 ├── TrackingPage    # Live delivery progress view
| 	│	 | 	 ├── NotfoundPage    # Custom 404 route fallback
│   │    ├── test/               # Vitest and jest.dom setup
│   │    ├── types/ 			 # Shared TypeScript interfaces (ecommerce.ts)
|	│	 └── utils/ 			 # Currency formatting helpers (money.ts, money.test.ts)			
| 	│── .env.example/			 # Enviroment Variable Template(VITE_API_URL)
|	|── vercel.ason/             # SPA rewrite rules for client-side routing
|	             	
└── backend/                    # Express + TypeScript REST API
    ├── data/store.json         # Auto-generated persistent cart & orders storage
    ├── types/ecommerce.ts      # Shared API data models
    ├── storage.ts              # Asynchronous JSON file read/write helper
    └── server.ts               # Express routes and server entry point


 API Endpoints


Method	Endpoint	Description
GET
	/api/products	Retrieve all products (supports ?search=keyword)
GET
	/api/delivery-options	Retrieve shipping tiers (supports ?expand=estimatedDeliveryTime)
GET
	/api/cart-items	Retrieve active cart items (supports ?expand=product)
POST
	/api/cart-items	Add a product to the cart or increment its quantity
PUT / PATCH
	/api/cart-items/:productId	Update item quantity or selected delivery option

DELETE
	/api/cart-items/:productId	Remove an item from the cart
GET
	/api/payment-summary	Calculate subtotal, shipping, 10% estimated tax, and order total
GET
	/api/orders	Retrieve order history (supports ?expand=products)
POST
	/api/orders	Convert the active cart into a placed order and clear the cart


🚀 Getting Started Locally


Prerequisites

• Node.js (v20+ recommended)
• npm


1. Start the Backend Server

bash
cd backend
npm install
npm run dev


2. Start the Frontend Client

Open a second terminal window:
bash
cd frontend
npm install
npm run dev


🧪 Running Tests

EcoMart includes unit tests for currency formatting utilities and component integration tests for product interactions and API calls using Vitest and React Testing Library:

bash
cd frontend
npx vitest run



🔮 Future Improvements

• User authentication and per-user order history
• Admin dashboard for adding/editing eco products and stock levels
• Expanded end-to-end test coverage across Checkout and Tracking workflows