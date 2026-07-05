import express from "express";
import path from "path";
import { fileURLToPath } from "url";
import { createServer as createViteServer } from "vite";
import { dbStore } from "./server/db.js";
import { Product, Review, Order, User, FilterOptions } from "./src/types.js";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function startServer() {
  const app = express();
  const PORT = 3000;

  // Body parser
  app.use(express.json());

  // Simple in-memory session mock for prototype demo
  let currentUser: User | null = {
    id: "buyer-1",
    email: "aaravjayalwal@gmail.com",
    name: "Aarav Jayalwal",
    role: "buyer",
    location: "Sonoma Heights"
  };

  // --- API ROUTES ---

  // Auth: Get current user
  app.get("/api/auth/me", (req, res) => {
    res.json({ user: currentUser });
  });

  // Auth: Login
  app.post("/api/auth/login", (req, res) => {
    const { email, password, role } = req.body;
    
    if (!email) {
      return res.status(400).json({ error: "Email is required" });
    }

    const users = dbStore.getUsers();
    let user = users.find(u => u.email.toLowerCase() === email.toLowerCase());

    if (!user) {
      // If user doesn't exist, create an auto-registered user for prototype convenience!
      const name = email.split('@')[0];
      const capName = name.charAt(0).toUpperCase() + name.slice(1);
      user = {
        id: `user-${Date.now()}`,
        email: email.toLowerCase(),
        name: capName,
        role: role || 'buyer',
        location: "Beacon Hill",
        shopName: role === 'seller' ? `${capName}'s Handcrafted Goods` : undefined
      };
      users.push(user);
      dbStore.saveUsers(users);
    } else if (role && user.role !== role) {
      // Update role for prototype transition if explicitly requested
      user.role = role;
      if (role === 'seller' && !user.shopName) {
        user.shopName = `${user.name}'s Handcrafted Goods`;
      }
      dbStore.saveUsers(users);
    }

    currentUser = user;
    res.json({ user });
  });

  // Auth: Logout
  app.post("/api/auth/logout", (req, res) => {
    currentUser = null;
    res.json({ success: true });
  });

  // Auth: Register as seller or buyer
  app.post("/api/auth/register", (req, res) => {
    const { email, name, role, location, shopName } = req.body;

    if (!email || !name || !role) {
      return res.status(400).json({ error: "Email, name, and role are required" });
    }

    const users = dbStore.getUsers();
    const existing = users.find(u => u.email.toLowerCase() === email.toLowerCase());
    if (existing) {
      return res.status(400).json({ error: "Email already registered" });
    }

    const newUser: User = {
      id: `user-${Date.now()}`,
      email: email.toLowerCase(),
      name,
      role,
      location: location || "Beacon Hill",
      shopName: role === 'seller' ? (shopName || `${name}'s Handcrafted Goods`) : undefined
    };

    users.push(newUser);
    dbStore.saveUsers(users);
    currentUser = newUser;

    res.json({ user: newUser });
  });

  // Products: Get filtered/searched product list with dynamic stats
  app.get("/api/products", (req, res) => {
    const products = dbStore.getProducts();
    
    // Parse filters
    const search = (req.query.search as string || "").trim().toLowerCase();
    const categories = req.query.categories ? (req.query.categories as string).split(",") : [];
    const locations = req.query.locations ? (req.query.locations as string).split(",") : [];
    const minPrice = req.query.minPrice ? parseFloat(req.query.minPrice as string) : 0;
    const maxPrice = req.query.maxPrice ? parseFloat(req.query.maxPrice as string) : Infinity;
    const sortBy = (req.query.sortBy as string || "featured");
    const sellerId = req.query.sellerId as string;

    // Apply filters step-by-step
    let filtered = [...products];

    // 1. Seller constraint if requested (Seller Dashboard)
    if (sellerId) {
      filtered = filtered.filter(p => p.sellerId === sellerId);
    }

    // 2. Search keyword (full-text search across name, description, category, and location)
    if (search) {
      filtered = filtered.filter(p => 
        p.name.toLowerCase().includes(search) || 
        p.description.toLowerCase().includes(search) ||
        p.category.toLowerCase().includes(search) ||
        p.location.toLowerCase().includes(search)
      );
    }

    // Capture stats matching SEARCH + PRICE before category/location filters to enable dynamic layered selection
    const availableCategories: { [key: string]: number } = {};
    const availableLocations: { [key: string]: number } = {};
    
    filtered.forEach(p => {
      // Check price range
      if (p.price >= minPrice && p.price <= maxPrice) {
        availableCategories[p.category] = (availableCategories[p.category] || 0) + 1;
        availableLocations[p.location] = (availableLocations[p.location] || 0) + 1;
      }
    });

    // 3. Category filter
    if (categories.length > 0 && categories[0] !== "") {
      filtered = filtered.filter(p => categories.includes(p.category));
    }

    // 4. Location filter
    if (locations.length > 0 && locations[0] !== "") {
      filtered = filtered.filter(p => locations.includes(p.location));
    }

    // 5. Price filter
    filtered = filtered.filter(p => p.price >= minPrice && p.price <= maxPrice);

    // 6. Sorting
    if (sortBy === "priceAsc") {
      filtered.sort((a, b) => a.price - b.price);
    } else if (sortBy === "priceDesc") {
      filtered.sort((a, b) => b.price - a.price);
    } else if (sortBy === "rating") {
      filtered.sort((a, b) => b.rating - a.rating);
    } else if (sortBy === "newest") {
      filtered.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
    } else {
      // Default / Featured
      filtered.sort((a, b) => {
        if (a.featured && !b.featured) return -1;
        if (!a.featured && b.featured) return 1;
        return 0;
      });
    }

    // Compile dynamic stats of available categories and locations
    const categoryStats = Object.keys(availableCategories).map(name => ({
      name,
      count: availableCategories[name]
    })).sort((a, b) => b.count - a.count);

    const locationStats = Object.keys(availableLocations).map(name => ({
      name,
      count: availableLocations[name]
    })).sort((a, b) => b.count - a.count);

    // Compute absolute max price for sliding range
    const allPrices = products.map(p => p.price);
    const absoluteMaxPrice = allPrices.length > 0 ? Math.ceil(Math.max(...allPrices)) : 100;

    res.json({
      products: filtered,
      categoryStats,
      locationStats,
      absoluteMaxPrice
    });
  });

  // Get single product with full reviews list
  app.get("/api/products/:id", (req, res) => {
    const { id } = req.params;
    const products = dbStore.getProducts();
    const product = products.find(p => p.id === id);

    if (!product) {
      return res.status(404).json({ error: "Product not found" });
    }

    const reviews = dbStore.getReviews();
    const productReviews = reviews
      .filter(r => r.productId === id)
      .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());

    res.json({
      product,
      reviews: productReviews
    });
  });

  // Add new review
  app.post("/api/products/:id/reviews", (req, res) => {
    const { id } = req.params;
    const { authorName, rating, comment } = req.body;

    if (!authorName || !rating || !comment) {
      return res.status(400).json({ error: "All review fields (authorName, rating, comment) are required" });
    }

    const products = dbStore.getProducts();
    const product = products.find(p => p.id === id);
    if (!product) {
      return res.status(404).json({ error: "Product not found" });
    }

    const newReview: Review = {
      id: `rev-${Date.now()}`,
      productId: id,
      authorName,
      rating: Number(rating),
      comment,
      createdAt: new Date().toISOString()
    };

    dbStore.addReview(newReview);
    res.json({ review: newReview });
  });

  // Create new product (Seller access)
  app.post("/api/products", (req, res) => {
    if (!currentUser || currentUser.role !== 'seller') {
      return res.status(403).json({ error: "Only registered sellers can list products" });
    }

    const { name, description, price, category, imageUrl, stock, location } = req.body;

    if (!name || !description || !price || !category || !imageUrl || !stock || !location) {
      return res.status(400).json({ error: "All product attributes are required" });
    }

    const products = dbStore.getProducts();
    const newProduct: Product = {
      id: `prod-${Date.now()}`,
      name,
      description,
      price: parseFloat(price),
      category,
      imageUrl,
      stock: parseInt(stock),
      location,
      sellerId: currentUser.id,
      sellerName: currentUser.shopName || currentUser.name,
      rating: 0,
      reviewsCount: 0,
      createdAt: new Date().toISOString(),
      featured: false
    };

    products.push(newProduct);
    dbStore.saveProducts(products);

    res.json({ product: newProduct });
  });

  // Delete product (Seller access)
  app.delete("/api/products/:id", (req, res) => {
    if (!currentUser || currentUser.role !== 'seller') {
      return res.status(403).json({ error: "Only sellers can delete products" });
    }

    const { id } = req.params;
    const products = dbStore.getProducts();
    const index = products.findIndex(p => p.id === id && p.sellerId === currentUser?.id);

    if (index === -1) {
      return res.status(404).json({ error: "Product not found or unauthorized" });
    }

    products.splice(index, 1);
    dbStore.saveProducts(products);

    res.json({ success: true });
  });

  // Update product stock directly
  app.patch("/api/products/:id/stock", (req, res) => {
    if (!currentUser || currentUser.role !== 'seller') {
      return res.status(403).json({ error: "Only sellers can update stock" });
    }

    const { id } = req.params;
    const { stock } = req.body;

    if (stock === undefined || stock < 0) {
      return res.status(400).json({ error: "Valid stock value is required" });
    }

    const products = dbStore.getProducts();
    const product = products.find(p => p.id === id && p.sellerId === currentUser?.id);

    if (!product) {
      return res.status(404).json({ error: "Product not found or unauthorized" });
    }

    product.stock = parseInt(stock);
    dbStore.saveProducts(products);

    res.json({ product });
  });

  // Get orders list (Seller gets store orders, Buyer gets purchase history)
  app.get("/api/orders", (req, res) => {
    if (!currentUser) {
      return res.status(401).json({ error: "Unauthorized" });
    }

    const orders = dbStore.getOrders();
    
    if (currentUser.role === 'seller') {
      // Find orders that contain items owned by this seller
      const sellerOrders = orders.map(order => {
        // filter items belonging to this seller
        const products = dbStore.getProducts();
        const sellerProductIds = products
          .filter(p => p.sellerId === currentUser?.id)
          .map(p => p.id);

        const sellerItems = order.items.filter(item => sellerProductIds.includes(item.productId));
        
        if (sellerItems.length === 0) return null;

        return {
          ...order,
          items: sellerItems,
          totalAmount: sellerItems.reduce((sum, item) => sum + (item.price * item.quantity), 0)
        };
      }).filter(Boolean);

      return res.json({ orders: sellerOrders });
    } else {
      // Buyer gets their own orders
      const buyerOrders = orders.filter(o => o.userId === currentUser?.id);
      res.json({ orders: buyerOrders });
    }
  });

  // Create order / Checkout
  app.post("/api/orders", (req, res) => {
    const { shippingAddress, items } = req.body;

    if (!shippingAddress || !items || !Array.isArray(items) || items.length === 0) {
      return res.status(400).json({ error: "Shipping address and active items are required" });
    }

    const products = dbStore.getProducts();
    
    // Validate stock
    for (const item of items) {
      const dbProd = products.find(p => p.id === item.productId);
      if (!dbProd) {
        return res.status(400).json({ error: `Product ${item.productName} no longer exists` });
      }
      if (dbProd.stock < item.quantity) {
        return res.status(400).json({ error: `Insufficient stock for ${dbProd.name}. Available: ${dbProd.stock}` });
      }
    }

    // Process order
    const orderItems = items.map(item => {
      const dbProd = products.find(p => p.id === item.productId)!;
      return {
        productId: item.productId,
        productName: dbProd.name,
        price: dbProd.price,
        quantity: item.quantity,
        imageUrl: dbProd.imageUrl
      };
    });

    const totalAmount = orderItems.reduce((sum, item) => sum + (item.price * item.quantity), 0);

    const newOrder: Order = {
      id: `ord-${Date.now()}`,
      userId: currentUser?.id || "anonymous-buyer",
      buyerName: currentUser?.name || "Guest Buyer",
      buyerEmail: currentUser?.email || "guest@example.com",
      shippingAddress,
      items: orderItems,
      totalAmount: parseFloat(totalAmount.toFixed(2)),
      status: "pending",
      createdAt: new Date().toISOString(),
      location: currentUser?.location || "Greenwich Valley"
    };

    dbStore.addOrder(newOrder);
    res.json({ order: newOrder });
  });


  // --- VITE DEV / PRODUCTION MIDDLEWARE ---

  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`[Local E-Commerce Server] running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
