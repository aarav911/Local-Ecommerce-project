import { Product, User, Review, Order } from '../types';

// Seed Data
const initialUsers: User[] = [
  {
    id: "buyer-1",
    email: "aaravjayalwal@gmail.com",
    name: "Aarav Jayalwal",
    role: "buyer",
    location: "Sonoma Heights"
  },
  {
    id: "seller-1",
    email: "anand@ridgeharvests.com",
    name: "Anand Sen",
    role: "seller",
    location: "Himalayan Ridge",
    shopName: "Anand's Ridge Harvests"
  },
  {
    id: "seller-2",
    email: "weavers@greenwich.org",
    name: "Evelyn Reed",
    role: "seller",
    location: "Greenwich Valley",
    shopName: "Greenwich Eco-Weavers"
  }
];

const initialProducts: Product[] = [
  {
    id: "prod-1",
    name: "Himalayan Raw Wild Honey",
    description: "Pure, unprocessed honey harvested by traditional honey hunters in the high-altitude cliffs of the Himalayas. Features a rich, complex floral profile and powerful antioxidant properties.",
    price: 24.99,
    category: "Artisanal Food",
    imageUrl: "https://images.unsplash.com/photo-1587049352846-4a222e784d38?auto=format&fit=crop&q=80&w=600",
    stock: 37,
    location: "Himalayan Ridge",
    sellerId: "seller-1",
    sellerName: "Anand's Ridge Harvests",
    rating: 4.9,
    reviewsCount: 3,
    createdAt: "2026-07-05T06:23:09.156Z",
    featured: true
  },
  {
    id: "prod-2",
    name: "Handwoven Bamboo Basket",
    description: "Meticulously woven over three days using sustainably sourced organic bamboo. A beautiful, durable centerpiece that combines traditional tribal patterns with modern functional design.",
    price: 39.5,
    category: "Handicrafts",
    imageUrl: "https://images.unsplash.com/photo-1590736969955-71cb54857544?auto=format&fit=crop&q=80&w=600",
    stock: 12,
    location: "Greenwich Valley",
    sellerId: "seller-2",
    sellerName: "Greenwich Eco-Weavers",
    rating: 4.7,
    reviewsCount: 2,
    createdAt: "2026-07-05T06:23:09.156Z",
    featured: true
  },
  {
    id: "prod-3",
    name: "Terracotta Clay Coffee Mug Set",
    description: "Set of two hand-thrown terracotta mugs made from natural rich clay. Double-fired for strength, leaving a highly tactile, earthy texture on the outer surface and a food-safe glazed interior.",
    price: 28,
    category: "Handicrafts",
    imageUrl: "https://images.unsplash.com/photo-1612196808214-b8e1d6145a8c?auto=format&fit=crop&q=80&w=600",
    stock: 18,
    location: "Beacon Hill",
    sellerId: "seller-3",
    sellerName: "Beacon Potteries",
    rating: 4.6,
    reviewsCount: 2,
    createdAt: "2026-07-05T06:23:09.156Z",
    featured: false
  },
  {
    id: "prod-4",
    name: "Cold-Pressed Rosemary Olive Oil",
    description: "Single-origin extra virgin olive oil, cold-pressed within hours of harvest and infused with fresh, organic estate-grown rosemary. Ideal for dipping, roasting, and dressing salads.",
    price: 18.95,
    category: "Artisanal Food",
    imageUrl: "https://images.unsplash.com/photo-1474979266404-7eaacbcd87c5?auto=format&fit=crop&q=80&w=600",
    stock: 40,
    location: "Sonoma Heights",
    sellerId: "seller-4",
    sellerName: "Sonoma Groves & Infusions",
    rating: 4.8,
    reviewsCount: 2,
    createdAt: "2026-07-05T06:23:09.156Z",
    featured: true
  },
  {
    id: "prod-5",
    name: "Handcrafted Organic Saffron Tea",
    description: "An elegant blend of loose-leaf organic black tea leaves layered with grade-A Kashmiri saffron threads and sweet cardamom. Rich in flavor, soothing aroma, and highly comforting.",
    price: 32,
    category: "Regional Specialties",
    imageUrl: "https://images.unsplash.com/photo-1536256263959-770b48d82b0a?auto=format&fit=crop&q=80&w=600",
    stock: 25,
    location: "Himalayan Ridge",
    sellerId: "seller-1",
    sellerName: "Anand's Ridge Harvests",
    rating: 5,
    reviewsCount: 1,
    createdAt: "2026-07-05T06:23:09.156Z",
    featured: false
  },
  {
    id: "prod-6",
    name: "Hand-loomed Herringbone Throw",
    description: "Woven on manual wooden looms using pure, unbleached local organic cotton. Lightweight yet exceptionally warm, boasting a classic herringbone pattern with hand-tied fringe details.",
    price: 75,
    category: "Handicrafts",
    imageUrl: "https://images.unsplash.com/photo-1580301762395-21ce84d00bc6?auto=format&fit=crop&q=80&w=600",
    stock: 8,
    location: "Beacon Hill",
    sellerId: "seller-5",
    sellerName: "Heritage Loom Studio",
    rating: 4.9,
    reviewsCount: 1,
    createdAt: "2026-07-05T06:23:09.156Z",
    featured: true
  },
  {
    id: "prod-7",
    name: "Pure Traditional Vermont Maple Syrup",
    description: "Wood-fired Grade A amber maple syrup, tapped from 100-year-old sugar maple trees in the pristine Vermont hills. Boasts a rich, caramelized, and comforting traditional flavor profile.",
    price: 19.99,
    category: "Artisanal Food",
    imageUrl: "https://images.unsplash.com/photo-1584269600464-37b1b58a9fe7?auto=format&fit=crop&q=80&w=600",
    stock: 30,
    location: "Hudson Harbor",
    sellerId: "seller-6",
    sellerName: "Hudson Valley Maple Co.",
    rating: 4.8,
    reviewsCount: 1,
    createdAt: "2026-07-05T06:23:09.156Z",
    featured: false
  },
  {
    id: "prod-8",
    name: "Hand-carved Walnut Coasters (Set of 4)",
    description: "Sustainably harvested black walnut wood, carved by hand into dynamic geometric shapes. Water-resistant protective organic oil coating ensures durability while preserving natural wood grain.",
    price: 24.5,
    category: "Handicrafts",
    imageUrl: "https://images.unsplash.com/photo-1606744824163-985d376605aa?auto=format&fit=crop&q=80&w=600",
    stock: 15,
    location: "Greenwich Valley",
    sellerId: "seller-2",
    sellerName: "Greenwich Eco-Weavers",
    rating: 4.5,
    reviewsCount: 2,
    createdAt: "2026-07-05T06:23:09.157Z",
    featured: false
  },
  {
    id: "prod-9",
    name: "Shibori Hand-Dyed Indigo Silk Scarf",
    description: "Stunning 100% mulberry silk scarf colored using ancient Japanese Shibori tie-dye techniques with pure, organic indigo plant extract. Extremely soft, lightweight, and vibrant.",
    price: 58,
    category: "Regional Specialties",
    imageUrl: "https://images.unsplash.com/photo-1544030121-7661a3b529a1?auto=format&fit=crop&q=80&w=600",
    stock: 6,
    location: "Kyoto Gardens",
    sellerId: "seller-7",
    sellerName: "Kyoto Indigo Crafts",
    rating: 5,
    reviewsCount: 2,
    createdAt: "2026-07-05T06:23:09.157Z",
    featured: true
  },
  {
    id: "prod-10",
    name: "Artisan Stone-Ground Garam Masala",
    description: "Traditional spice blend roasted in micro-batches and hand-ground on lava stone slabs to extract deep essential oils. Delivers unmatched warmth, pungency, and complexity to any meal.",
    price: 12.5,
    category: "Artisanal Food",
    imageUrl: "https://images.unsplash.com/photo-1596040033229-a9821ebd058d?auto=format&fit=crop&q=80&w=600",
    stock: 50,
    location: "Himalayan Ridge",
    sellerId: "seller-1",
    sellerName: "Anand's Ridge Harvests",
    rating: 4.9,
    reviewsCount: 1,
    createdAt: "2026-07-05T06:23:09.157Z",
    featured: false
  }
];

