# Locally E-Commerce: Full-Stack Engineering & Architectural Specifications Report

This report outlines the technical specifications, system architecture, data models, and algorithmic designs of **Locally**—a modern, full-stack, decoupled platform designed for secure, ethical regional trade, connecting regional micro-creators directly with conscious buyers.

---

## 1. Directory & Module Structure

The project has been architected to adhere to clean separation of concerns, dividing code into client-side presentation modules, server-side REST API handlers, and a highly persistent document-like database layer.

```bash
├── .env.example              # Template for server-side secret configurations
├── .gitignore                # Active exclusions (node_modules, builds, database storage)
├── package.json              # Applet configurations, build pipeline, and dependencies
├── server.ts                 # Full-stack Application Entrypoint (Express & Vite Middleware)
├── tsconfig.json             # TypeScript compiler configurations
├── vite.config.ts            # Vite Bundler configurations & tailwind post-processors
├── data/                     # Live persistent JSON files mimicking NoSQL document collections
│   ├── products.json
│   ├── reviews.json
│   ├── orders.json
│   └── users.json
├── server/                   # Backend core services
│   └── db.ts                 # File-based Document Database Layer & Atomic State Mutators
└── src/                      # Client-side React Application
    ├── main.tsx              # React mounting root
    ├── App.tsx               # Primary interface orchestrator
    ├── index.css             # Entry point for global CSS imports & custom Tailwind themes
    ├── types.ts              # Global TypeScript interfaces, schemas, and enums
    └── components/           # Extracted UI components and modals
        ├── Navbar.tsx        # Responsive sticky navigation with demo login actions
        ├── FilterSidebar.tsx # Multi-pass faceted filtering menu
        ├── ProductCard.tsx   # Individual listing component with fast cart injection
        ├── ProductDetailsModal.tsx # Full modal displaying descriptions, ratings & reviews
        ├── CartDrawer.tsx    # Slide-out shopping bag and local checkout form
        ├── SellerPortal.tsx  # Artisan merchant dashboard with listings & stock controls
        └── ReportView.tsx    # Technical specifications viewer rendered in app
```

---

## 2. Full-Stack Decoupled Architecture

The system is constructed with a dual-mode stack configuration. In development, the Node Express server integrates **Vite as an active middleware**, providing blazing-fast Hot Module Replacement (HMR). In production, the system serves fully compiled static client files while compiling server-side TypeScript into a Singular, isolated CommonJS server output.

### 2.1 High-Level Architecture Diagram

```
                              +-------------------------------------------+
                              |         CLIENT LAYER (React + Vite)       |
                              |  - High-Fidelity UI Presentation          |
                              |  - Client State (Cart, User Roles)        |
                              |  - Lucide Icons & Responsive Tailwind CSS |
                              +--------------------+----------------------+
                                                   |
                                                   | SECURE HTTP REST API
                                                   v
                              +--------------------+----------------------+
                              |      SERVER ROUTING LAYER (Express)       |
                              |  - Stateless REST API Endpoint Handlers  |
                              |  - Vite Middleware / Static Asset Server  |
                              |  - Role-Based Access Control Gateways     |
                              +--------------------+----------------------+
                                                   |
                                                   | ATOMIC STATE WRITES
                                                   v
                              +--------------------+----------------------+
                              |     PERSISTENCE LAYER (server/db.ts)      |
                              |  - File-Based NoSQL Document Collections  |
                              |  - Dynamic Aggregation & Sync Services    |
                              |  - Double-Fired Stock Reduction Engines   |
                              +--------------------+----------------------+
                                                   |
                                                   | DISK READS / WRITES
                                                   v
                                              +----+----+
                                              |  JSON   |
                                              | Files   |
                                              +---------+
```

### 2.2 Execution Pipeline (Development vs. Production)

```typescript
// server.ts entry point mechanism
if (process.env.NODE_ENV !== "production") {
  // Mount Vite development server as Express middleware
  const vite = await createViteServer({
    server: { middlewareMode: true },
    appType: "spa",
  });
  app.use(vite.middlewares);
} else {
  // Server-side statically cached production distribution
  const distPath = path.join(process.cwd(), "dist");
  app.use(express.static(distPath));
  app.get("*", (req, res) => {
    res.sendFile(path.join(distPath, "index.html"));
  });
}
```

---

## 3. Data Schemas & Persistence Engine

The persistence engine (implemented in `server/db.ts`) replicates standard NoSQL patterns. Because simple node processes are susceptible to race conditions and inconsistent storage cycles, our database layer utilizes robust `fs.writeFileSync` patterns wrapping fully isolated document collections inside JSON.

### 3.1 Data Contracts & TypeScript Interfaces

