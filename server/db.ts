import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { Product, Review, Order, User } from '../src/types.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const DATA_DIR = path.join(__dirname, '../data');

const PRODUCTS_FILE = path.join(DATA_DIR, 'products.json');
const REVIEWS_FILE = path.join(DATA_DIR, 'reviews.json');
const ORDERS_FILE = path.join(DATA_DIR, 'orders.json');
const USERS_FILE = path.join(DATA_DIR, 'users.json');

// Ensure data directory exists
if (!fs.existsSync(DATA_DIR)) {
  fs.mkdirSync(DATA_DIR, { recursive: true });
}

// Initial seed data
const initialProducts: Product[] = [
  {
    id: "prod-1",
    name: "Himalayan Raw Wild Honey",
    description: "Pure, unprocessed honey harvested by traditional honey hunters in the high-altitude cliffs of the Himalayas. Features a rich, complex floral profile and powerful antioxidant properties.",
    price: 24.99,
    category: "Artisanal Food",
    imageUrl: "https://images.unsplash.com/photo-1587049352846-4a222e784d38?auto=format&fit=crop&q=80&w=600",
    stock: 35,
    location: "Himalayan Ridge",
    sellerId: "seller-1",
    sellerName: "Anand's Ridge Harvests",
    rating: 4.9,
    reviewsCount: 3,
    createdAt: new Date().toISOString(),
    featured: true
  },
  {
    id: "prod-2",
    name: "Handwoven Bamboo Basket",
    description: "Meticulously woven over three days using sustainably sourced organic bamboo. A beautiful, durable centerpiece that combines traditional tribal patterns with modern functional design.",
    price: 39.50,
    category: "Handicrafts",
    imageUrl: "https://images.unsplash.com/photo-1590736969955-71cb54857544?auto=format&fit=crop&q=80&w=600",
    stock: 12,
    location: "Greenwich Valley",
    sellerId: "seller-2",
    sellerName: "Greenwich Eco-Weavers",
    rating: 4.7,
    reviewsCount: 2,
    createdAt: new Date().toISOString(),
    featured: true
  },
  {
    id: "prod-3",
    name: "Terracotta Clay Coffee Mug Set",
    description: "Set of two hand-thrown terracotta mugs made from natural rich clay. Double-fired for strength, leaving a highly tactile, earthy texture on the outer surface and a food-safe glazed interior.",
    price: 28.00,
    category: "Handicrafts",
    imageUrl: "https://images.unsplash.com/photo-1612196808214-b8e1d6145a8c?auto=format&fit=crop&q=80&w=600",
    stock: 18,
    location: "Beacon Hill",
    sellerId: "seller-3",
    sellerName: "Beacon Potteries",
    rating: 4.6,
    reviewsCount: 2,
    createdAt: new Date().toISOString(),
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
    createdAt: new Date().toISOString(),
    featured: true
  },
  {
    id: "prod-5",
    name: "Handcrafted Organic Saffron Tea",
    description: "An elegant blend of loose-leaf organic black tea leaves layered with grade-A Kashmiri saffron threads and sweet cardamom. Rich in flavor, soothing aroma, and highly comforting.",
    price: 32.00,
    category: "Regional Specialties",
    imageUrl: "https://images.unsplash.com/photo-1536256263959-770b48d82b0a?auto=format&fit=crop&q=80&w=600",
    stock: 25,
    location: "Himalayan Ridge",
    sellerId: "seller-1",
    sellerName: "Anand's Ridge Harvests",
    rating: 5.0,
    reviewsCount: 1,
    createdAt: new Date().toISOString(),
    featured: false
  },
  {
    id: "prod-6",
    name: "Hand-loomed Herringbone Throw",
    description: "Woven on manual wooden looms using pure, unbleached local organic cotton. Lightweight yet exceptionally warm, boasting a classic herringbone pattern with hand-tied fringe details.",
    price: 75.00,
    category: "Handicrafts",
    imageUrl: "https://images.unsplash.com/photo-1580301762395-21ce84d00bc6?auto=format&fit=crop&q=80&w=600",
    stock: 8,
    location: "Beacon Hill",
    sellerId: "seller-5",
    sellerName: "Heritage Loom Studio",
    rating: 4.9,
    reviewsCount: 1,
    createdAt: new Date().toISOString(),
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
    createdAt: new Date().toISOString(),
    featured: false
  },
  {
    id: "prod-8",
    name: "Hand-carved Walnut Coasters (Set of 4)",
    description: "Sustainably harvested black walnut wood, carved by hand into dynamic geometric shapes. Water-resistant protective organic oil coating ensures durability while preserving natural wood grain.",
    price: 24.50,
    category: "Handicrafts",
    imageUrl: "https://images.unsplash.com/photo-1606744824163-985d376605aa?auto=format&fit=crop&q=80&w=600",
    stock: 15,
    location: "Greenwich Valley",
    sellerId: "seller-2",
    sellerName: "Greenwich Eco-Weavers",
    rating: 4.5,
    reviewsCount: 2,
    createdAt: new Date().toISOString(),
    featured: false
  },
  {
    id: "prod-9",
    name: "Shibori Hand-Dyed Indigo Silk Scarf",
    description: "Stunning 100% mulberry silk scarf colored using ancient Japanese Shibori tie-dye techniques with pure, organic indigo plant extract. Extremely soft, lightweight, and vibrant.",
    price: 58.00,
    category: "Regional Specialties",
    imageUrl: "https://images.unsplash.com/photo-1544030121-7661a3b529a1?auto=format&fit=crop&q=80&w=600",
    stock: 6,
    location: "Kyoto Gardens",
    sellerId: "seller-7",
    sellerName: "Kyoto Indigo Crafts",
    rating: 5.0,
    reviewsCount: 2,
    createdAt: new Date().toISOString(),
    featured: true
  },
  {
    id: "prod-10",
    name: "Artisan Stone-Ground Garam Masala",
    description: "Traditional spice blend roasted in micro-batches and hand-ground on lava stone slabs to extract deep essential oils. Delivers unmatched warmth, pungency, and complexity to any meal.",
    price: 12.50,
    category: "Artisanal Food",
    imageUrl: "https://images.unsplash.com/photo-1596040033229-a9821ebd058d?auto=format&fit=crop&q=80&w=600",
    stock: 50,
    location: "Himalayan Ridge",
    sellerId: "seller-1",
    sellerName: "Anand's Ridge Harvests",
    rating: 4.9,
    reviewsCount: 1,
    createdAt: new Date().toISOString(),
    featured: false
  }
];