const initialReviews: Review[] = [
  { id: "rev-1", productId: "prod-1", authorName: "Siddharth M.", rating: 5, comment: "Absolutely delicious wild honey. It has a distinctive floral taste that is completely different from grocery store honey.", createdAt: "2026-07-05T06:23:09.156Z" },
  { id: "rev-2", productId: "prod-1", authorName: "Jessica K.", rating: 5, comment: "Incredible quality! The fact that it is hand-harvested makes it feel so special. Will order again.", createdAt: "2026-07-05T06:23:09.156Z" },
  { id: "rev-3", productId: "prod-1", authorName: "Nisha P.", rating: 4, comment: "Very rich flavor, high viscosity. Beautiful packaging and fast delivery.", createdAt: "2026-07-05T06:23:09.156Z" },
  { id: "rev-4", productId: "prod-2", authorName: "Emily W.", rating: 5, comment: "Such beautiful craftsmanship. The patterns are striking and the bamboo is very sturdy. Proud to have it as my dining table centerpiece.", createdAt: "2026-07-05T06:23:09.156Z" },
  { id: "rev-5", productId: "prod-2", authorName: "David L.", rating: 4, comment: "Woven exceptionally well. Holds a decent weight and looks stunningly natural.", createdAt: "2026-07-05T06:23:09.156Z" },
  { id: "rev-6", productId: "prod-3", authorName: "Aarav J.", rating: 5, comment: "I use these every single morning. The clay feels amazing in the hand. True craftsmanship.", createdAt: "2026-07-05T06:23:09.156Z" }
];