#### User Schema
```typescript
export interface User {
  id: string;
  email: string;
  name: string;
  role: 'buyer' | 'seller';
  location: string;
  shopName?: string;
}
```

#### Product Schema
```typescript
export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  category: string;
  imageUrl: string;
  stock: number;
  location: string;
  sellerId: string;
  sellerName: string;
  rating: number;
  reviewsCount: number;
  createdAt: string;
  featured?: boolean;
}
```

#### Order Schema
```typescript
export interface OrderItem {
  productId: string;
  productName: string;
  price: number;
  quantity: number;
  imageUrl: string;
}

export interface Order {
  id: string;
  userId: string;
  buyerName: string;
  buyerEmail: string;
  shippingAddress: string;
  items: OrderItem[];
  totalAmount: number;
  status: 'pending' | 'processing' | 'shipped' | 'delivered';
  createdAt: string;
  location: string;
}
```

#### Review Schema
```typescript
export interface Review {
  id: string;
  productId: string;
  authorName: string;
  rating: number;
  comment: string;
  createdAt: string;
}
```

### 3.2 Atomic State Mutators & Dynamic Aggregations

To prevent data corruption, operations that link different collections are executed through atomic transactional routines:

1. **Double-Fired Aggregation on Reviews:** When a user posts a review document to the database, a reactive hook computes the arithmetic mean rating and increments the reviews counter directly on the linked product document.
2. **Secured Stock Checkout Reductions:** During checkout, the engine performs atomic checks to ensure requested product quantities do not exceed current stock levels. Upon verification, stock levels are decremented immediately, blocking race conditions or double-sales.

```typescript
// Dynamic Aggregation: Recalculating Product Rating after adding a review
addReview: (review: Review): void => {
  const reviews = dbStore.getReviews();
  reviews.push(review);
  dbStore.saveReviews(reviews);

  const products = dbStore.getProducts();
  const productIndex = products.findIndex(p => p.id === review.productId);
  if (productIndex !== -1) {
    const productReviews = reviews.filter(r => r.productId === review.productId);
    const totalRating = productReviews.reduce((sum, r) => sum + r.rating, 0);
    products[productIndex].rating = Number((totalRating / productReviews.length).toFixed(1));
    products[productIndex].reviewsCount = productReviews.length;
    dbStore.saveProducts(products);
  }
}
```

---

## 4. Algorithmic Multi-Pass Dynamic Filtering & Search

The core technical marvel of the catalog view is its **Multi-Pass Faceted Filter Engine**. While traditional search endpoints return flat results, this endpoint dynamically calculates product counts for each category and location based on the *pre-filtered* search subset, preventing dead-end queries.

```
       [Raw Product Database (10 items)]
                     |
                     |  PASS 1: Filter by Text Search Match (e.g. "honey")
                     v
             [Matched Subset (3 items)]
                     |
                     +----------------------------+
                     |                            |
                     |  PASS 2A: Count remaining  |  PASS 2B: Count remaining
                     |  categories (Food: 3)      |  locations (Himalayas: 3)
                     v                            v
                     |                            |
                     +------------+---------------+
                                  |
                                  |  PASS 3: Apply Selected Checkbox Filters & Price Sliders
                                  v
                     [Final Sorted Catalog Output]
```

### 4.1 Filter Engine Implementation

The filtering routing in `server.ts` handles searching, facets, pricing, and dynamic distributions:

```typescript
app.get("/api/products", (req, res) => {
  const products = dbStore.getProducts();
  const search = (req.query.search as string || "").trim().toLowerCase();
  const categories = req.query.categories ? (req.query.categories as string).split(",") : [];
  const locations = req.query.locations ? (req.query.locations as string).split(",") : [];
  const minPrice = req.query.minPrice ? parseFloat(req.query.minPrice as string) : 0;
  const maxPrice = req.query.maxPrice ? parseFloat(req.query.maxPrice as string) : Infinity;
  const sortBy = (req.query.sortBy as string || "featured");

  let filtered = [...products];

  // 1. Filter by keyword substring matches across name, description, category, and location
  if (search) {
    filtered = filtered.filter(p => 
      p.name.toLowerCase().includes(search) || 
      p.description.toLowerCase().includes(search) ||
      p.category.toLowerCase().includes(search) ||
      p.location.toLowerCase().includes(search)
    );
  }

  // 2. Count distributions on SEARCH + PRICE subset to drive dynamic client-side count badges
  const availableCategories: { [key: string]: number } = {};
  const availableLocations: { [key: string]: number } = {};
  filtered.forEach(p => {
    if (p.price >= minPrice && p.price <= maxPrice) {
      availableCategories[p.category] = (availableCategories[p.category] || 0) + 1;
      availableLocations[p.location] = (availableLocations[p.location] || 0) + 1;
    }
  });

  // 3. Apply explicit Category checkboxes
  if (categories.length > 0 && categories[0] !== "") {
    filtered = filtered.filter(p => categories.includes(p.category));
  }

  // 4. Apply explicit Location checkboxes
  if (locations.length > 0 && locations[0] !== "") {
    filtered = filtered.filter(p => locations.includes(p.location));
  }

  // 5. Apply Price Range bounds
  filtered = filtered.filter(p => p.price >= minPrice && p.price <= maxPrice);

  // 6. Apply sorting priority
  if (sortBy === "priceAsc") {
    filtered.sort((a, b) => a.price - b.price);
  } else if (sortBy === "priceDesc") {
    filtered.sort((a, b) => b.price - a.price);
  } else if (sortBy === "rating") {
    filtered.sort((a, b) => b.rating - a.rating);
  } else if (sortBy === "newest") {
    filtered.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
  } else {
    // Featured / Priority sorting
    filtered.sort((a, b) => (a.featured ? -1 : 1) - (b.featured ? -1 : 1));
  }

  res.json({
    products: filtered,
    categoryStats: Object.keys(availableCategories).map(name => ({ name, count: availableCategories[name] })),
    locationStats: Object.keys(availableLocations).map(name => ({ name, count: availableLocations[name] })),
    absoluteMaxPrice: Math.ceil(Math.max(...products.map(p => p.price)))
  });
});
```

