import React from 'react';
import { Sparkles, MapPin, Search, Grid, HelpCircle, ShoppingCart, RefreshCw, X, Sliders, ChevronDown, Check } from 'lucide-react';
import Navbar from './components/Navbar';
import FilterSidebar from './components/FilterSidebar';
import ProductCard from './components/ProductCard';
import ProductDetailsModal from './components/ProductDetailsModal';
import CartDrawer from './components/CartDrawer';
import SellerPortal from './components/SellerPortal';
import ReportView from './components/ReportView';
import { Product, FilterOptions, CartItem, User, CategoryCount, LocationCount } from './types';

export default function App() {
  const [activeTab, setActiveTab] = React.useState<'shop' | 'seller' | 'report'>('shop');
  const [products, setProducts] = React.useState<Product[]>([]);
  const [categoryStats, setCategoryStats] = React.useState<CategoryCount[]>([]);
  const [locationStats, setLocationStats] = React.useState<LocationCount[]>([]);
  const [absoluteMaxPrice, setAbsoluteMaxPrice] = React.useState<number>(100);
  const [loading, setLoading] = React.useState(true);

  // Filters State
  const [search, setSearch] = React.useState('');
  const [filters, setFilters] = React.useState<FilterOptions>({
    search: '',
    categories: [],
    locations: [],
    minPrice: 0,
    maxPrice: Infinity,
    sortBy: 'featured'
  });

  // Cart state - persistent inside localStorage
  const [cart, setCart] = React.useState<CartItem[]>(() => {
    const saved = localStorage.getItem('locally_cart');
    return saved ? JSON.parse(saved) : [];
  });
  const [isCartOpen, setIsCartOpen] = React.useState(false);

  // Modal State
  const [quickViewProductId, setQuickViewProductId] = React.useState<string | null>(null);

  // User State
  const [currentUser, setCurrentUser] = React.useState<User | null>(null);

  // Notification Toast State
  const [toastMessage, setToastMessage] = React.useState<string | null>(null);

  // Fetch current user on mount
  React.useEffect(() => {
    const fetchUser = async () => {
      try {
        const res = await fetch('/api/auth/me');
        const data = await res.json();
        if (data.user) {
          setCurrentUser(data.user);
        }
      } catch (err) {
        console.error("Failed to authenticate demo user", err);
      }
    };
    fetchUser();
  }, []);

  // Synchronize search text into filter options with debounce/delay or immediate binding
  React.useEffect(() => {
    setFilters(prev => ({ ...prev, search }));
  }, [search]);

  // Sync cart with localStorage
  React.useEffect(() => {
    localStorage.setItem('locally_cart', JSON.stringify(cart));
  }, [cart]);

  // Fetch catalog products from the Express backend APIs
  const fetchCatalogProducts = async () => {
    setLoading(true);
    try {
      const queryParams = new URLSearchParams();
      if (filters.search) queryParams.append('search', filters.search);
      if (filters.categories.length > 0) queryParams.append('categories', filters.categories.join(','));
      if (filters.locations.length > 0) queryParams.append('locations', filters.locations.join(','));
      if (filters.minPrice > 0) queryParams.append('minPrice', filters.minPrice.toString());
      if (filters.maxPrice !== Infinity) queryParams.append('maxPrice', filters.maxPrice.toString());
      queryParams.append('sortBy', filters.sortBy);

      const res = await fetch(`/api/products?${queryParams.toString()}`);
      if (!res.ok) {
        throw new Error("API call error.");
      }
      const data = await res.json();
      setProducts(data.products || []);
      setCategoryStats(data.categoryStats || []);
      setLocationStats(data.locationStats || []);
      setAbsoluteMaxPrice(data.absoluteMaxPrice || 100);

      // Dynamically adjust price limit if first time setting Infinity
      if (filters.maxPrice === Infinity) {
        setFilters(prev => ({ ...prev, maxPrice: data.absoluteMaxPrice || 100 }));
      }
    } catch (err) {
      console.error("Unable to load product listings.", err);
    } finally {
      setLoading(false);
    }
  };

  React.useEffect(() => {
    fetchCatalogProducts();
  }, [filters.search, filters.categories, filters.locations, filters.maxPrice, filters.sortBy]);

  // Toast notifier helper
  const triggerToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3000);
  };

  // Cart operations
  const handleAddToCart = (e: React.MouseEvent | null, product: Product) => {
    if (e) e.stopPropagation(); // prevent card click triggers
    if (product.stock === 0) {
      triggerToast("Sorry, this item is out of stock!");
      return;
    }

    setCart(prev => {
      const existingIndex = prev.findIndex(item => item.product.id === product.id);
      if (existingIndex !== -1) {
        const updated = [...prev];
        const newQty = updated[existingIndex].quantity + 1;
        if (newQty > product.stock) {
          triggerToast(`Maximum stock limit reached (${product.stock} available).`);
          return prev;
        }
        updated[existingIndex].quantity = newQty;
        triggerToast(`Added another ${product.name} to your cart.`);
        return updated;
      } else {
        triggerToast(`Added ${product.name} to your cart.`);
        return [...prev, { product, quantity: 1 }];
      }
    });
  };

  const handleUpdateCartQuantity = (productId: string, quantity: number) => {
    if (quantity <= 0) {
      handleRemoveCartItem(productId);
      return;
    }

    setCart(prev => {
      const item = prev.find(i => i.product.id === productId);
      if (item && quantity > item.product.stock) {
        triggerToast(`Only ${item.product.stock} units are currently in stock.`);
        return prev;
      }
      return prev.map(i => i.product.id === productId ? { ...i, quantity } : i);
    });
  };

  const handleRemoveCartItem = (productId: string) => {
    setCart(prev => prev.filter(i => i.product.id !== productId));
    triggerToast("Item removed from shopping bag.");
  };

  const handleClearCart = () => {
    setCart([]);
  };

  // Demo logging
  const handleLoginDemo = async (email: string, role: 'buyer' | 'seller') => {
    try {
      const res = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, role })
      });
      const data = await res.json();
      if (data.user) {
        setCurrentUser(data.user);
        triggerToast(`Signed in successfully as ${data.user.name} (${data.user.role})`);
        if (data.user.role === 'seller') {
          setActiveTab('seller');
        } else {
          setActiveTab('shop');
        }
      }
    } catch (err) {
      console.error(err);
      triggerToast("Authentication failed.");
    }
  };

  const handleLogout = async () => {
    try {
      await fetch('/api/auth/logout', { method: 'POST' });
      setCurrentUser(null);
      setActiveTab('shop');
      triggerToast("Logged out successfully.");
    } catch (err) {
      console.error(err);
    }
  };

  const handleSwitchRole = async () => {
    if (!currentUser) return;
    const targetRole = currentUser.role === 'buyer' ? 'seller' : 'buyer';
    const targetEmail = targetRole === 'seller' ? 'anand@ridgeharvests.com' : 'aaravjayalwal@gmail.com';
    await handleLoginDemo(targetEmail, targetRole);
  };

  const handleClearFilters = () => {
    setSearch('');
    setFilters({
      search: '',
      categories: [],
      locations: [],
      minPrice: 0,
      maxPrice: absoluteMaxPrice,
      sortBy: 'featured'
    });
  };

  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <div className="min-h-screen bg-brand-cream/20 flex flex-col font-sans" id="app-root-container">
      
      {/* Dynamic Toast Alerts */}
      {toastMessage && (
        <div className="fixed bottom-5 right-5 z-50 bg-brand-charcoal text-white border border-brand-beige/30 text-xs font-semibold py-3.5 px-5 rounded-xl shadow-2xl flex items-center gap-2" id="app-toast-alert">
          <Sparkles className="w-4 h-4 text-brand-sand shrink-0" />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* Navbar section */}
      <Navbar
        currentUser={currentUser}
        onSwitchRole={handleSwitchRole}
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        cartCount={cartCount}
        onOpenCart={() => setIsCartOpen(true)}
        search={search}
        setSearch={setSearch}
        onLogout={handleLogout}
        onLoginDemo={handleLoginDemo}
      />

      {/* Main viewport panels */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8">
        
        {/* TAB 1: SHOP CATALOG VIEW */}
        {activeTab === 'shop' && (
          <div className="space-y-8" id="view-shop-catalog">
            
            {/* Hero Landing Section */}
            <div className="bg-gradient-to-br from-brand-forest via-brand-forest/90 to-brand-charcoal text-white rounded-3xl p-6 sm:p-10 shadow-md relative overflow-hidden flex flex-col md:flex-row items-center justify-between gap-6" id="home-hero-banner">
              <div className="space-y-3.5 max-w-lg relative z-10 text-center md:text-left">
                <span className="text-[10px] font-bold uppercase tracking-widest text-brand-sand bg-white/10 px-3 py-1 rounded-full border border-white/10">
                  Regional Craftsmanship & Farms
                </span>
                <h1 className="text-3xl sm:text-4xl font-serif font-bold tracking-tight leading-tight">
                  Discover Handcrafted Specialties From Local Artisans
                </h1>
                <p className="text-xs sm:text-sm text-brand-sand/85 leading-relaxed max-w-md font-medium">
                  We connect regional micro-creators directly with conscious buyers. Savor organic, cliff-harvested honey, fine linen textiles, and hand-molded pottery.
                </p>
              </div>

              {/* Fast feature stats */}
              <div className="grid grid-cols-3 gap-3 w-full md:w-auto relative z-10 font-sans" id="hero-quick-stats">
                <div className="bg-white/5 backdrop-blur-xs border border-white/10 p-3 rounded-xl text-center">
                  <span className="text-[10px] text-brand-sand/70 block font-bold uppercase tracking-wide">Districts</span>
                  <strong className="text-lg font-serif font-bold text-white">6+</strong>
                </div>
                <div className="bg-white/5 backdrop-blur-xs border border-white/10 p-3 rounded-xl text-center">
                  <span className="text-[10px] text-brand-sand/70 block font-bold uppercase tracking-wide">Sellers</span>
                  <strong className="text-lg font-serif font-bold text-white">100% Real</strong>
                </div>
                <div className="bg-white/5 backdrop-blur-xs border border-white/10 p-3 rounded-xl text-center">
                  <span className="text-[10px] text-brand-sand/70 block font-bold uppercase tracking-wide">Eco Goods</span>
                  <strong className="text-lg font-serif font-bold text-white">Ethical</strong>
                </div>
              </div>
            </div>

            {/* Catalog Grid (Filters sidebar + Listings cards) */}
            <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
              
              {/* Sidebar Filters */}
              <div className="lg:col-span-1">
                <FilterSidebar
                  filters={filters}
                  setFilters={setFilters}
                  categoryStats={categoryStats}
                  locationStats={locationStats}
                  absoluteMaxPrice={absoluteMaxPrice}
                  onClearFilters={handleClearFilters}
                />
              </div>

              {/* Main Listings body */}
              <div className="lg:col-span-3 space-y-6">
                
                {/* Catalog headers / selectors */}
                <div className="bg-white p-4 rounded-xl border border-brand-beige flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 shadow-xs">
                  <div className="text-xs text-brand-muted font-semibold">
                    {loading ? (
                      <span className="font-mono flex items-center gap-1 text-brand-forest">
                        <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                        Fetching local catalog inventories...
                      </span>
                    ) : (
                      <span>Showing <strong className="text-brand-dark-grey font-bold">{products.length}</strong> exceptional products match</span>
                    )}
                  </div>

                  {/* Sorting Selector */}
                  <div className="flex items-center gap-2">
                    <span className="text-xs text-brand-muted font-bold">Sort:</span>
                    <select
                      className="text-xs p-1.5 bg-brand-cream/30 border border-brand-beige rounded-lg text-brand-dark-grey font-bold focus:outline-none focus:ring-1 focus:ring-brand-forest focus:border-brand-forest cursor-pointer"
                      value={filters.sortBy}
                      onChange={(e) => setFilters(prev => ({ ...prev, sortBy: e.target.value as any }))}
                      id="sorting-select-dropdown"
                    >
                      <option value="featured">Featured Artisans</option>
                      <option value="priceAsc">Price: Low to High</option>
                      <option value="priceDesc">Price: High to Low</option>
                      <option value="rating">Highest Rated</option>
                      <option value="newest">Newest Arrivals</option>
                    </select>
                  </div>
                </div>

                {/* Listings Catalog Grid */}
                {loading ? (
                  <div className="py-24 text-center space-y-2 text-brand-muted font-mono text-xs">
                    <div className="w-8 h-8 rounded-full border-2 border-brand-sand border-t-brand-forest animate-spin mx-auto"></div>
                    <span>Hydrating artisan shelves...</span>
                  </div>
                ) : products.length === 0 ? (
                  <div className="bg-white rounded-2xl border border-brand-beige p-12 text-center max-w-lg mx-auto space-y-3" id="no-products-match-panel">
                    <div className="w-12 h-12 rounded-full bg-brand-sand border border-brand-beige/50 text-brand-muted flex items-center justify-center mx-auto">
                      <Search className="w-5 h-5 text-brand-forest" />
                    </div>
                    <h3 className="font-serif font-bold text-brand-dark-grey text-base">No matched local goods found</h3>
                    <p className="text-xs text-brand-medium max-w-sm mx-auto leading-relaxed">
                      Try resetting active category checkboxes, extending the price boundaries, or checking spelling of your search inputs.
                    </p>
                    <button
                      onClick={handleClearFilters}
                      className="bg-brand-forest hover:bg-brand-forest-dark text-white font-bold text-xs px-5 py-2.5 rounded-lg transition cursor-pointer"
                      id="btn-no-match-reset"
                    >
                      Reset Active Filters
                    </button>
                  </div>
                ) : (
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6" id="catalog-products-grid">
                    {products.map(p => (
                      <div key={p.id}>
                        <ProductCard
                          product={p}
                          onAddToCart={handleAddToCart}
                          onQuickView={(prod) => setQuickViewProductId(prod.id)}
                        />
                      </div>
                    ))}
                  </div>
                )}

              </div>
            </div>

          </div>
        )}

        {/* TAB 2: SELLER PORTAL AND MANAGEMENT */}
        {activeTab === 'seller' && (
          <div id="view-seller-portal">
            <SellerPortal
              currentUser={currentUser}
              onLoginDemo={handleLoginDemo}
              onProductCreated={fetchCatalogProducts}
            />
          </div>
        )}

        {/* TAB 3: TECHNICAL SPEC REPORT */}
        {activeTab === 'report' && (
          <div id="view-spec-report">
            <ReportView />
          </div>
        )}

      </main>

      {/* Cart Slider Overlay */}
      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        cartItems={cart}
        onUpdateQuantity={handleUpdateCartQuantity}
        onRemoveItem={handleRemoveCartItem}
        onClearCart={handleClearCart}
        onOrderCompleted={fetchCatalogProducts} // updates parent listing stocks
      />

      {/* Product Details Modal Overlay */}
      {quickViewProductId && (
        <ProductDetailsModal
          productId={quickViewProductId}
          onClose={() => setQuickViewProductId(null)}
          onAddToCart={(prod) => handleAddToCart(null, prod)}
        />
      )}

      {/* Humble Footer */}
      <footer className="bg-brand-charcoal text-brand-sand/70 py-10 border-t border-brand-beige/20 text-center font-mono text-[10px]" id="app-footer">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-2">
          <p className="font-bold tracking-widest">&copy; 2026 LOCALLY COOPERATIVE PLATFORM. ALL SELLER COMMERCE SECURED.</p>
          <p className="text-brand-muted">Built for ethical regional trade in high-performance Full-Stack Node Express & React.</p>
        </div>
      </footer>

    </div>
  );
}