const initialReviews: Review[] = [
  {
    id: "rev-1",
    productId: "prod-1",
    authorName: "Sarah Jenkins",
    rating: 5,
    comment: "This honey is unlike anything I've bought at supermarket stores. It has a beautiful herbal undertone and is incredibly thick. Highly recommend!",
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 24 * 5).toISOString()
  },
  {
    id: "rev-2",
    productId: "prod-1",
    authorName: "Liam Carter",
    rating: 5,
    comment: "Simply brilliant. Beautifully packed, taste is rich and authentic. It crystallized slightly near the top which proves it is 100% natural and raw.",
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 24 * 2).toISOString()
  },
  {
    id: "rev-3",
    productId: "prod-1",
    authorName: "Kelsie Vance",
    rating: 4.8,
    comment: "Very high quality raw honey. Sweet and slightly floral.",
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 24 * 15).toISOString()
  },
  {
    id: "rev-4",
    productId: "prod-2",
    authorName: "Michael Chang",
    rating: 5,
    comment: "Absolutely gorgeous basket. It's incredibly sturdy and works perfectly as a blanket basket in my living room. Truly stellar craftsmanship.",
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 24 * 10).toISOString()
  },
  {
    id: "rev-5",
    productId: "prod-2",
    authorName: "David Miller",
    rating: 4,
    comment: "Beautiful handiwork. There was a tiny loose strand of bamboo at the bottom but easily tucked back. Smells lovely and woody.",
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 24 * 4).toISOString()
  },
  {
    id: "rev-6",
    productId: "prod-3",
    authorName: "Sophia Martinez",
    rating: 5,
    comment: "These mugs have an amazing weight and texture. Keep my morning coffee warm for so much longer than my industrial ceramics.",
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 24 * 1).toISOString()
  },
  {
    id: "rev-7",
    productId: "prod-3",
    authorName: "Clara Benson",
    rating: 4,
    comment: "Lovely rustic feel. One of them had a slightly uneven rim due to throwing, but that's the charm of handmade pieces!",
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 24 * 20).toISOString()
  },
  {
    id: "rev-8",
    productId: "prod-4",
    authorName: "Emma Wood",
    rating: 5,
    comment: "The rosemary flavor is distinct but not overwhelming. Tastes heavenly with hot sourdough or over fresh tomatoes.",
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 24 * 7).toISOString()
  },
  {
    id: "rev-9",
    productId: "prod-4",
    authorName: "Frank Thompson",
    rating: 4.5,
    comment: "Very high-quality olive oil base. Sonoma olive farms make great stuff.",
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 24 * 14).toISOString()
  },
  {
    id: "rev-10",
    productId: "prod-5",
    authorName: "Aarav Sharma",
    rating: 5,
    comment: "The saffron threads are generous and the tea brews to a beautiful golden-amber. Magnificent taste.",
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 24 * 3).toISOString()
  },
  {
    id: "rev-11",
    productId: "prod-6",
    authorName: "Julian V.",
    rating: 5,
    comment: "Incredibly soft throw, beautiful cream and charcoal pattern. It looks so modern yet holds generations of loom legacy.",
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 24 * 1).toISOString()
  },
  {
    id: "rev-12",
    productId: "prod-7",
    authorName: "Danielle Frost",
    rating: 4.8,
    comment: "Rich flavor. Used it on homemade buttermilk pancakes and it is divine. You can tell it is wood-fired.",
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 24 * 8).toISOString()
  },
  {
    id: "rev-13",
    productId: "prod-8",
    authorName: "Neil Patrick",
    rating: 5,
    comment: "Simple, geometric, premium. They fit my Scandinavian interior perfectly.",
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 24 * 6).toISOString()
  },
  {
    id: "rev-14",
    productId: "prod-8",
    authorName: "Rebecca L.",
    rating: 4,
    comment: "Wood grain on my set varies a bit, but that's expected. Solid wood coasters.",
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 24 * 12).toISOString()
  },
  {
    id: "rev-15",
    productId: "prod-9",
    authorName: "Naomi Takahashi",
    rating: 5,
    comment: "Exquisite blue waves of shibori. This silk is premium grade, has an amazing hand-feel and beautiful drape.",
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 24 * 2).toISOString()
  },
  {
    id: "rev-16",
    productId: "prod-9",
    authorName: "Yuri H.",
    rating: 5,
    comment: "A true piece of art. Stunning color depth from natural indigo dye.",
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 24 * 5).toISOString()
  },
  {
    id: "rev-17",
    productId: "prod-10",
    authorName: "Sanjay Gupta",
    rating: 4.9,
    comment: "The roasting is perfect. It adds a smoky, warm depth to curries that store-bought powder cannot match.",
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 24 * 11).toISOString()
  }
];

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

