# Locally — Full-Stack Regional Artisan E-Commerce

Locally is a highly polished, secure, and performant full-stack e-commerce platform designed to foster ethical regional trade. It bridges the gap between regional micro-creators and conscious buyers, offering dynamic faceted catalog filtering, detailed artisan profiles, reviews, interactive carts, checkout, and dedicated dashboards for merchants.

The application features a unique **Dual-Mode Hybrid Architecture**. It operates as a full-stack Node/Express application in containerized environments, and seamlessly falls back to a **Serverless Client-Only Offline Mode** (powered by an in-browser database interceptor and `localStorage`) when hosted on static hosting services like **GitHub Pages**.

---

## 🚀 Key Features
- **Artisanal Catalog Search & Dynamic Filters:** Search products by term and filter dynamically across categories, locations, and price ranges. Dynamic counter badges update intelligently to prevent dead-end queries.
- **Dedicated Seller Portal:** Easily toggle between Buyer and Seller viewpoints. Sellers can publish new listings, manage inventory, restock items, and monitor active shipments.
- **Detailed Artisan Profiles & Reviews:** Transparent micro-creator ratings, descriptions, and verified buyer reviews with real-time score aggregations.
- **Interactive Shopping Bag:** Smooth slide-out cart drawer with dynamic delivery fees, checkout form validation, and atomic stock verification.
- **Detailed Architectural Report:** An active engineering report is built directly into the client UI to inspect data models, routing flows, and deployment blueprints.

---

## 🛠️ Hybrid Architecture Spec

Locally dynamically adapts to its runtime environment:
1. **Full-Stack Container Mode:** Uses **Node Express** on the backend and **React (Vite)** on the client. It persists collections inside JSON-structured documents under `data/` and computes atomic transactional operations (like review-average aggregates and inventory deductions) on the server.
2. **Serverless Static Mode (GitHub Pages Friendly):** An automated in-browser interception layer (`src/lib/staticApi.ts`) mocks REST API behaviors. It intercepts the global `fetch` API, running schema validations, inventory updates, and aggregations directly in the browser, storing state securely in client-side `localStorage`.

---

## 📦 Directory Structure Overview

```bash
├── .github/workflows/        # CI/CD Workflows
│   └── deploy.yml            # Automated GitHub Pages Deployment Actions Pipeline
├── data/                     # File-based NoSQL database collections (JSON)
│   ├── products.json
│   ├── reviews.json
│   ├── orders.json
│   └── users.json
├── server/                   # Backend Database Access Objects
│   └── db.ts                 # Database persistence layer and atomic mutators
├── src/                      # Client-side React Application
│   ├── main.tsx              # Application mounting root
│   ├── App.tsx               # Main application and tab controller
│   ├── types.ts              # Global TypeScript schemas and types
│   ├── index.css             # Tailwind style configuration
│   ├── components/           # Modularized UI Components
│   │   ├── Navbar.tsx        # Floating navigation bar with role selection
│   │   ├── FilterSidebar.tsx # Advanced multi-pass sidebar counters
│   │   ├── ProductCard.tsx   # Artisan product feed card
│   │   ├── ProductDetailsModal.tsx # Detailed modal for reviews and ratings
│   │   ├── CartDrawer.tsx    # Slide-out checkout form
│   │   ├── SellerPortal.tsx  # Merchant dashboard and metrics logs
│   │   └── ReportView.tsx    # On-screen technical specification viewer
│   └── lib/
│       └── staticApi.ts      # Serverless LocalStorage database interceptor
├── server.ts                 # Dev Vite-Express Middleware & Production Static Server
├── Dockerfile                # Production multi-stage Docker container specification
├── docker-compose.yml        # Docker Compose manifest with persistent disk mounting
├── package.json              # Compile scripts, bundle managers, and project dependencies
└── tsconfig.json             # TypeScript compiler settings
```

---

## 💻 Getting Started

### Prerequisites
- [Node.js](https://nodejs.org/) (v20+ recommended)
- [npm](https://www.npmjs.com/)

### Installation
1. Clone your project directory or extract the downloaded zip file:
   ```bash
   cd locally-ecommerce
   ```
2. Install all development and production dependencies:
   ```bash
   npm install
   ```

### Running Locally (Development Mode)
To boot up the application with a hot-reloading development server:
```bash
npm run dev
```
Open your browser to `http://localhost:3000`. The application will start in **Full-Stack Mode**, mounting Vite directly as an Express server middleware.

---

## 🐳 Running with Docker

Locally is fully containerized using optimized, secure, multi-stage Alpine images.

### Method 1: Using Docker Compose (Recommended)
Docker Compose automatically maps ports and mounts a directory volume to persist database adjustments to your host system:
```bash
docker-compose up --build
```
- Open `http://localhost:3000` to interact with your running app.
- Database changes are safely written to the `./data` directory in your project root.

### Method 2: Raw Docker Commands
1. Build the container image:
   ```bash
   docker build -t locally-app .
   ```
2. Run the container:
   ```bash
   docker run -p 3000:3000 --name locally-running-app locally-app
   ```

---

## 🌐 Deploying to GitHub Pages

Locally includes a pre-configured, native GitHub Actions CI/CD pipeline (`.github/workflows/deploy.yml`) designed to publish your application serverless-ready to GitHub Pages.

### Automatic Deployment Instructions
1. Push your project folder to your private or public GitHub repository.
2. In your GitHub repository:
   - Go to **Settings -> Actions -> General**.
   - Under **Workflow permissions**, select **Read and write permissions**, and click **Save**.
3. Push a commit to your `main` or `master` branch.
4. The pipeline will trigger automatically, set `VITE_STATIC_MODE=true`, compile your React bundle, configure relative assets, and host your site live at `https://<your-username>.github.io/<your-repo-name>/`.

---

## 📈 Production Compiling and Bundling

If you are hosting Locally on cloud servers (e.g., Google Cloud Run, AWS EC2, or a VPS) without Docker, use the native compilation pipeline:

1. **Build Step:**
   ```bash
   npm run build
   ```
   This script triggers a dual compiler workflow:
   - **Vite:** Compiles and minifies client-side React code into static assets under `dist/`.
   - **esbuild:** Transpiles and packages `server.ts` into a single self-contained Node-compatible file (`dist/server.cjs`), eliminating module resolution delays at runtime.

2. **Start Step:**
   ```bash
   npm start
   ```
   Launches the compiled server instantly on Port 3000.

---
*Locally E-Commerce Prototype — Production Ready.*
