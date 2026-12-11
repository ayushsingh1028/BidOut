# Online Bidding System — MERN Stack
A full-stack **Online Auction & Bidding Platform** built with the **MERN Stack (MongoDB, Express.js, React.js, Node.js)**. The platform enables users to register as Customers, Sellers, or Delivery Personnel, browse live, upcoming, and half-price clearance auctions, place wallet-backed bids in real time, track orders and deliveries, and use AI-powered features including a shopping assistant chatbot, price prediction, and personalized auction recommendations.

## Submission Links
- **Public GitHub Repository**: https://github.com/ayushsingh1028/BidOut
- **Live Vercel Deployment**: https://bidout-chi.vercel.app
- **Demo Video / Screenshots**:- https://drive.google.com/file/d/1QNuhkOUpYnXhIyKI6vfnBi_hUEnYOLlt/view?usp=sharing
<img width="959" height="595" alt="Screenshot 2026-12-11 231813" src="https://github.com/user-attachments/assets/55fd3ea4-c3d2-435f-887f-14f847f30a60" />
<img width="959" height="599" alt="Screenshot 2026-12-11 231827" src="https://github.com/user-attachments/assets/a0073e79-39df-478c-a220-d0cff05a192d" />
<img width="959" height="599" alt="Screenshot 2026-12-11 231842" src="https://github.com/user-attachments/assets/c47ab64e-c309-4587-9f54-ac527773ba91" />
<img width="959" height="599" alt="Screenshot 2026-12-11 231855" src="https://github.com/user-attachments/assets/dedecbb8-d85d-4748-9820-0b27ccc06f28" />
<img width="957" height="599" alt="Screenshot 2026-12-11 231906" src="https://github.com/user-attachments/assets/8770a4fc-2e70-4f73-bc98-7862df03f09e" />
<img width="959" height="599" alt="Screenshot 2026-12-11 231933" src="https://github.com/user-attachments/assets/a4a42393-457f-4438-93cd-aaaedc0e1482" />
<img width="959" height="599" alt="Screenshot 2026-12-11 231954" src="https://github.com/user-attachments/assets/88202d61-d7e0-4cee-abb7-4a9b559c6446" />
<img width="959" height="599" alt="Screenshot 2026-12-11 232040" src="https://github.com/user-attachments/assets/88c1c52b-3ce3-498c-8962-81e942f8e015" />
<img width="959" height="596" alt="Screenshot 2026-12-11 232101" src="https://github.com/user-attachments/assets/8fba7f5d-91b6-4929-9093-e524c8500f2e" />
<img width="923" height="595" alt="Screenshot 2026-12-11 232120" src="https://github.com/user-attachments/assets/c04b3a41-f911-4857-aaae-d14e3132808a" />
---

## Table of Contents

