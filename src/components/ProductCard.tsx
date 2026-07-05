import React from 'react';
import { MapPin, Star, Plus, ShieldCheck, AlertCircle } from 'lucide-react';
import { Product } from '../types';

interface ProductCardProps {
  product: Product;
  onAddToCart: (e: React.MouseEvent, product: Product) => void;
  onQuickView: (product: Product) => void;
}

export default function ProductCard({
  product,
  onAddToCart,
  onQuickView
}: ProductCardProps) {
  const isOutOfStock = product.stock === 0;
  const isLowStock = product.stock > 0 && product.stock <= 5;

  return (
    <div
      onClick={() => onQuickView(product)}
      className="group bg-white rounded-2xl border border-brand-beige shadow-xs hover:shadow-md hover:border-brand-forest/20 transition-all duration-300 flex flex-col overflow-hidden cursor-pointer h-full relative font-sans text-brand-charcoal"
      id={`product-card-${product.id}`}
    >
      {/* Product Image Panel */}
      <div className="relative aspect-video sm:aspect-square overflow-hidden bg-brand-sand">
        <img
          src={product.imageUrl}
          alt={product.name}
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 ease-out"
          id={`product-img-${product.id}`}
        />
        
        {/* Featured Tag with warm-brown styling */}
        {product.featured && (
          <div className="absolute top-3 left-3 bg-brand-warm text-white text-[10px] font-bold tracking-wider uppercase px-2.5 py-1 rounded-md shadow-sm flex items-center gap-1">
            <ShieldCheck className="w-3 h-3" />
            Featured
          </div>
        )}

        {/* Origin Location Badge */}
        <div className="absolute bottom-3 left-3 bg-brand-dark-grey/85 backdrop-blur-xs text-white text-[10px] font-semibold px-2.5 py-1 rounded-md flex items-center gap-1 shadow-xs">
          <MapPin className="w-3 h-3 text-brand-sand" />
          <span>{product.location}</span>
        </div>
      </div>

      {/* Product Body Content */}
      <div className="p-4 flex-1 flex flex-col justify-between">
        <div className="space-y-1.5">
          {/* Category & Seller details */}
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-bold text-brand-forest uppercase tracking-wider">
              {product.category}
            </span>
            <span className="text-[10px] text-brand-muted truncate max-w-28 font-medium">
              by {product.sellerName}
            </span>
          </div>

          {/* Title with serif styling */}
          <h4 className="font-serif font-bold text-brand-dark-grey text-base leading-tight tracking-tight line-clamp-1 group-hover:text-brand-forest transition-colors">
            {product.name}
          </h4>

          {/* Brief Description */}
          <p className="text-xs text-brand-medium line-clamp-2 leading-relaxed">
            {product.description}
          </p>
        </div>

        {/* Bottom Price & Add to Cart Panel */}
        <div className="mt-4 pt-3 border-t border-brand-beige flex items-center justify-between">
          <div className="space-y-0.5">
            <span className="text-brand-muted text-[10px] font-bold block uppercase tracking-wider">Price</span>
            <span className="text-base font-serif font-bold text-brand-warm">${product.price.toFixed(2)}</span>
          </div>

          <div className="flex items-center gap-3">
            {/* Rating Details */}
            {product.rating > 0 ? (
              <div className="flex items-center gap-1 text-brand-dark-grey bg-brand-sand border border-brand-beige/50 px-1.5 py-0.5 rounded text-[10px] font-bold">
                <Star className="w-3 h-3 text-brand-warm fill-brand-warm" />
                <span>{product.rating}</span>
              </div>
            ) : (
              <span className="text-[9px] text-brand-muted font-medium">No reviews</span>
            )}

            {/* Add to Cart Trigger */}
            <button
              onClick={(e) => onAddToCart(e, product)}
              disabled={isOutOfStock}
              className={`p-2 rounded-lg transition-all flex items-center justify-center cursor-pointer ${isOutOfStock ? 'bg-brand-sand text-brand-muted cursor-not-allowed' : 'bg-brand-forest text-white hover:bg-brand-forest-dark shadow-xs'}`}
              title={isOutOfStock ? "Out of Stock" : "Add to Cart"}
              id={`btn-add-to-cart-${product.id}`}
            >
              <Plus className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>

      {/* Stock warning overlays */}
      {isOutOfStock && (
        <div className="absolute inset-0 bg-white/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-brand-dark-grey text-white text-xs font-semibold px-4 py-2 rounded-lg shadow-md flex items-center gap-1.5">
            <AlertCircle className="w-4 h-4 text-brand-warm" />
            Out of Stock
          </div>
        </div>
      )}
      {isLowStock && (
        <div className="absolute top-3 right-3 bg-brand-warm text-white text-[9px] font-bold px-2 py-0.5 rounded-md shadow-sm flex items-center gap-0.5 animate-pulse">
          Low Stock ({product.stock})
        </div>
      )}
    </div>
  );
}
