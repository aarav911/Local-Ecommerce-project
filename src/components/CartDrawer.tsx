import React from 'react';
import { X, Trash2, ShoppingBag, Plus, Minus, MapPin, CheckCircle, ArrowRight, AlertCircle } from 'lucide-react';
import { CartItem, Product } from '../types';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  cartItems: CartItem[];
  onUpdateQuantity: (productId: string, quantity: number) => void;
  onRemoveItem: (productId: string) => void;
  onClearCart: () => void;
  onOrderCompleted: () => void; // Trigger list loads
}

export default function CartDrawer({
  isOpen,
  onClose,
  cartItems,
  onUpdateQuantity,
  onRemoveItem,
  onClearCart,
  onOrderCompleted
}: CartDrawerProps) {
  const [shippingAddress, setShippingAddress] = React.useState('');
  const [isSubmitting, setIsSubmitting] = React.useState(false);
  const [orderError, setOrderError] = React.useState<string | null>(null);
  const [confirmedOrder, setConfirmedOrder] = React.useState<any | null>(null);

  if (!isOpen) return null;

  const itemsPrice = cartItems.reduce((sum, item) => sum + (item.product.price * item.quantity), 0);
  const shippingFee = itemsPrice > 50 ? 0 : 5.99;
  const totalPrice = itemsPrice + shippingFee;

  const handleCheckout = async (e: React.FormEvent) => {
    e.preventDefault();
    if (cartItems.length === 0 || !shippingAddress.trim()) return;

    setIsSubmitting(true);
    setOrderError(null);

    const postItems = cartItems.map(item => ({
      productId: item.product.id,
      productName: item.product.name,
      quantity: item.quantity
    }));

    try {
      const res = await fetch('/api/orders', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          shippingAddress,
          items: postItems
        })
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || "Failed to process order.");
      }

      setConfirmedOrder(data.order);
      setShippingAddress('');
      onClearCart();
      onOrderCompleted(); // Triggers parent reload
    } catch (err: any) {
      console.error(err);
      setOrderError(err.message || "Checkout failed due to insufficient stock or database error.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 overflow-hidden" id="cart-drawer-container font-sans">
      {/* Backdrop */}
      <div className="absolute inset-0 bg-brand-charcoal/60 backdrop-blur-xs transition-opacity" onClick={onClose}></div>

      <div className="absolute inset-y-0 right-0 max-w-full flex pl-10">
        <div className="w-screen max-w-md transform transition bg-white border-l border-brand-beige shadow-2xl flex flex-col h-full font-sans text-brand-charcoal">
          
          {/* Header */}
          <div className="px-6 py-5 border-b border-brand-beige flex items-center justify-between bg-white">
            <h2 className="text-base font-serif font-bold text-brand-dark-grey flex items-center gap-2" id="cart-header-title">
              <ShoppingBag className="w-5 h-5 text-brand-forest" />
              Your Shopping Bag
            </h2>
            <button
              onClick={onClose}
              className="p-1.5 rounded-full hover:bg-brand-sand text-brand-muted hover:text-brand-dark-grey transition cursor-pointer"
              id="btn-close-cart"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Body Content */}
          {confirmedOrder ? (
            /* Order Confirmed Screen */
            <div className="flex-1 overflow-y-auto px-6 py-8 flex flex-col items-center justify-center text-center space-y-4" id="order-confirmed-screen">
              <div className="w-16 h-16 bg-brand-sand/70 rounded-full border border-brand-beige flex items-center justify-center text-brand-forest mb-2">
                <CheckCircle className="w-10 h-10" />
              </div>
              <h3 className="text-xl font-serif font-bold text-brand-dark-grey">Order Confirmed!</h3>
              <p className="text-xs text-brand-medium max-w-xs leading-relaxed">
                Thank you for supporting regional artisans! Your payment was processed successfully, and the artisans have been notified to bundle your package.
              </p>

              <div className="w-full bg-brand-cream/30 p-4 rounded-xl border border-brand-beige/50 space-y-2 text-left font-mono text-xs">
                <div className="flex justify-between text-brand-muted font-medium">
                  <span>Order ID:</span>
                  <span className="text-brand-dark-grey font-bold">{confirmedOrder.id}</span>
                </div>
                <div className="flex justify-between text-brand-muted font-medium">
                  <span>Customer:</span>
                  <span className="text-brand-dark-grey font-bold">{confirmedOrder.buyerName}</span>
                </div>
                <div className="flex justify-between text-brand-muted font-medium">
                  <span>Ship To:</span>
                  <span className="text-brand-dark-grey font-bold text-right max-w-44 truncate">{confirmedOrder.shippingAddress}</span>
                </div>
                <div className="border-t border-dashed border-brand-beige my-2 pt-2 flex justify-between text-brand-dark-grey font-bold text-xs">
                  <span>Total Settled:</span>
                  <span className="text-brand-warm font-serif">${confirmedOrder.totalAmount.toFixed(2)}</span>
                </div>
              </div>

              <button
                onClick={() => {
                  setConfirmedOrder(null);
                  onClose();
                }}
                className="w-full bg-brand-forest hover:bg-brand-forest-dark text-white font-bold text-xs py-3 rounded-lg transition-colors flex items-center justify-center gap-1.5 cursor-pointer"
                id="btn-confirm-return-shop"
              >
                <span>Continue Shopping</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          ) : cartItems.length === 0 ? (
            /* Empty Cart Screen */
            <div className="flex-1 flex flex-col items-center justify-center text-center p-6 space-y-3" id="empty-cart-screen">
              <div className="w-14 h-14 bg-brand-sand border border-brand-beige/50 rounded-full flex items-center justify-center text-brand-muted">
                <ShoppingBag className="w-6 h-6" />
              </div>
              <h3 className="font-serif font-bold text-brand-dark-grey text-sm">Your bag is empty</h3>
              <p className="text-xs text-brand-medium max-w-56 leading-relaxed">
                Browse our curated collection of local foods and premium handicrafts to add goods.
              </p>
              <button
                onClick={onClose}
                className="bg-brand-forest hover:bg-brand-forest-dark text-white text-xs font-bold px-5 py-2.5 rounded-lg transition cursor-pointer"
                id="btn-cart-browse"
              >
                Start Browsing
              </button>
            </div>
          ) : (
            /* Active Items List & Checkout */
            <>
              <div className="flex-1 overflow-y-auto px-6 py-4 space-y-4 bg-white" id="cart-items-feed">
                {cartItems.map((item) => (
                  <div key={item.product.id} className="flex items-start gap-4 pb-4 border-b border-brand-beige/50" id={`cart-item-${item.product.id}`}>
                    <img
                      src={item.product.imageUrl}
                      alt={item.product.name}
                      referrerPolicy="no-referrer"
                      className="w-16 h-16 rounded-lg object-cover bg-brand-sand border border-brand-beige/40 shrink-0"
                    />

                    <div className="flex-1 space-y-1">
                      <div className="flex justify-between items-start">
                        <h4 className="font-serif font-bold text-brand-dark-grey text-xs leading-tight line-clamp-1 pr-2">
                          {item.product.name}
                        </h4>
                        <button
                          onClick={() => onRemoveItem(item.product.id)}
                          className="text-brand-muted hover:text-brand-warm p-0.5 cursor-pointer"
                          title="Remove item"
                          id={`btn-remove-item-${item.product.id}`}
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>

                      <div className="text-[10px] text-brand-muted flex items-center gap-1 font-semibold">
                        <MapPin className="w-3 h-3 text-brand-forest" />
                        <span>Origin: {item.product.location}</span>
                      </div>

                      <div className="flex justify-between items-center pt-1.5">
                        <div className="flex items-center border border-brand-beige rounded-md">
                          <button
                            onClick={() => onUpdateQuantity(item.product.id, item.quantity - 1)}
                            className="p-1 hover:bg-brand-sand text-brand-muted rounded-l-md cursor-pointer"
                            id={`btn-cart-decrement-${item.product.id}`}
                          >
                            <Minus className="w-3 h-3" />
                          </button>
                          <span className="text-xs px-2 font-bold text-brand-dark-grey font-mono">
                            {item.quantity}
                          </span>
                          <button
                            onClick={() => onUpdateQuantity(item.product.id, item.quantity + 1)}
                            className="p-1 hover:bg-brand-sand text-brand-muted rounded-r-md cursor-pointer"
                            disabled={item.quantity >= item.product.stock}
                            id={`btn-cart-increment-${item.product.id}`}
                          >
                            <Plus className="w-3 h-3" />
                          </button>
                        </div>

                        <span className="text-xs font-serif font-bold text-brand-warm">
                          ${(item.product.price * item.quantity).toFixed(2)}
                        </span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Order form / pricing and checkout */}
              <div className="border-t border-brand-beige bg-brand-sand/30 p-6 space-y-4" id="cart-checkout-section">
                {/* Error Banner */}
                {orderError && (
                  <div className="text-xs text-brand-warm bg-brand-warm/10 border border-brand-warm/30 p-2.5 rounded-lg font-semibold flex items-center gap-1.5">
                    <AlertCircle className="w-4 h-4 text-brand-warm shrink-0" />
                    <span>{orderError}</span>
                  </div>
                )}

                {/* Dynamic Receipt Totals */}
                <div className="space-y-1.5 text-xs text-brand-medium">
                  <div className="flex justify-between">
                    <span>Subtotal</span>
                    <span className="text-brand-dark-grey font-bold">${itemsPrice.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Shipping</span>
                    <span>
                      {shippingFee === 0 ? (
                        <strong className="text-brand-forest uppercase text-[10px] font-extrabold">FREE over $50</strong>
                      ) : (
                        `$${shippingFee.toFixed(2)}`
                      )}
                    </span>
                  </div>
                  <div className="flex justify-between border-t border-brand-beige pt-2 text-brand-dark-grey font-serif font-bold text-sm">
                    <span>Grand Total</span>
                    <span className="text-brand-warm">${totalPrice.toFixed(2)}</span>
                  </div>
                </div>

                {/* Delivery Form */}
                <form onSubmit={handleCheckout} className="space-y-2.5" id="form-checkout">
                  <div>
                    <label className="text-[10px] font-bold text-brand-muted uppercase tracking-wider block mb-1">
                      Shipping Address (Required)
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. 123 Artisan Way, Boston District"
                      className="w-full text-xs p-2.5 bg-white border border-brand-beige rounded-lg focus:outline-none focus:ring-1 focus:ring-brand-forest focus:border-brand-forest text-brand-charcoal placeholder-brand-muted"
                      value={shippingAddress}
                      onChange={(e) => setShippingAddress(e.target.value)}
                      id="input-shipping-address"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full bg-brand-forest hover:bg-brand-forest-dark text-white font-bold text-xs py-3 rounded-lg transition-colors flex items-center justify-center gap-1.5 cursor-pointer shadow-xs"
                    id="btn-submit-checkout"
                  >
                    <span>{isSubmitting ? 'Processing Secured Order...' : 'Complete Local Checkout'}</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </form>
              </div>
            </>
          )}

        </div>
      </div>
    </div>
  );
}
