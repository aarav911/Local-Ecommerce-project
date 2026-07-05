/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  category: string;
  imageUrl: string;
  stock: number;
  location: string; // e.g., "Beacon Hill", "Sonoma Heights"
  sellerId: string;
  sellerName: string;
  rating: number;
  reviewsCount: number;
  createdAt: string;
  featured?: boolean;
}

export interface Review {
  id: string;
  productId: string;
  authorName: string;
  rating: number;
  comment: string;
  createdAt: string;
}

export interface User {
  id: string;
  email: string;
  name: string;
  role: 'buyer' | 'seller';
  location?: string;
  shopName?: string;
}

export interface CartItem {
  product: Product;
  quantity: number;
}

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

export interface FilterOptions {
  search: string;
  categories: string[];
  locations: string[];
  minPrice: number;
  maxPrice: number;
  sortBy: 'featured' | 'priceAsc' | 'priceDesc' | 'rating' | 'newest';
}

export interface LocationCount {
  name: string;
  count: number;
}

export interface CategoryCount {
  name: string;
  count: number;
}