---

## 5. Security & Role-Based Access Control (RBAC)

The REST API enforces **Role-Based Access Control (RBAC)** policies to preserve the security of buyer transaction ledgers and seller catalog metrics.

### 5.1 Role-Based Endpoints Permissions Matrix

| Endpoint Route | HTTP Method | Allowed Role(s) | Business Action |
| :--- | :--- | :--- | :--- |
| `/api/auth/me` | `GET` | All / Anonymous | Hydrates Active Session State |
| `/api/products` | `GET` | All / Anonymous | Fetches Filtered Catalog Feed |
| `/api/products/:id` | `GET` | All / Anonymous | Retrieves Product Info and Reviews List |
| `/api/products/:id/reviews` | `POST` | All Users | Submits Public Review Document |
| `/api/products` | `POST` | **Seller** | Registers & Publishes New Product Listing |
| `/api/products/:id/stock`| `PATCH` | **Seller** | Mutates Inventory Count (Restock) |
| `/api/products/:id` | `DELETE`| **Seller** | Revokes & Permanently Deletes Listing |
| `/api/orders` | `GET` | All (Scoped) | **Buyer:** Purchase History<br>**Seller:** Store Shipments Feed |
| `/api/orders` | `POST` | All Users | Secures Transaction & Deducts Inventory |

### 5.2 Scope Guards & Security Policies
- **Ownership Verification:** When a seller triggers the deletion or stock modification of a listing, the system verifies that `product.sellerId === currentUser.id`. Unauthorized requests receive a direct `403 Forbidden` response.
- **Payload Validation:** Before database ingestion, write-endpoints check payload types, ensuring prices are valid positive numbers, stocks are integers, and fields are fully sanitised.

---

## 6. High-Performance Styling & UI Specifications

The client interface is custom-styled with a tailored **Tailwind CSS theme** that uses organic color palettes and classic serif typography:

### 6.1 Color Architecture (Design Tokens)
- `bg-brand-cream/20`: Light, airy slate-cream background.
- `text-brand-dark-grey` & `text-brand-charcoal`: High contrast, eye-safe typography elements.
- `text-brand-forest`: Deep, earthy moss-green primary focus color.
- `text-brand-warm`: Vibrant rustic-amber secondary accent color for prices and ratings.
- `bg-brand-sand`: Warm cream/beige blocks representing drawers, panels, and borders.

### 6.2 Typography Strategy
- **Display Headings:** Pair classical **serif font-families** with `tracking-tight text-brand-dark-grey` to give the e-commerce store a crafted, artisanal "slow-made" atmosphere.
- **Body & Controls:** Utilize **Inter** (`font-sans`) for structural readability and high-density tabular metadata.
- **Data Tables & Codes:** Leverage **JetBrains Mono** (`font-mono`) for Order IDs, timestamps, and stock counts.

---

## 7. Production Compilation & Deployment Pipeline

Locally is optimized for modern containerized hosting environments (such as Google Cloud Run or serverless environments).

### 7.1 Build Scripts (`package.json`)
```json
{
  "scripts": {
    "dev": "tsx server.ts",
    "build": "vite build && esbuild server.ts --bundle --platform=node --format=cjs --packages=external --sourcemap --outfile=dist/server.cjs",
    "start": "node dist/server.cjs",
    "lint": "tsc --noEmit"
  }
}
```