// Helper to seed localStorage
function seedDatabase() {
  if (!localStorage.getItem('locally_products')) {
    localStorage.setItem('locally_products', JSON.stringify(initialProducts));
  }
  if (!localStorage.getItem('locally_users')) {
    localStorage.setItem('locally_users', JSON.stringify(initialUsers));
  }
  if (!localStorage.getItem('locally_reviews')) {
    localStorage.setItem('locally_reviews', JSON.stringify(initialReviews));
  }
  if (!localStorage.getItem('locally_orders')) {
    localStorage.setItem('locally_orders', JSON.stringify([]));
  }
}

// Memory database storage accessors
const getLocalProducts = (): Product[] => JSON.parse(localStorage.getItem('locally_products') || '[]');
const saveLocalProducts = (data: Product[]) => localStorage.setItem('locally_products', JSON.stringify(data));

const getLocalUsers = (): User[] => JSON.parse(localStorage.getItem('locally_users') || '[]');
const saveLocalUsers = (data: User[]) => localStorage.setItem('locally_users', JSON.stringify(data));

const getLocalReviews = (): Review[] => JSON.parse(localStorage.getItem('locally_reviews') || '[]');
const saveLocalReviews = (data: Review[]) => localStorage.setItem('locally_reviews', JSON.stringify(data));

const getLocalOrders = (): Order[] => JSON.parse(localStorage.getItem('locally_orders') || '[]');
const saveLocalOrders = (data: Order[]) => localStorage.setItem('locally_orders', JSON.stringify(data));

const getCurrentSessionUser = (): User | null => {
  const data = localStorage.getItem('locally_current_user');
  return data ? JSON.parse(data) : null;
};
const saveCurrentSessionUser = (user: User | null) => {
  if (user) {
    localStorage.setItem('locally_current_user', JSON.stringify(user));
  } else {
    localStorage.removeItem('locally_current_user');
  }
};