const initialOrders: Order[] = [
  {
    id: "order-1",
    userId: "buyer-1",
    buyerName: "Aarav Jayalwal",
    buyerEmail: "aaravjayalwal@gmail.com",
    shippingAddress: "742 Evergreen Terrace, Sonoma Heights",
    items: [
      {
        productId: "prod-1",
        productName: "Himalayan Raw Wild Honey",
        price: 24.99,
        quantity: 1,
        imageUrl: "https://images.unsplash.com/photo-1587049352846-4a222e784d38?auto=format&fit=crop&q=80&w=600"
      },
      {
        productId: "prod-4",
        productName: "Cold-Pressed Rosemary Olive Oil",
        price: 18.95,
        quantity: 2,
        imageUrl: "https://images.unsplash.com/photo-1474979266404-7eaacbcd87c5?auto=format&fit=crop&q=80&w=600"
      }
    ],
    totalAmount: 62.89,
    status: "delivered",
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 24 * 3).toISOString(),
    location: "Sonoma Heights"
  }
];

// Helper to read JSON file or initialize it
function readData<T>(file: string, defaultValue: T): T {
  try {
    if (!fs.existsSync(file)) {
      fs.writeFileSync(file, JSON.stringify(defaultValue, null, 2));
      return defaultValue;
    }
    const content = fs.readFileSync(file, 'utf-8');
    return JSON.parse(content) as T;
  } catch (error) {
    console.error(`Error reading database file: ${file}`, error);
    return defaultValue;
  }
}

// Helper to write JSON file
function writeData<T>(file: string, data: T): void {
  try {
    fs.writeFileSync(file, JSON.stringify(data, null, 2));
  } catch (error) {
    console.error(`Error writing database file: ${file}`, error);
  }
}

export const dbStore = {
  getProducts: (): Product[] => {
    return readData<Product[]>(PRODUCTS_FILE, initialProducts);
  },
  
  saveProducts: (products: Product[]): void => {
    writeData(PRODUCTS_FILE, products);
  },

  getReviews: (): Review[] => {
    return readData<Review[]>(REVIEWS_FILE, initialReviews);
  },

  saveReviews: (reviews: Review[]): void => {
    writeData(REVIEWS_FILE, reviews);
  },

  getOrders: (): Order[] => {
    return readData<Order[]>(ORDERS_FILE, initialOrders);
  },

  saveOrders: (orders: Order[]): void => {
    writeData(ORDERS_FILE, orders);
  },

  getUsers: (): User[] => {
    return readData<User[]>(USERS_FILE, initialUsers);
  },

  saveUsers: (users: User[]): void => {
    writeData(USERS_FILE, users);
  },

  // Helper to add a review and update product rating and count
  addReview: (review: Review): void => {
    const reviews = dbStore.getReviews();
    reviews.push(review);
    dbStore.saveReviews(reviews);

    // Update Product statistics
    const products = dbStore.getProducts();
    const productIndex = products.findIndex(p => p.id === review.productId);
    if (productIndex !== -1) {
      const productReviews = reviews.filter(r => r.productId === review.productId);
      const totalRating = productReviews.reduce((sum, r) => sum + r.rating, 0);
      products[productIndex].rating = Number((totalRating / productReviews.length).toFixed(1));
      products[productIndex].reviewsCount = productReviews.length;
      dbStore.saveProducts(products);
    }
  },

  // Helper to add an order and reduce product stock
  addOrder: (order: Order): void => {
    const orders = dbStore.getOrders();
    orders.push(order);
    dbStore.saveOrders(orders);

    // Decrement stocks
    const products = dbStore.getProducts();
    order.items.forEach(item => {
      const productIndex = products.findIndex(p => p.id === item.productId);
      if (productIndex !== -1) {
        products[productIndex].stock = Math.max(0, products[productIndex].stock - item.quantity);
      }
    });
    dbStore.saveProducts(products);
  }
};
