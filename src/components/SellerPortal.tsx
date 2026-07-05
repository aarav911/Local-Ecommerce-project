import React from 'react';
import { Store, Plus, TrendingUp, Package, DollarSign, Calendar, Trash2, ListFilter, Image, RefreshCw, AlertTriangle, UserCheck } from 'lucide-react';
import { Product, Order, User } from '../types';

interface SellerPortalProps {
  currentUser: User | null;
  onLoginDemo: (email: string, role: 'buyer' | 'seller') => void;
  onProductCreated: () => void; // Trigger lists reload
}

const presetImages = [
  { name: "Bamboo Craft", url: "https://images.unsplash.com/photo-1590736969955-71cb54857544?auto=format&fit=crop&q=80&w=600" },
  { name: "Organic Honey", url: "https://images.unsplash.com/photo-1587049352846-4a222e784d38?auto=format&fit=crop&q=80&w=600" },
  { name: "Clay Ceramics", url: "https://images.unsplash.com/photo-1612196808214-b8e1d6145a8c?auto=format&fit=crop&q=80&w=600" },
  { name: "Olive Groves", url: "https://images.unsplash.com/photo-1474979266404-7eaacbcd87c5?auto=format&fit=crop&q=80&w=600" },
  { name: "Artisanal Looms", url: "https://images.unsplash.com/photo-1580301762395-21ce84d00bc6?auto=format&fit=crop&q=80&w=600" },
  { name: "Vibrant Spices", url: "https://images.unsplash.com/photo-1596040033229-a9821ebd058d?auto=format&fit=crop&q=80&w=600" }
];