// Interceptor Router
export async function initStaticApi() {
  // Always seed first
  seedDatabase();

  const isGitHubPages = window.location.hostname.endsWith('github.io');
  
  // Also check if we are in static mode (either explicitly requested or if backend ping fails)
  let useStaticFallback = isGitHubPages || (import.meta as any).env?.VITE_STATIC_MODE === 'true';

  if (!useStaticFallback) {
    try {
      const ping = await window.originalFetch('/api/auth/me', { method: 'GET' });
      if (!ping.ok && ping.status === 404) {
        useStaticFallback = true;
      }
    } catch {
      useStaticFallback = true;
    }
  }

  if (!useStaticFallback) {
    console.log("Locally: Running in Full-Stack Backend API Mode");
    return;
  }

  console.log("Locally: Running in Serverless Client-Only Offline Mode (GitHub Pages Friendly)");

  // Override window.fetch
  window.fetch = async (input: RequestInfo | URL, init?: RequestInit): Promise<Response> => {
    const urlStr = typeof input === 'string' ? input : (input as any).url || '';
    
    // Parse the path
    const url = new URL(urlStr, window.location.origin);
    const pathname = url.pathname;
    const method = init?.method || 'GET';
    const bodyData = init?.body ? JSON.parse(init.body as string) : null;

    // Route: GET /api/auth/me
    if (pathname === '/api/auth/me' && method === 'GET') {
      const user = getCurrentSessionUser() || initialUsers[0]; // Auto-login first buyer as default
      if (!getCurrentSessionUser()) {
        saveCurrentSessionUser(user);
      }
      return createResponse(200, { user });
    }

    // Route: POST /api/auth/login
    if (pathname === '/api/auth/login' && method === 'POST') {
      const { email, role } = bodyData;
      const users = getLocalUsers();
      let user = users.find(u => u.email.toLowerCase() === email.toLowerCase());
      
      if (!user) {
        // Create dynamic user
        const newId = `user-${Date.now()}`;
        const namePart = email.split('@')[0];
        const formattedName = namePart.charAt(0).toUpperCase() + namePart.slice(1);
        user = {
          id: newId,
          email,
          name: formattedName,
          role: role || 'buyer',
          location: role === 'seller' ? 'Himalayan Ridge' : 'Sonoma Heights',
          shopName: role === 'seller' ? `${formattedName}'s Handcrafts` : undefined
        };
        users.push(user);
        saveLocalUsers(users);
      }
      
      saveCurrentSessionUser(user);
      return createResponse(200, { user });
    }

    // Route: POST /api/auth/logout
    if (pathname === '/api/auth/logout' && method === 'POST') {
      saveCurrentSessionUser(null);
      return createResponse(200, { success: true });
    }

    // Route: GET /api/products
    if (pathname === '/api/products' && method === 'GET') {
      const searchParams = url.searchParams;
      const search = (searchParams.get('search') || '').trim().toLowerCase();
      const categories = searchParams.get('categories') ? searchParams.get('categories')!.split(',') : [];
      const locations = searchParams.get('locations') ? searchParams.get('locations')!.split(',') : [];
      const minPrice = searchParams.get('minPrice') ? parseFloat(searchParams.get('minPrice')!) : 0;
      const maxPrice = searchParams.get('maxPrice') ? parseFloat(searchParams.get('maxPrice')!) : Infinity;
      const sortBy = searchParams.get('sortBy') || 'featured';
      const sellerId = searchParams.get('sellerId');

      let list = getLocalProducts();

      // Scoped seller filter
      if (sellerId) {
        list = list.filter(p => p.sellerId === sellerId);
      }

      // Keyword search
      if (search) {
        list = list.filter(p => 
          p.name.toLowerCase().includes(search) ||
          p.description.toLowerCase().includes(search) ||
          p.category.toLowerCase().includes(search) ||
          p.location.toLowerCase().includes(search)
        );
      }

      // Count stats on the matching subset before explicit categories/locations filters
      const availableCategories: Record<string, number> = {};
      const availableLocations: Record<string, number> = {};
      list.forEach(p => {
        if (p.price >= minPrice && p.price <= maxPrice) {
          availableCategories[p.category] = (availableCategories[p.category] || 0) + 1;
          availableLocations[p.location] = (availableLocations[p.location] || 0) + 1;
        }
      });

      // Apply checkboxes
      if (categories.length > 0 && categories[0] !== '') {
        list = list.filter(p => categories.includes(p.category));
      }
      if (locations.length > 0 && locations[0] !== '') {
        list = list.filter(p => locations.includes(p.location));
      }

      // Apply price ranges
      list = list.filter(p => p.price >= minPrice && p.price <= maxPrice);

      // Apply Sorting
      if (sortBy === 'priceAsc') {
        list.sort((a, b) => a.price - b.price);
      } else if (sortBy === 'priceDesc') {
        list.sort((a, b) => b.price - a.price);
      } else if (sortBy === 'rating') {
        list.sort((a, b) => b.rating - a.rating);
      } else if (sortBy === 'newest') {
        list.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
      } else {
        list.sort((a, b) => (a.featured ? -1 : 1) - (b.featured ? -1 : 1));
      }

      const allProds = getLocalProducts();
      const absoluteMaxPrice = allProds.length > 0 ? Math.ceil(Math.max(...allProds.map(p => p.price))) : 100;

      return createResponse(200, {
        products: list,
        categoryStats: Object.keys(availableCategories).map(name => ({ name, count: availableCategories[name] })),
        locationStats: Object.keys(availableLocations).map(name => ({ name, count: availableLocations[name] })),
        absoluteMaxPrice
      });
    }

    // Route: GET /api/products/:id
    const productDetailMatch = pathname.match(/^\/api\/products\/([^\/]+)$/);
    if (productDetailMatch && method === 'GET') {
      const pId = productDetailMatch[1];
      const products = getLocalProducts();
      const product = products.find(p => p.id === pId);
      
      if (!product) {
        return createResponse(404, { error: "Product not found" });
      }

      const reviews = getLocalReviews().filter(r => r.productId === pId);
      return createResponse(200, { product, reviews });
    }

    // Route: POST /api/products/:id/reviews
    const addReviewMatch = pathname.match(/^\/api\/products\/([^\/]+)\/reviews$/);
    if (addReviewMatch && method === 'POST') {
      const pId = addReviewMatch[1];
      const { authorName, rating, comment } = bodyData;
      
      const newReview: Review = {
        id: `rev-${Date.now()}`,
        productId: pId,
        authorName,
        rating,
        comment,
        createdAt: new Date().toISOString()
      };

      const reviews = getLocalReviews();
      reviews.push(newReview);
      saveLocalReviews(reviews);

      const products = getLocalProducts();
      const pIdx = products.findIndex(p => p.id === pId);
      if (pIdx !== -1) {
        const prodReviews = reviews.filter(r => r.productId === pId);
        const totalRating = prodReviews.reduce((sum, r) => sum + r.rating, 0);
        products[pIdx].rating = Number((totalRating / prodReviews.length).toFixed(1));
        products[pIdx].reviewsCount = prodReviews.length;
        saveLocalProducts(products);
      }

      return createResponse(200, { review: newReview, product: products.find(p => p.id === pId) });
    }

    // Route: POST /api/products
    if (pathname === '/api/products' && method === 'POST') {
      const { name, price, category, stock, location, description, imageUrl } = bodyData;
      const currentUser = getCurrentSessionUser() || initialUsers[1]; // fallback to seller-1
      
      const newProduct: Product = {
        id: `prod-${Date.now()}`,
        name,
        price,
        category,
        stock,
        location,
        description,
        imageUrl,
        sellerId: currentUser.id,
        sellerName: currentUser.shopName || currentUser.name,
        rating: 5.0,
        reviewsCount: 0,
        createdAt: new Date().toISOString(),
        featured: false
      };

      const products = getLocalProducts();
      products.push(newProduct);
      saveLocalProducts(products);

      return createResponse(201, { product: newProduct });
    }

    // Route: PATCH /api/products/:id/stock
    const patchStockMatch = pathname.match(/^\/api\/products\/([^\/]+)\/stock$/);
    if (patchStockMatch && method === 'PATCH') {
      const pId = patchStockMatch[1];
      const { stock } = bodyData;

      const products = getLocalProducts();
      const pIdx = products.findIndex(p => p.id === pId);
      if (pIdx === -1) {
        return createResponse(404, { error: "Product not found" });
      }

      products[pIdx].stock = stock;
      saveLocalProducts(products);
      return createResponse(200, { product: products[pIdx] });
    }

    // Route: DELETE /api/products/:id
    const deleteProductMatch = pathname.match(/^\/api\/products\/([^\/]+)$/);
    if (deleteProductMatch && method === 'DELETE') {
      const pId = deleteProductMatch[1];
      let products = getLocalProducts();
      const exists = products.some(p => p.id === pId);
      
      if (!exists) {
        return createResponse(404, { error: "Product not found" });
      }

      products = products.filter(p => p.id !== pId);
      saveLocalProducts(products);
      return createResponse(200, { success: true });
    }

    // Route: GET /api/orders
    if (pathname === '/api/orders' && method === 'GET') {
      const orders = getLocalOrders();
      return createResponse(200, { orders });
    }

    // Route: POST /api/orders
    if (pathname === '/api/orders' && method === 'POST') {
      const { shippingAddress, items } = bodyData;
      const user = getCurrentSessionUser() || initialUsers[0];

      const products = getLocalProducts();
      const orderItems: any[] = [];
      let totalAmount = 0;

      // Validate and reduce stock
      for (const item of items) {
        const prod = products.find(p => p.id === item.productId);
        if (!prod) {
          return createResponse(400, { error: `Product with ID ${item.productId} not found.` });
        }
        if (prod.stock < item.quantity) {
          return createResponse(400, { error: `Insufficient stock for ${prod.name}. Only ${prod.stock} left.` });
        }

        prod.stock -= item.quantity;
        totalAmount += prod.price * item.quantity;
        orderItems.push({
          productId: prod.id,
          productName: prod.name,
          price: prod.price,
          quantity: item.quantity,
          imageUrl: prod.imageUrl
        });
      }

      const newOrder: Order = {
        id: `ord-${Date.now()}`,
        userId: user.id,
        buyerName: user.name,
        buyerEmail: user.email,
        shippingAddress,
        items: orderItems,
        totalAmount: Number((totalAmount + (totalAmount > 50 ? 0 : 5.99)).toFixed(2)),
        status: 'pending',
        createdAt: new Date().toISOString(),
        location: user.location
      };

      const orders = getLocalOrders();
      orders.push(newOrder);
      saveLocalOrders(orders);
      saveLocalProducts(products); // save deducted stocks

      return createResponse(201, { order: newOrder });
    }

    // Default: Forward to original fetch (fall through)
    return window.originalFetch(input, init);
  };
}

// Global declaration augmentation helper
declare global {
  interface Window {
    originalFetch: typeof fetch;
  }
}

// Cache original fetch
if (!window.originalFetch) {
  window.originalFetch = window.fetch;
}

// Helper to create Response object
function createResponse(status: number, data: any): Response {
  const blob = new Blob([JSON.stringify(data)], { type: 'application/json' });
  return new Response(blob, {
    status,
    statusText: status === 200 || status === 201 ? 'OK' : 'Error',
    headers: { 'Content-Type': 'application/json' }
  });
}
