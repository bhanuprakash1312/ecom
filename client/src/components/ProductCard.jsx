import { Heart, ShoppingCart } from "lucide-react";
import Stars from "./Stars";
import PriceTag from "./PriceTag";

export default function ProductCard({ product, saved, onOpen, onToggleWishlist, onAddToCart }) {
  return (
    <div
      onClick={() => onOpen(product.title)}
      className="relative bg-white border border-slate-200 rounded-xl p-3 sm:p-4 hover:-translate-y-1 hover:shadow-lg hover:border-slate-300 transition-all cursor-pointer"
    >
      <PriceTag label={product.off} />
      <button
        onClick={(e) => { e.stopPropagation(); onToggleWishlist(product.title); }}
        className="absolute top-2 right-2 z-10 bg-white/90 rounded-full p-1.5 shadow-sm"
        aria-label="Toggle wishlist"
      >
        <Heart size={14} className={saved ? "fill-teal-500 text-teal-500" : "text-slate-400"} />
      </button>
      <div className="aspect-square rounded-lg mb-3 flex items-center justify-center bg-slate-50 border border-slate-100 overflow-hidden">
        <img src={product.image} alt={product.title} className="w-full h-full object-cover rounded-lg" />
      </div>
      <h3 className="text-xs sm:text-sm font-semibold text-slate-800 leading-snug mb-1">{product.title}</h3>
      <p className="text-[11px] sm:text-xs text-slate-500 mb-2">{product.meta}</p>
      <Stars count={product.rating} />
      <div className="flex items-center justify-between mt-2">
        <div className="flex items-baseline gap-2 font-mono">
          <span className="font-bold text-sm sm:text-base text-slate-800">₹{product.price.toLocaleString("en-IN")}</span>
          <span className="text-xs text-slate-400 line-through">₹{product.mrp.toLocaleString("en-IN")}</span>
        </div>
        <button
          onClick={(e) => { e.stopPropagation(); onAddToCart(product.title); }}
          className="bg-teal-500 hover:bg-teal-600 text-white rounded-full p-1.5 transition-colors"
          aria-label="Add to cart"
        >
          <ShoppingCart size={14} />
        </button>
      </div>
    </div>
  );
}
