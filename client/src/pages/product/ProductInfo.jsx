import { Star, BadgePercent, CreditCard, MapPin, Minus, Plus, Heart } from "lucide-react";
import { computeOffers } from "../../utils/helpers";

export default function ProductInfo({
  product, quantity, onQuantityChange, isWishlisted,
  onToggleWishlist, onAddToCart, onBuyNow,
}) {
  return (
    <div>
      <p className="text-xs font-semibold text-teal-600 uppercase tracking-wide mb-1">{product.brand}</p>
      <h1 className="font-display font-bold text-xl sm:text-2xl text-slate-800 mb-2">{product.title}</h1>

      <a href="#reviews" className="flex items-center gap-2 mb-4 w-fit">
        <span className="flex items-center gap-1 bg-emerald-500 text-white text-xs font-semibold px-2 py-0.5 rounded">
          {product.rating}.0 <Star size={11} className="fill-white" />
        </span>
        <span className="text-sm text-slate-500">{product.reviews} ratings</span>
      </a>

      <div className="flex items-baseline gap-3 font-mono mb-1">
        <span className="text-2xl sm:text-3xl font-bold text-slate-800">₹{product.price.toLocaleString("en-IN")}</span>
        <span className="text-base text-slate-400 line-through">₹{product.mrp.toLocaleString("en-IN")}</span>
        <span className="text-sm font-semibold text-emerald-600">{product.off}</span>
      </div>
      <p className="text-xs text-slate-400 mb-5">Inclusive of all taxes</p>

      {/* Bank offers */}
      <div className="bg-teal-50/20 border border-teal-100 rounded-xl p-4 mb-5">
        <h3 className="flex items-center gap-2 text-sm font-semibold text-slate-800 mb-3">
          <BadgePercent size={16} className="text-teal-600" /> Bank Offers
        </h3>
        <ul className="space-y-2">
          {computeOffers(product.price).map((offer, i) => (
            <li key={i} className="flex items-start gap-2 text-xs text-slate-600">
              <CreditCard size={14} className="text-teal-600 mt-0.5 flex-shrink-0" />
              {offer}
            </li>
          ))}
        </ul>
      </div>

      {/* Delivery */}
      <div className="flex items-center gap-2 text-sm text-slate-600 mb-5">
        <MapPin size={16} className="text-teal-600" />
        Delivering to Bengaluru 560001 · Get it in 2–3 days
      </div>

      {/* Quantity + actions */}
      <div className="flex items-center gap-4 mb-4">
        <div className="flex items-center border border-slate-200 rounded-lg">
          <button
            onClick={() => onQuantityChange(Math.max(1, quantity - 1))}
            className="p-2.5 text-slate-500 hover:text-teal-600"
            aria-label="Decrease quantity"
          >
            <Minus size={14} />
          </button>
          <span className="w-8 text-center text-sm font-mono">{quantity}</span>
          <button
            onClick={() => onQuantityChange(Math.min(10, quantity + 1))}
            className="p-2.5 text-slate-500 hover:text-teal-600"
            aria-label="Increase quantity"
          >
            <Plus size={14} />
          </button>
        </div>
        <button
          onClick={() => onToggleWishlist(product.title)}
          className="flex items-center gap-1.5 border border-slate-200 rounded-lg px-3 py-2.5 text-sm hover:border-teal-200"
        >
          <Heart size={16} className={isWishlisted ? "fill-teal-500 text-teal-500" : "text-slate-400"} />
          Save
        </button>
      </div>
      <div className="flex gap-3 mb-6">
        <button
          onClick={() => onAddToCart(product.title, quantity)}
          className="flex-1 border border-teal-500 text-teal-600 font-semibold text-sm py-3 rounded-lg hover:bg-teal-50/30 transition-colors"
        >
          Add to Cart
        </button>
        <button
          onClick={() => onBuyNow(product.title, quantity)}
          className="flex-1 bg-teal-500 hover:bg-teal-600 text-white font-bold text-sm py-3 rounded-lg transition-colors"
        >
          Buy Now
        </button>
      </div>

      {/* Highlights */}
      <div>
        <h3 className="text-sm font-semibold text-slate-800 mb-2">Highlights</h3>
        <ul className="space-y-1.5">
          {product.highlights.map((h, i) => (
            <li key={i} className="flex items-start gap-2 text-sm text-slate-600">
              <span className="w-1.5 h-1.5 rounded-full bg-teal-500 mt-1.5 flex-shrink-0" />
              {h}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