export default function SellerPortal({
  currentUser,
  onLoginDemo,
  onProductCreated
}: SellerPortalProps) {
  const [products, setProducts] = React.useState<Product[]>([]);
  const [orders, setOrders] = React.useState<Order[]>([]);
  const [loading, setLoading] = React.useState(true);
  const [showAddForm, setShowAddForm] = React.useState(false);

  // Form states
  const [name, setName] = React.useState('');
  const [price, setPrice] = React.useState('');
  const [category, setCategory] = React.useState('Handicrafts');
  const [stock, setStock] = React.useState('');
  const [location, setLocation] = React.useState('Beacon Hill');
  const [description, setDescription] = React.useState('');
  const [imageUrl, setImageUrl] = React.useState(presetImages[0].url);
  const [isSubmitting, setIsSubmitting] = React.useState(false);
  const [successMsg, setSuccessMsg] = React.useState<string | null>(null);

  const fetchSellerData = async () => {
    if (!currentUser || currentUser.role !== 'seller') return;
    setLoading(true);
    try {
      // Get seller listings
      const prodRes = await fetch(`/api/products?sellerId=${currentUser.id}`);
      const prodData = await prodRes.json();
      setProducts(prodData.products || []);

      // Get seller orders
      const ordRes = await fetch(`/api/orders`);
      const ordData = await ordRes.json();
      setOrders(ordData.orders || []);
    } catch (err) {
      console.error("Error fetching seller dashboard data", err);
    } finally {
      setLoading(false);
    }
  };

  React.useEffect(() => {
    fetchSellerData();
  }, [currentUser]);

  const handleCreateProduct = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !price || !stock || !description || !imageUrl) return;

    setIsSubmitting(true);
    try {
      const res = await fetch('/api/products', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name,
          price: parseFloat(price),
          category,
          stock: parseInt(stock),
          location,
          description,
          imageUrl
        })
      });

      if (!res.ok) {
        throw new Error("Failed to create product listings.");
      }

      setName('');
      setPrice('');
      setStock('');
      setDescription('');
      setSuccessMsg("Product successfully published to the Locally catalog!");
      setShowAddForm(false);
      onProductCreated(); // Reload main app listings
      await fetchSellerData(); // Reload local dashboard listings

      setTimeout(() => setSuccessMsg(null), 4000);
    } catch (err) {
      console.error(err);
      alert("Error listing product. Verify all parameters.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleDeleteProduct = async (id: string) => {
    if (!confirm("Are you sure you want to retract this product listing?")) return;

    try {
      const res = await fetch(`/api/products/${id}`, {
        method: 'DELETE'
      });
      if (res.ok) {
        onProductCreated();
        fetchSellerData();
      }
    } catch (err) {
      console.error(err);
    }
  };

  const handleUpdateStock = async (id: string, newStock: number) => {
    if (newStock < 0) return;
    try {
      const res = await fetch(`/api/products/${id}/stock`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ stock: newStock })
      });
      if (res.ok) {
        onProductCreated();
        fetchSellerData();
      }
    } catch (err) {
      console.error(err);
    }
  };

  // Compute metrics
  const totalRevenue = orders.reduce((sum, ord) => sum + ord.totalAmount, 0);
  const activeListingsCount = products.length;
  const totalItemsSold = orders.reduce((sum, ord) => sum + ord.items.reduce((iSum, item) => iSum + item.quantity, 0), 0);
  const lowStockListings = products.filter(p => p.stock <= 5);

  if (!currentUser || currentUser.role !== 'seller') {
    return (
      <div className="max-w-md mx-auto my-12 p-8 bg-white border border-brand-beige shadow-xs rounded-2xl text-center font-sans space-y-6" id="seller-gate-screen">
        <Store className="w-12 h-12 mx-auto text-brand-forest" />
        <div className="space-y-2">
          <h3 className="text-xl font-serif font-bold text-brand-dark-grey">Registered Artisans Only</h3>
          <p className="text-xs text-brand-medium leading-relaxed">
            Please log in with a seller account demo to access full store metrics, create product listings, manage inventory records, and process customer shipments.
          </p>
        </div>
        <button
          onClick={() => onLoginDemo("anand@ridgeharvests.com", "seller")}
          className="w-full bg-brand-forest hover:bg-brand-forest-dark text-white font-bold text-xs py-3 rounded-lg transition-colors flex items-center justify-center gap-2 cursor-pointer shadow-xs"
          id="btn-seller-login-demo"
        >
          <UserCheck className="w-4 h-4" />
          <span>Login as Anand (Himalayan Seller)</span>
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto space-y-8 font-sans text-brand-charcoal" id="seller-dashboard-view">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 border-b border-brand-beige pb-5">
        <div>
          <h2 className="text-2xl font-serif font-bold text-brand-dark-grey tracking-tight flex items-center gap-2">
            <Store className="w-6 h-6 text-brand-forest" />
            <span>Artisan Merchant Dashboard</span>
          </h2>
          <p className="text-xs text-brand-muted mt-1 font-medium">
            Manage listings and track incoming orders for <strong className="text-brand-dark-grey">{currentUser.shopName}</strong>.
          </p>
        </div>

        <button
          onClick={() => setShowAddForm(!showAddForm)}
          className="bg-brand-forest hover:bg-brand-forest-dark text-white font-bold text-xs px-4 py-2.5 rounded-lg transition flex items-center gap-1.5 cursor-pointer shadow-xs"
          id="btn-toggle-add-product"
        >
          <Plus className="w-4 h-4" />
          <span>{showAddForm ? 'Cancel Listing' : 'List New Good'}</span>
        </button>
      </div>

      {successMsg && (
        <div className="text-xs text-brand-forest bg-brand-sand border border-brand-beige p-3.5 rounded-xl font-semibold shadow-xs">
          {successMsg}
        </div>
      )}

      {/* Analytics Grid */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4" id="seller-analytics-grid">
        <div className="bg-white p-4 rounded-xl border border-brand-beige shadow-xs space-y-1">
          <div className="flex justify-between text-brand-muted">
            <span className="text-[10px] font-bold uppercase tracking-wider">Total Sales</span>
            <DollarSign className="w-4 h-4 text-brand-forest" />
          </div>
          <p className="text-lg font-serif font-bold text-brand-dark-grey">${totalRevenue.toFixed(2)}</p>
        </div>

        <div className="bg-white p-4 rounded-xl border border-brand-beige shadow-xs space-y-1">
          <div className="flex justify-between text-brand-muted">
            <span className="text-[10px] font-bold uppercase tracking-wider">Active listings</span>
            <Package className="w-4 h-4 text-brand-forest" />
          </div>
          <p className="text-lg font-serif font-bold text-brand-dark-grey">{activeListingsCount}</p>
        </div>

        <div className="bg-white p-4 rounded-xl border border-brand-beige shadow-xs space-y-1">
          <div className="flex justify-between text-brand-muted">
            <span className="text-[10px] font-bold uppercase tracking-wider">Items sold</span>
            <TrendingUp className="w-4 h-4 text-brand-forest" />
          </div>
          <p className="text-lg font-serif font-bold text-brand-dark-grey">{totalItemsSold} pcs</p>
        </div>

        <div className="bg-white p-4 rounded-xl border border-brand-beige shadow-xs space-y-1">
          <div className="flex justify-between text-brand-muted">
            <span className="text-[10px] font-bold uppercase tracking-wider">Low Stock alerts</span>
            <AlertTriangle className={`w-4 h-4 ${lowStockListings.length > 0 ? 'text-brand-warm animate-bounce' : 'text-brand-beige'}`} />
          </div>
          <p className="text-lg font-serif font-bold text-brand-dark-grey">{lowStockListings.length}</p>
        </div>
      </div>

      {/* Add New Listing Drawer Form */}
      {showAddForm && (
        <form onSubmit={handleCreateProduct} className="bg-white p-6 rounded-2xl border border-brand-beige shadow-md space-y-4" id="form-add-product">
          <h3 className="font-serif font-bold text-brand-dark-grey text-base">Register a New Local Good</h3>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <label className="text-[10px] font-bold text-brand-muted uppercase block mb-1">Product Name</label>
              <input
                type="text"
                required
                placeholder="e.g. Handmade Oak Salad Bowl"
                className="w-full text-xs p-2.5 bg-brand-cream/30 border border-brand-beige rounded-lg focus:outline-none focus:ring-1 focus:ring-brand-forest focus:border-brand-forest"
                value={name}
                onChange={(e) => setName(e.target.value)}
                id="add-prod-name"
              />
            </div>

            <div>
              <label className="text-[10px] font-bold text-brand-muted uppercase block mb-1">Category</label>
              <select
                className="w-full text-xs p-2.5 bg-brand-cream/30 border border-brand-beige rounded-lg focus:outline-none focus:ring-1 focus:ring-brand-forest focus:border-brand-forest"
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                id="add-prod-category"
              >
                <option value="Handicrafts">Handicrafts</option>
                <option value="Artisanal Food">Artisanal Food</option>
                <option value="Regional Specialties">Regional Specialties</option>
              </select>
            </div>

            <div className="grid grid-cols-2 gap-2">
              <div>
                <label className="text-[10px] font-bold text-brand-muted uppercase block mb-1">Price ($)</label>
                <input
                  type="number"
                  step="0.01"
                  min="0.1"
                  required
                  placeholder="e.g. 29.99"
                  className="w-full text-xs p-2.5 bg-brand-cream/30 border border-brand-beige rounded-lg focus:outline-none focus:ring-1 focus:ring-brand-forest focus:border-brand-forest"
                  value={price}
                  onChange={(e) => setPrice(e.target.value)}
                  id="add-prod-price"
                />
              </div>
              <div>
                <label className="text-[10px] font-bold text-brand-muted uppercase block mb-1">Stock Count</label>
                <input
                  type="number"
                  min="1"
                  required
                  placeholder="e.g. 15"
                  className="w-full text-xs p-2.5 bg-brand-cream/30 border border-brand-beige rounded-lg focus:outline-none focus:ring-1 focus:ring-brand-forest focus:border-brand-forest"
                  value={stock}
                  onChange={(e) => setStock(e.target.value)}
                  id="add-prod-stock"
                />
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="text-[10px] font-bold text-brand-muted uppercase block mb-1">Origin District / Location</label>
              <select
                className="w-full text-xs p-2.5 bg-brand-cream/30 border border-brand-beige rounded-lg focus:outline-none focus:ring-1 focus:ring-brand-forest focus:border-brand-forest"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                id="add-prod-location"
              >
                <option value="Beacon Hill">Beacon Hill</option>
                <option value="Sonoma Heights">Sonoma Heights</option>
                <option value="Himalayan Ridge">Himalayan Ridge</option>
                <option value="Greenwich Valley">Greenwich Valley</option>
                <option value="Hudson Harbor">Hudson Harbor</option>
                <option value="Kyoto Gardens">Kyoto Gardens</option>
              </select>
            </div>

            <div>
              <label className="text-[10px] font-bold text-brand-muted uppercase block mb-1">Image Preset Selection</label>
              <div className="grid grid-cols-3 sm:grid-cols-6 gap-2">
                {presetImages.map(img => (
                  <button
                    key={img.name}
                    type="button"
                    onClick={() => setImageUrl(img.url)}
                    className={`relative p-0.5 rounded-lg overflow-hidden border aspect-video transition ${imageUrl === img.url ? 'ring-2 ring-brand-forest border-brand-forest' : 'border-brand-beige'}`}
                    title={img.name}
                  >
                    <img src={img.url} className="w-full h-full object-cover rounded-md" />
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div>
            <label className="text-[10px] font-bold text-brand-muted uppercase block mb-1">Detailed Description</label>
            <textarea
              required
              rows={3}
              placeholder="Provide context regarding materials used, crafting time, or harvesting origins..."
              className="w-full text-xs p-2.5 bg-brand-cream/30 border border-brand-beige rounded-lg focus:outline-none focus:ring-1 focus:ring-brand-forest focus:border-brand-forest resize-none text-brand-charcoal"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              id="add-prod-description"
            ></textarea>
          </div>

          <button
            type="submit"
            disabled={isSubmitting}
            className="bg-brand-forest hover:bg-brand-forest-dark text-white font-bold text-xs py-2.5 px-6 rounded-lg transition cursor-pointer shadow-xs"
            id="btn-submit-new-product"
          >
            {isSubmitting ? 'Publishing listing...' : 'List Item Live'}
          </button>
        </form>
      )}

      {/* Main Grid: Listings vs Orders */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Listings Section (Left 2 columns) */}
        <div className="lg:col-span-2 bg-white rounded-2xl border border-brand-beige shadow-xs p-6 space-y-4">
          <h3 className="font-serif font-bold text-brand-dark-grey text-base flex items-center gap-1.5">
            <Package className="w-4 h-4 text-brand-forest" />
            Your Live Catalog Listings
          </h3>

          {loading ? (
            <div className="text-center py-10 font-mono text-xs text-brand-muted flex items-center justify-center gap-1.5">
              <RefreshCw className="w-4 h-4 animate-spin text-brand-forest" />
              <span>Hydrating catalog inventory...</span>
            </div>
          ) : products.length === 0 ? (
            <div className="text-center py-12 text-brand-muted italic text-xs font-semibold">
              You haven't registered any catalog products yet. List a good to begin.
            </div>
          ) : (
            <div className="overflow-x-auto pr-1">
              <table className="w-full text-left border-collapse" id="seller-listings-table">
                <thead>
                  <tr className="border-b border-brand-beige text-[10px] font-bold text-brand-muted uppercase tracking-wider">
                    <th className="py-3 pr-2">Item Details</th>
                    <th className="py-3">Stock Level</th>
                    <th className="py-3 text-right">Price</th>
                    <th className="py-3 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-brand-cream">
                  {products.map(p => (
                    <tr key={p.id} className="text-xs group" id={`seller-row-${p.id}`}>
                      {/* Image + Title */}
                      <td className="py-3 flex items-center gap-3">
                        <img src={p.imageUrl} className="w-10 h-10 rounded-lg object-cover bg-brand-sand border border-brand-beige/40 shrink-0" />
                        <div>
                          <p className="font-serif font-bold text-brand-dark-grey leading-snug line-clamp-1">{p.name}</p>
                          <p className="text-[10px] text-brand-muted font-bold tracking-tight uppercase">{p.category} &bull; {p.location}</p>
                        </div>
                      </td>

                      {/* Stock controls */}
                      <td className="py-3">
                        <div className="flex items-center gap-2">
                          <button
                            onClick={() => handleUpdateStock(p.id, p.stock - 1)}
                            className="w-5 h-5 bg-brand-sand hover:bg-brand-beige text-brand-dark-grey rounded flex items-center justify-center font-bold cursor-pointer"
                          >
                            -
                          </button>
                          <span className="font-mono font-semibold w-8 text-center text-brand-dark-grey">{p.stock}</span>
                          <button
                            onClick={() => handleUpdateStock(p.id, p.stock + 1)}
                            className="w-5 h-5 bg-brand-sand hover:bg-brand-beige text-brand-dark-grey rounded flex items-center justify-center font-bold cursor-pointer"
                          >
                            +
                          </button>
                        </div>
                      </td>

                      {/* Price */}
                      <td className="py-3 text-right font-serif font-bold text-brand-warm">
                        ${p.price.toFixed(2)}
                      </td>

                      {/* Delete */}
                      <td className="py-3 text-right">
                        <button
                          onClick={() => handleDeleteProduct(p.id)}
                          className="p-1.5 hover:bg-brand-sand/50 text-brand-muted hover:text-brand-warm rounded transition cursor-pointer"
                          title="Delete Listing"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>

        {/* Incoming Orders Section (Right column) */}
        <div className="bg-white rounded-2xl border border-brand-beige shadow-xs p-6 space-y-4">
          <h3 className="font-serif font-bold text-brand-dark-grey text-base flex items-center gap-1.5">
            <Calendar className="w-4 h-4 text-brand-forest" />
            Artisan Orders Received
          </h3>

          {loading ? (
            <div className="text-center py-10 font-mono text-xs text-brand-muted flex items-center justify-center gap-1.5">
              <RefreshCw className="w-4 h-4 animate-spin text-brand-forest" />
              <span>Fulfilling lists...</span>
            </div>
          ) : orders.length === 0 ? (
            <div className="text-center py-12 text-brand-muted italic text-xs font-semibold">
              No orders received yet for your listed products.
            </div>
          ) : (
            <div className="space-y-4 max-h-[500px] overflow-y-auto pr-1" id="seller-orders-list">
              {orders.map(ord => (
                <div key={ord.id} className="p-3.5 rounded-xl border border-brand-beige bg-brand-cream/30 hover:bg-brand-sand/30 transition-colors space-y-2.5" id={`seller-order-item-${ord.id}`}>
                  <div className="flex justify-between items-center text-[10px] font-mono text-brand-muted border-b border-brand-beige/50 pb-1.5 font-semibold">
                    <span>{ord.id}</span>
                    <span className="bg-brand-sand border border-brand-beige/40 text-brand-forest font-bold uppercase px-1.5 py-0.5 rounded text-[9px]">
                      {ord.status}
                    </span>
                  </div>

                  {/* Items list */}
                  <div className="space-y-1">
                    {ord.items.map((item, index) => (
                      <div key={index} className="flex justify-between text-xs font-medium">
                        <span className="text-brand-dark-grey font-serif font-bold truncate max-w-44">{item.productName}</span>
                        <span className="text-brand-muted text-[11px] shrink-0 font-mono font-bold">x{item.quantity}</span>
                      </div>
                    ))}
                  </div>

                  <div className="border-t border-brand-beige/40 pt-2 flex justify-between items-center text-xs">
                    <div>
                      <span className="text-[10px] text-brand-muted font-bold block uppercase tracking-wider">Ship to</span>
                      <span className="font-bold text-brand-dark-grey truncate max-w-44 block">{ord.buyerName}</span>
                    </div>
                    <div className="text-right">
                      <span className="text-[10px] text-brand-muted font-bold block uppercase tracking-wider">Earnings</span>
                      <span className="font-serif font-bold text-brand-warm">${ord.totalAmount.toFixed(2)}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

      </div>
    </div>
  );
}