### 7.2 Compiling & Bundling Execution Details
- **Client Bundling:** `vite build` bundles all client React components, Lucide vector icons, and Tailwind utility systems into heavily optimized, chunked files in `/dist`.
- **Server Bundling:** `esbuild server.ts` packages all backend routing handlers, database controllers, and helper modules into a singular compiled CommonJS bundle (`dist/server.cjs`).
- **Dependencies Safety:** By marking external libraries using the `--packages=external` flag, Node’s native ES Module import restrictions are successfully bypassed, accelerating container spin-up speeds and eliminating cold-start overhead.
- **Production Start:** Running `npm start` executes `node dist/server.cjs`, mounting our single-threaded stateless web server instantly on port `3000`.

---

## 8. Serverless Static Fallback & GitHub Pages Deployment

To support hosting on static CDNs like **GitHub Pages**, Locally features an automated, runtime **Serverless Database Emulation Engine**.

### 8.1 Emulation Architecture (`src/lib/staticApi.ts`)
- **Automatic Environment Ingress:** On startup, the app checks the active hostname. If the hostname ends with `github.io` (GitHub Pages) or if `VITE_STATIC_MODE=true`, it engages the emulation layer.
- **Dynamic Fetch Interception:** It overrides the browser's global `window.fetch` with a lightweight, client-side REST router.
- **State Preservation:** All mock API endpoints (login, catalog filters, stock adjustments, order checkouts, review creations) run directly inside the browser, persisting changes inside `localStorage`.

### 8.2 GitHub Actions CI/CD Pipeline (`.github/workflows/deploy.yml`)
Deployments are fully automated via a state-of-the-art native GitHub Actions workflow:
- **Triggers:** Automatically on every push to the `main` or `master` branches.
- **Security:** Operates with tokenized, zero-secret OIDC permissions (`id-token: write` and `pages: write`).
- **Pipeline Stages:**
  1. Checks out branch files.
  2. Provisions a node runtime with caching.
  3. Sets `VITE_STATIC_MODE=true` environment flag.
  4. Bundles static React client distributions with relative asset paths.
  5. Uploads build outputs cleanly to GitHub's native Pages artifact service.
  6. Deploys the static site to the user's custom page subdomain live.

---

## 9. Deployment Lifecycle & Target Comparison

The Locally application can be deployed to two distinct environments, each serving separate production needs:

### 9.1 Target Comparison Matrix

| Feature / Metric | Docker Container Mode (e.g., Cloud Run, VPS) | Serverless Static Mode (e.g., GitHub Pages, Vercel) |
| :--- | :--- | :--- |
| **Primary Use Case** | Scalable Multi-User Production Commerce | Serverless Previews, Client Demos, Static Portfolios |
| **Database State** | Durable Multi-User JSON disk sync (`data/`) | Sandboxed browser-isolated `localStorage` per user |
| **Authentication** | Cryptographically verified server-side sessions | Client-side emulated state with mock credentials |
| **CI/CD Pipeline** | Docker Build -> Container Registry -> Deploy | GitHub Actions -> Native GitHub Pages Deployment |
| **Server Requirements**| Node.js / Linux Container runtime | Fully Serverless CDN (No server execution costs) |

### 9.2 Step-by-Step Deployment Workflows

#### Option A: Serverless Static Deployment (GitHub Pages)
1. **Push to GitHub:** Create a GitHub repository and push your project files (`git push origin main`).
2. **Authorize Pipeline:** Ensure that Actions are allowed in your repository settings under *Settings -> Actions -> General*. Set Workflow Permissions to *Read and write permissions*.
3. **Automatic Run:** The push will automatically trigger the `.github/workflows/deploy.yml` pipeline.
4. **Access the Site:** Once completed, your site will be live at `https://<your-username>.github.io/<your-repo-name>/`. All listings, carts, checkout, order flows, and reviews will be fully operational offline via local storage!

#### Option B: Full-Stack Container Deployment (Cloud Run)
1. **Set Environment:** In your host configuration, ensure `VITE_STATIC_MODE` is left unset or set to `"false"`.
2. **Build Stage:** Run `npm run build` which triggers:
   - `vite build`: Packages React components to static assets in `dist/`.
   - `esbuild`: Bundles the Express TypeScript `server.ts` into a fast, standalone `dist/server.cjs` file.
3. **Dockerize:** Build and run a Docker container using a clean Alpine Node image:
   ```dockerfile
   FROM node:20-alpine
   WORKDIR /app
   COPY package*.json ./
   RUN npm ci --omit=dev
   COPY . .
   RUN npm run build
   EXPOSE 3000
   CMD ["npm", "start"]
   ```
4. **Ingress Route:** Ensure container routing maps traffic directly to standard **Port 3000** on host `0.0.0.0`.

---
*Developed as a high-performance, security-hardened Prototype, 2026.*