- [Problem Statement & Solution](#problem-statement--solution)
- [Features & Functionality](#features--functionality)
- [Technologies Used](#technologies-used)
- [Application Architecture](#application-architecture)
- [Setup & Installation](#setup--installation)
- [Running the Application](#running-the-application)
- [Testing & Known Limitations](#testing--known-limitations)
- [Screenshots & Demonstration](#screenshots--demonstration)
- [AI Development Experience (Code0 VS Code Extension)](#ai-development-experience-code0-vs-code-extension)
- [Submission Links](#submission-links)

---

## Problem Statement & Solution

### The Problem
In today's digital marketplace, buying and selling secondhand or high-value goods online comes with major challenges:
- **High Risk of Fraud & Fake Bids**: Informal classifieds and peer-to-peer marketplaces frequently suffer from non-paying bidders, fake listings, and unverified payment promises.
- **Inconvenience for Everyday & Small Sellers**: Selling items often requires middlemen, physical travel, or negotiating with untrusted strangers, making it difficult for an ordinary person, small seller, or large merchant to sell safely from home.
- **Lack of Structured Settlement & Delivery**: Traditional auction sites often lack integrated e-commerce order management, transparent payment ledgers, and reliable doorstep delivery tracking.

### Our Solution — Bridging E-Commerce & Auctions
**BidOut (Online Bidding System)** combines the **convenience and trust of modern e-commerce** with the **competitive price discovery of live auctions**—allowing anyone, from a regular individual selling a single item from home to small and large-scale sellers, to buy and sell in a secure, end-to-end environment:

1. **Sell & Buy From Home Without Middlemen**: Anyone can register as a Seller or Customer, list products with multi-image uploads and AI-assisted price predictions, and participate in live auctions without stepping out.
2. **Fraud-Resistant Wallet-Backed Bidding**: Every bid is validated server-side against both the product's minimum reserve price and the bidder's verified digital wallet balance (topped up via Razorpay), eliminating fake or unfunded bids.
3. **Automated Auction Settlement & Ledger**: A scheduled background worker runs every 60 seconds to close expired auctions, award the highest valid bidder, generate an e-commerce order, and atomically transfer funds between buyer and seller with full `WalletTransaction` audit logs.
4. **End-to-End Delivery & Second-Chance Clearance**: Sellers assign dedicated delivery personnel to track orders from `Pending` to `Delivered`, while unsold items transition to `Pending Clearance` so sellers can re-list them at 50% off for 7 days.

---

## Features & Functionality

### 1. Authentication & Role-Based Access Control
- **JWT + BCrypt Authentication** and **Google OAuth** login (`/api/user/login`, `/api/user/register`, `/api/user/google-login`).
- **Four User Roles**: `Admin`, `Seller`, `Customer`, and `Delivery`.
- Profile & address management (`/api/user/update/profile`) and Admin user status management (`/api/user/update/status`).

### 2. Catalog, Categories & Auction Lifecycle
- **Dynamic Category Mega-Menu** (`CategoryNavbar.jsx`) with category-specific backgrounds, top brands, and subcategories.
- **Live, Upcoming & Clearance Auctions**:
  - Live auctions with countdown timers (`Available`)
  - Upcoming auctions with scheduled launch countdowns (`Upcoming`)
  - Half-price clearance re-listing (`Pending Clearance` → `Clearance` for 7 days)
- **Multi-Image Upload & Serving**: Sellers upload up to 3 product images via `Multer` (`/api/product/add`, `/api/product/:productImageName`).
- **Seller Analytics Dashboard** (`/api/product/seller/dashboard/analytics`): Live, clearance, pending clearance, sold, unsold counts, and total revenue.

### 3. Bidding, Wallet & Razorpay Payments
- Place bids (`/api/product/offer/add`), view product/user bid history, and cancel active bids (`/api/product/offer/id`).
- **Razorpay Integration** (`/api/payment/create-order`, `/api/payment/verify-payment`) with HMAC-SHA256 signature verification.
- **Wallet Transaction Ledger** (`/api/wallet/transaction/fetch`, `/api/wallet/transaction/fetch/all`) tracking `Deposit`, `Payment`, `Earnings`, and `Refund`.

### 4. Order & Delivery Management
- Automated order creation upon auction win (`auctionScheduler.js`).
- Sellers assign delivery personnel (`/api/order/assign/delivery-person`).
- Delivery personnel update delivery status (`Pending`, `Processing`, `On the Way`, `Delivered`), date, and time slot (`/api/order/update/delivery-status`).

### 5. AI-Powered Features
- **AI Auction Chatbot (`/api/chatbot/ask`)**: Uses Google Gemini (`gemini-2.0-flash`) with live MongoDB inventory context and a rule-based fallback.
- **AI Price Predictor (`/api/ai/predict-price`)**: Predicts fair market min/max auction prices in INR for sellers.
- **Personalized Recommendations (`/api/recommendations`)**: Ranks live auctions based on viewed categories, search keywords, and active bid counts.

---

## Technologies Used

| Layer | Technologies |
|-------|-------------|
| **Database** | MongoDB, Mongoose ODM (`8.x`) |
| **Backend** | Node.js, Express.js (`4.x`), JSON Web Tokens (`jsonwebtoken`), `bcryptjs`, `multer`, `razorpay`, `google-auth-library`, `dotenv`, `cors` |
| **Frontend** | React.js (`18.x`), React Router DOM (`6.x`), React Bootstrap, Axios, React Toastify |
| **AI & External APIs** | Google Gemini API (`gemini-2.0-flash`), Razorpay Test Gateway, Google OAuth 2.0 |
| **Testing** | Node.js `assert` + `fetch` end-to-end integration test suite (`backend/tests/api.test.js`) |

---

## Application Architecture

```mermaid
flowchart LR
    Client["React.js Frontend (localhost:3000)"] -->|REST API + JWT| API["Express.js Server (localhost:9090)"]
    API -->|Mongoose ODM| DB[("MongoDB (online_bidding_system)")]
    API -->|60s Interval| Worker["Auction Settlement Scheduler"]
    API -->|HTTPS| Gemini["Google Gemini API"]
    API -->|HTTPS| Razorpay["Razorpay Payment Gateway"]
```

### Project Structure

```text
online-bidding-system/
├── backend/
│   ├── config/
│   │   ├── constants.js              # User roles, product/order/offer statuses
│   │   └── db.js                     # MongoDB connection setup
│   ├── middleware/
│   │   ├── auth.js                   # JWT verification & role authorization
│   │   ├── errorHandler.js           # Centralized Express error handler
│   │   └── upload.js                 # Multer disk storage for product images
│   ├── models/                       # Mongoose schemas
│   │   ├── Address.js
│   │   ├── Category.js
│   │   ├── Order.js
│   │   ├── Product.js
│   │   ├── ProductOffer.js
│   │   ├── User.js
│   │   └── WalletTransaction.js
│   ├── routes/                       # Modular Express API routers
│   │   ├── aiRoutes.js               # /api/ai/predict-price
│   │   ├── categoryRoutes.js         # /api/category/*
│   │   ├── chatbotRoutes.js          # /api/chatbot/ask
│   │   ├── orderRoutes.js            # /api/order/*
│   │   ├── paymentRoutes.js          # /api/payment/*
│   │   ├── productOfferRoutes.js     # /api/product/offer/*
│   │   ├── productRoutes.js          # /api/product/*
│   │   ├── recommendationRoutes.js   # /api/recommendations
│   │   ├── userRoutes.js             # /api/user/*
│   │   └── walletRoutes.js           # /api/wallet/transaction/*
│   ├── services/
│   │   ├── auctionScheduler.js       # Automated expired auction settlement
│   │   └── geminiService.js          # Gemini AI client
│   ├── tests/
│   │   └── api.test.js               # End-to-end API & DB integration tests
│   ├── seed.js                       # Database seeder for demo accounts & data
│   ├── server.js                     # Express app entrypoint
│   └── package.json
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── CategoryComponent/
│   │   ├── NavbarComponent/
│   │   ├── OrderComponent/
│   │   ├── PageComponent/            # HomePage, CategoryNavbar, UpcomingAuctions, ClearanceAuctions, etc.
│   │   ├── ProductComponent/
│   │   ├── ProductOfferComponent/
│   │   ├── UserComponent/
│   │   └── components/               # AI Chatbot widget
│   └── package.json
├── .gitignore
└── README.md
```

---

## Setup & Installation

### Prerequisites
- **Node.js** `>= 18.x` and **npm**
- **MongoDB** running locally on `mongodb://127.0.0.1:27017` (or a MongoDB Atlas URI)

### 1. Clone the Repository
```bash
git clone <your-public-github-repo-url>
cd online-bidding-system
```

### 2. Backend Setup
```bash
cd backend
npm install
```
Create/verify `backend/.env` (see `backend/.env.example`):
```env
PORT=9090
MONGO_URI=mongodb://127.0.0.1:27017/online_bidding_system
JWT_SECRET=your_jwt_secret_here
JWT_EXPIRES_IN=7d
UPLOAD_DIR=./uploads
CORS_ORIGIN=http://localhost:3000
GEMINI_API_KEY=your_gemini_api_key
GEMINI_API_URL=https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=
RAZORPAY_KEY_ID=your_razorpay_key_id
RAZORPAY_KEY_SECRET=your_razorpay_key_secret
```

*(Optional)* Seed demo users, categories, and sample products:
```bash
node seed.js
```
Seeded demo accounts:
- **Admin**: `admin@biddingsystem.com` / `admin123`
- **Seller**: `seller@biddingsystem.com` / `seller123`
- **Customer**: `customer@biddingsystem.com` / `customer123`

### 3. Frontend Setup
```bash
cd ../frontend
npm install
```

---

## Running the Application

### 1. Start the Backend Server (Port `9090`)
```bash
cd backend
npm start
```
*(For development auto-reload, run `npm run dev`.)*

### 2. Start the Frontend Application (Port `3000`)
In a second terminal:
```bash
cd frontend
npm start
```
Open **`http://localhost:3000`** in your browser.

---

## Testing & Known Limitations

### Automated Integration Tests
Run the end-to-end backend test suite against MongoDB (`online_bidding_system_test`):
```bash
cd backend
npm test
```
Verified test coverage (10/10 passing):
1. Health check (`GET /api/health`)
2. Admin login & JWT generation
3. Category creation & retrieval
4. Multi-role registration & login (`Seller`, `Customer`, `Delivery`)
5. Customer wallet top-up
6. Product creation & listing
7. Bid validation (minimum reserve price & wallet balance checks) and bid placement
8. Automated auction settlement, order creation, and buyer-to-seller wallet transfer
9. Delivery person assignment & delivery status updates
10. Personalized recommendations & AI chatbot response

### Frontend Production Build Verification
```bash
cd frontend
npm run build
```

### Known Limitations
- **Local Image Storage**: Product images are saved to `backend/uploads/` on local disk rather than cloud object storage (such as AWS S3 or Cloudinary).
- **Polling Instead of WebSockets**: Live auction countdowns and bid lists update via HTTP requests/refreshes rather than push-based WebSockets.
- **External API Dependencies**: Google Gemini AI and Razorpay test endpoints require internet access and valid API keys/quotas; the chatbot automatically falls back to rule-based responses when Gemini is unavailable.

---

## Screenshots & Demonstration

> Add screenshots or a short screen recording of your running application here before submitting:
> - Home Page & Category Mega-Menu
> - Live / Upcoming / Clearance Auctions
> - Product Bidding Page & Wallet Top-up
> - Seller Dashboard Analytics & Order Delivery Tracking

---

## AI Development Experience (Code0 VS Code Extension)

During development, the **[Code0 VS Code Extension](https://marketplace.visualstudio.com/items?itemName=frigga.code0)** was used inside VS Code to accelerate architecture design, API implementation, MongoDB integration, UI fixes, and testing. Below are 5 specific development activities where Code0 was used:
<img width="959" height="599" alt="Screenshot 2026-12-11 231050" src="https://github.com/user-attachments/assets/7094a07a-dbf4-4efb-b8e0-52109b5b3935" />
<img width="959" height="599" alt="Screenshot 2026-12-11 230938" src="https://github.com/user-attachments/assets/cbdda45d-047d-48b3-9468-7e589b44ab28" />

1. **Activity 1 — Application Architecture & Backend-to-MERN Migration Mapping**
   - *How Code0 helped*: Used Code0 to analyze the existing application's domain entities, role-based access rules (`Admin`, `Seller`, `Customer`, `Delivery`), and REST endpoint contracts so they could be cleanly mapped into a modular Node.js/Express.js + Mongoose architecture.
   - *Independently verified*: Cross-checked every route path, query parameter, and JSON response key against the React frontend's `axios`/`fetch` calls (`src/PageComponent/`, `src/ProductComponent/`, `src/UserComponent/`, `src/OrderComponent/`).
   - *Outcome*: Designed a 10-router Express backend and 7 Mongoose models with `id` virtual transforms for seamless frontend compatibility.

2. **Activity 2 — Mongoose Schema & Express API Implementation**
   - *How Code0 helped*: Used Code0 to scaffold and refine the Mongoose models (`User`, `Address`, `Category`, `Product`, `ProductOffer`, `Order`, `WalletTransaction`), JWT authentication middleware (`backend/middleware/auth.js`), and `Multer` image upload handling (`backend/middleware/upload.js`).
   - *Independently verified*: Reviewed ObjectId validation (`mongoose.isValidObjectId`), password hashing with `bcryptjs`, and route ordering in `productRoutes.js` so `/:productImageName` does not shadow `/fetch/*` or `/search` routes.
   - *Outcome*: All REST endpoints (`user`, `category`, `product`, `offer`, `order`, `payment`, `wallet`, `chatbot`, `ai`, `recommendations`) work with proper HTTP status codes and validation.

3. **Activity 3 — Automated Auction Settlement Scheduler & Wallet Ledger**
   - *How Code0 helped*: Used Code0 to structure the 60-second background settlement logic (`backend/services/auctionScheduler.js`) that identifies expired `Available`/`Clearance` auctions, selects the winning bid, marks losing bids, creates orders, and records `Payment`/`Earnings` wallet transactions.
   - *Independently verified*: Traced edge cases such as auctions with zero active bids (transitioning to `Pending Clearance`) and verified buyer/seller wallet balance math in MongoDB.
   - *Outcome*: Reliable automated auction closure without manual intervention.

4. **Activity 4 — Debugging & UI Fixes in React (`CategoryNavbar` & `UpcomingAuctions`)**
   - *How Code0 helped*: Used Code0 to diagnose why all category mega-menu dropdowns were rendering the same default gradient background (`CategoryNavbar.jsx`) and why upcoming auction countdowns showed `0D 00H 00M 00S` (`UpcomingAuctions.jsx`, `UpcomingAuctionProduct.jsx`).
   - *Independently verified*: Inspected the category names returned by `/api/category/fetch/all`, mapped each category (plus keyword fallbacks) to category-specific imagery, updated upcoming auction dates to Dec 2026–Jan 2027, and verified the production build with `npm run build`.
   - *Outcome*: Every category dropdown displays a tailored background and sub-items, and all upcoming auctions show live countdowns.

5. **Activity 5 — End-to-End API & Database Integration Testing**
   - *How Code0 helped*: Used Code0 to write and debug `backend/tests/api.test.js`, covering registration, login, category CRUD, wallet top-ups, bid validation, auction settlement, delivery status updates, recommendations, and chatbot responses.
   - *Independently verified*: Executed `npm test` against a live local MongoDB instance (`127.0.0.1:27017`) and confirmed all 10 integration tests pass with clean database teardown.
   - *Outcome*: Verified full-stack API and database reliability with repeatable automated tests.

---

## Submission Links

- **Public GitHub Repository**: https://github.com/ayushsingh1028/BidOut
- **Live Vercel Deployment**: https://bidout-chi.vercel.app
- **Demo Video / Screenshots**:
<img width="959" height="595" alt="Screenshot 2026-12-11 231813" src="https://github.com/user-attachments/assets/55fd3ea4-c3d2-435f-887f-14f847f30a60" />
<img width="959" height="599" alt="Screenshot 2026-12-11 231827" src="https://github.com/user-attachments/assets/a0073e79-39df-478c-a220-d0cff05a192d" />
<img width="959" height="599" alt="Screenshot 2026-12-11 231842" src="https://github.com/user-attachments/assets/c47ab64e-c309-4587-9f54-ac527773ba91" />
<img width="959" height="599" alt="Screenshot 2026-12-11 231855" src="https://github.com/user-attachments/assets/dedecbb8-d85d-4748-9820-0b27ccc06f28" />
<img width="957" height="599" alt="Screenshot 2026-12-11 231906" src="https://github.com/user-attachments/assets/8770a4fc-2e70-4f73-bc98-7862df03f09e" />
<img width="959" height="599" alt="Screenshot 2026-12-11 231933" src="https://github.com/user-attachments/assets/a4a42393-457f-4438-93cd-aaaedc0e1482" />
<img width="959" height="599" alt="Screenshot 2026-12-11 231954" src="https://github.com/user-attachments/assets/88202d61-d7e0-4cee-abb7-4a9b559c6446" />
<img width="959" height="599" alt="Screenshot 2026-12-11 232040" src="https://github.com/user-attachments/assets/88c1c52b-3ce3-498c-8962-81e942f8e015" />
<img width="959" height="596" alt="Screenshot 2026-12-11 232101" src="https://github.com/user-attachments/assets/8fba7f5d-91b6-4929-9093-e524c8500f2e" />
<img width="923" height="595" alt="Screenshot 2026-12-11 232120" src="https://github.com/user-attachments/assets/c04b3a41-f911-4857-aaae-d14e3132808a" />











