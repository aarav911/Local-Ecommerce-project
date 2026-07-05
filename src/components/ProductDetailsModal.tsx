import React from 'react';
import { X, Star, MapPin, Store, Calendar, ShieldCheck, ShoppingCart, MessageSquare, AlertCircle } from 'lucide-react';
import { Product, Review } from '../types';

interface ProductDetailsModalProps {
  productId: string | null;
  onClose: () => void;
  onAddToCart: (product: Product) => void;
}

export default function ProductDetailsModal({
  productId,
  onClose,
  onAddToCart
}: ProductDetailsModalProps) {
  const [product, setProduct] = React.useState<Product | null>(null);
  const [reviews, setReviews] = React.useState<Review[]>([]);
  const [loading, setLoading] = React.useState(true);
  const [error, setError] = React.useState<string | null>(null);

  // Review Form States
  const [reviewName, setReviewName] = React.useState('');
  const [reviewRating, setReviewRating] = React.useState(5);
  const [reviewComment, setReviewComment] = React.useState('');
  const [submittingReview, setSubmittingReview] = React.useState(false);
  const [successMessage, setSuccessMessage] = React.useState<string | null>(null);

  // Fetch product data and reviews
  const fetchProductDetails = async () => {
    if (!productId) return;
    setLoading(true);
    try {
      const res = await fetch(`/api/products/${productId}`);
      if (!res.ok) {
        throw new Error("Failed to load product details");
      }
      const data = await res.json();
      setProduct(data.product);
      setReviews(data.reviews || []);
    } catch (err) {
      console.error(err);
      setError("Unable to load product catalog data.");
    } finally {
      setLoading(false);
    }
  };

  React.useEffect(() => {
    fetchProductDetails();
  }, [productId]);

  const handleReviewSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!productId || !reviewName.trim() || !reviewComment.trim()) return;

    setSubmittingReview(true);
    try {
      const res = await fetch(`/api/products/${productId}/reviews`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          authorName: reviewName,
          rating: reviewRating,
          comment: reviewComment
        })
      });

      if (!res.ok) {
        throw new Error("Failed to post review");
      }

      setReviewName('');
      setReviewComment('');
      setReviewRating(5);
      setSuccessMessage("Thank you! Your feedback has been recorded.");
      
      // Reload details to get new averages & lists
      await fetchProductDetails();
      
      setTimeout(() => setSuccessMessage(null), 4000);
    } catch (err) {
      console.error(err);
      alert("Error submitting review. Please try again.");
    } finally {
      setSubmittingReview(false);
    }
  };

  if (!productId) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto" id="product-details-modal">
      {/* Backdrop */}
      <div className="fixed inset-0 bg-brand-charcoal/60 backdrop-blur-xs transition-opacity" onClick={onClose}></div>

      {/* Modal Container */}
      <div className="flex min-h-full items-center justify-center p-4 text-center sm:p-6 font-sans">
        <div className="relative transform overflow-hidden rounded-2xl bg-white text-left border border-brand-beige shadow-2xl transition-all w-full max-w-4xl flex flex-col md:flex-row max-h-[90vh] md:max-h-[85vh]">
          
          {/* Close Trigger */}
          <button
            onClick={onClose}
            className="absolute top-4 right-4 z-10 p-2 rounded-full bg-white/90 backdrop-blur-xs hover:bg-brand-sand text-brand-dark-grey hover:text-brand-forest transition cursor-pointer border border-brand-beige/40"
            id="btn-close-modal"
          >
            <X className="w-4 h-4" />
          </button>

          {loading ? (
            <div className="flex-1 py-20 flex flex-col items-center justify-center text-brand-muted gap-2">
              <div className="w-8 h-8 rounded-full border-4 border-brand-sand border-t-brand-forest animate-spin"></div>
              <span className="text-xs font-mono font-medium">Loading specs...</span>
            </div>
          ) : error || !product ? (
            <div className="flex-1 py-20 text-center text-brand-warm px-6">
              <AlertCircle className="w-8 h-8 mx-auto mb-2 text-brand-warm" />
              <p className="text-sm font-semibold">{error || "Product not found"}</p>
              <button onClick={onClose} className="mt-4 text-xs font-semibold text-brand-forest hover:underline">Close</button>
            </div>
          ) : (
            <>
              {/* Left Column: Image & Basic Info */}
              <div className="w-full md:w-1/2 bg-brand-cream/40 p-6 flex flex-col border-r border-brand-beige max-h-[45vh] md:max-h-full overflow-y-auto">
                <div className="aspect-video sm:aspect-square rounded-xl overflow-hidden bg-white border border-brand-beige shadow-xs mb-4 shrink-0">
                  <img
                    src={product.imageUrl}
                    alt={product.name}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover"
                    id="modal-product-img"
                  />
                </div>

                <div className="space-y-4">
                  <div className="flex items-center gap-2">
                    <span className="text-[10px] font-bold text-brand-forest bg-brand-sand border border-brand-beige/50 px-2.5 py-1 rounded-full uppercase tracking-wider">
                      {product.category}
                    </span>
                    <span className="text-xs text-brand-muted font-medium flex items-center gap-1">
                      <MapPin className="w-3.5 h-3.5 text-brand-forest" />
                      {product.location}
                    </span>
                  </div>

                  <h2 className="text-2xl font-serif font-bold text-brand-dark-grey tracking-tight" id="modal-product-title">
                    {product.name}
                  </h2>

                  <p className="text-xs text-brand-medium leading-relaxed bg-white p-3 rounded-xl border border-brand-beige/50">
                    {product.description}
                  </p>

                  <div className="flex items-center justify-between border-t border-brand-beige/50 pt-4">
                    <div className="space-y-0.5">
                      <span className="text-[10px] text-brand-muted font-bold uppercase tracking-wider block">Artisan Shop</span>
                      <span className="text-xs font-bold text-brand-dark-grey flex items-center gap-1">
                        <Store className="w-3.5 h-3.5 text-brand-forest" />
                        {product.sellerName}
                      </span>
                    </div>

                    <div className="text-right">
                      <span className="text-[10px] text-brand-muted font-bold uppercase tracking-wider block">Stock Level</span>
                      <span className={`text-xs font-bold ${product.stock === 0 ? 'text-brand-warm' : 'text-brand-dark-grey'}`}>
                        {product.stock === 0 ? 'Out of Stock' : `${product.stock} units available`}
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Right Column: Interaction, Checkout, & Reviews */}
              <div className="w-full md:w-1/2 p-6 flex flex-col max-h-[45vh] md:max-h-full overflow-y-auto bg-white">
                {/* Checkout pricing box - beautiful forest green banner */}
                <div className="bg-brand-forest text-white p-5 rounded-xl flex items-center justify-between shadow-xs mb-6 mt-4 md:mt-0">
                  <div className="space-y-0.5">
                    <span className="text-[10px] text-brand-sand/85 font-semibold uppercase tracking-wider">Unit Price</span>
                    <span className="text-xl font-serif font-bold block text-white">${product.price.toFixed(2)}</span>
                  </div>

                  <button
                    onClick={() => {
                      onAddToCart(product);
                      onClose();
                    }}
                    disabled={product.stock === 0}
                    className={`flex items-center gap-2 px-5 py-2.5 rounded-lg font-bold text-xs transition-all cursor-pointer ${product.stock === 0 ? 'bg-brand-forest-dark text-brand-sand/50 cursor-not-allowed' : 'bg-white text-brand-forest hover:bg-brand-sand'}`}
                    id="btn-modal-add-to-cart"
                  >
                    <ShoppingCart className="w-4 h-4" />
                    <span>Add to Cart</span>
                  </button>
                </div>

                {/* Reviews Section */}
                <div className="flex-1 space-y-6 text-brand-charcoal">
                  <div className="border-b border-brand-beige pb-3 flex items-center justify-between">
                    <h3 className="font-serif font-bold text-brand-dark-grey text-sm flex items-center gap-1.5">
                      <MessageSquare className="w-4 h-4 text-brand-forest" />
                      Customer Feedback
                    </h3>
                    
                    {product.rating > 0 && (
                      <div className="flex items-center gap-1 text-brand-warm font-bold text-xs">
                        <Star className="w-3.5 h-3.5 fill-brand-warm text-brand-warm" />
                        <span>{product.rating} ({product.reviewsCount})</span>
                      </div>
                    )}
                  </div>

                  {/* Submit Review Form */}
                  <form onSubmit={handleReviewSubmit} className="bg-brand-sand/40 p-4 rounded-xl border border-brand-beige/50 space-y-3" id="form-submit-review">
                    <h4 className="text-xs font-bold text-brand-dark-grey font-serif uppercase tracking-wider">Write a Review</h4>
                    
                    {successMessage && (
                      <div className="text-xs text-brand-forest bg-brand-sand border border-brand-beige p-2 rounded-lg font-semibold">
                        {successMessage}
                      </div>
                    )}

                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <label className="text-[10px] font-bold text-brand-muted block mb-1 uppercase tracking-wider">Your Name</label>
                        <input
                          type="text"
                          required
                          placeholder="Jane Doe"
                          className="w-full text-xs p-2.5 bg-white border border-brand-beige rounded-md focus:outline-none focus:ring-1 focus:ring-brand-forest focus:border-brand-forest text-brand-charcoal placeholder-brand-muted"
                          value={reviewName}
                          onChange={(e) => setReviewName(e.target.value)}
                          id="input-review-name"
                        />
                      </div>

                      <div>
                        <label className="text-[10px] font-bold text-brand-muted block mb-1 uppercase tracking-wider">Rating</label>
                        <select
                          className="w-full text-xs p-2.5 bg-white border border-brand-beige rounded-md focus:outline-none focus:ring-1 focus:ring-brand-forest focus:border-brand-forest text-brand-charcoal"
                          value={reviewRating}
                          onChange={(e) => setReviewRating(Number(e.target.value))}
                          id="select-review-rating"
                        >
                          <option value="5">5 Stars (Excellent)</option>
                          <option value="4">4 Stars (Good)</option>
                          <option value="3">3 Stars (Average)</option>
                          <option value="2">2 Stars (Fair)</option>
                          <option value="1">1 Star (Poor)</option>
                        </select>
                      </div>
                    </div>

                    <div>
                      <label className="text-[10px] font-bold text-brand-muted block mb-1 uppercase tracking-wider">Comments</label>
                      <textarea
                        required
                        rows={2}
                        placeholder="What do you love about this local product?"
                        className="w-full text-xs p-2.5 bg-white border border-brand-beige rounded-md focus:outline-none focus:ring-1 focus:ring-brand-forest focus:border-brand-forest text-brand-charcoal placeholder-brand-muted resize-none"
                        value={reviewComment}
                        onChange={(e) => setReviewComment(e.target.value)}
                        id="textarea-review-comment"
                      ></textarea>
                    </div>

                    <button
                      type="submit"
                      disabled={submittingReview}
                      className="w-full bg-brand-forest hover:bg-brand-forest-dark text-white font-semibold text-xs py-2 rounded-lg transition-colors cursor-pointer"
                      id="btn-submit-review"
                    >
                      {submittingReview ? "Submitting..." : "Publish Review"}
                    </button>
                  </form>

                  {/* Reviews Feed */}
                  <div className="space-y-4" id="reviews-feed-container">
                    {reviews.length === 0 ? (
                      <p className="text-xs text-brand-muted italic text-center py-4">No customer feedback yet. Be the first to write a review!</p>
                    ) : (
                      reviews.map((rev) => (
                        <div key={rev.id} className="border-b border-brand-beige/50 pb-3" id={`review-item-${rev.id}`}>
                          <div className="flex items-center justify-between mb-1">
                            <span className="text-xs font-bold text-brand-dark-grey">{rev.authorName}</span>
                            <div className="flex items-center gap-0.5">
                              {[...Array(5)].map((_, i) => (
                                <Star
                                  key={i}
                                  className={`w-3 h-3 ${i < rev.rating ? 'text-brand-warm fill-brand-warm' : 'text-brand-beige'}`}
                                />
                              ))}
                            </div>
                          </div>
                          <p className="text-xs text-brand-medium leading-normal">{rev.comment}</p>
                          <div className="text-[9px] text-brand-muted font-mono mt-1 flex items-center gap-1 font-semibold">
                            <Calendar className="w-2.5 h-2.5 text-brand-forest" />
                            <span>{new Date(rev.createdAt).toLocaleDateString()}</span>
                          </div>
                        </div>
                      ))
                    )}
                  </div>
                </div>
              </div>
            </>
          )}

        </div>
      </div>
    </div>
  );
}
