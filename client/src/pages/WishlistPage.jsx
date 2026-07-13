import { ChevronLeft, Trash2, ShoppingCart, Heart } from "lucide-react";
import { PRODUCTS } from "../data/products";
import Stars from "../components/Stars";

export default function WishlistPage({ wishlist, onToggleWishlist, onAddToCart, onOpenProduct, onBack }) {
  // Get all product details for items in the wishlist Set
  const wishlistItems = PRODUCTS.filter((p) => wishlist.has(p.title));

  if (wishlistItems.length === 0) {
    return (
      <section className="px-4 sm:px-8 py-12 flex flex-col items-center justify-center min-h-[50vh]">
        <div className="w-20 h-20 rounded-full bg-slate-50 border border-slate-200 flex items-center justify-center mb-5 text-teal-600">
          <Heart size={38} className="fill-teal-500/10 text-teal-600" />
        </div>
        <h2 className="font-display font-bold text-2xl text-slate-800 mb-2">Your Wishlist is Empty</h2>
        <p className="text-sm text-slate-500 text-center max-w-[32ch] mb-6">
          Save your favourite items here to keep track of them and easily add to your cart.
        </p>
        <button
          onClick={onBack}
          className="bg-teal-500 hover:bg-teal-600 text-white font-bold text-sm px-6 py-3 rounded-lg transition-colors"
        >
          Shop Now
        </button>
      </section>
    );
  }

  return (
    <section className="px-4 sm:px-8 py-6 max-w-6xl mx-auto">
      <button onClick={onBack} className="flex items-center gap-1 text-sm text-slate-600 font-medium mb-6">
        <ChevronLeft size={16} /> Continue Shopping
      </button>

      <h1 className="font-display font-bold text-2xl text-slate-800 mb-6">My Wishlist ({wishlistItems.length})</h1>

      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
        {wishlistItems.map((item) => {
          return (
            <div
              key={item.title}
              className="relative bg-white border border-slate-200 rounded-xl p-3 sm:p-4 hover:-translate-y-1 hover:shadow-lg hover:border-slate-300 transition-all flex flex-col justify-between"
            >
              {/* Delete button */}
              <button
                onClick={() => onToggleWishlist(item.title)}
                className="absolute top-2.5 right-2.5 z-10 bg-white/95 rounded-full p-1.5 shadow-sm text-slate-400 hover:text-red-500 hover:scale-105 transition-all"
                aria-label="Remove from wishlist"
              >
                <Trash2 size={14} />
              </button>

              <div className="cursor-pointer" onClick={() => onOpenProduct(item.title)}>
                {/* Product Icon Thumbnail */}
                <div className="aspect-square rounded-lg mb-3 flex items-center justify-center bg-slate-50 border border-slate-100 overflow-hidden">
                  <img src={item.image} alt={item.title} className="w-full h-full object-cover rounded-lg" />
                </div>

                <p className="text-xs text-slate-450 font-semibold uppercase tracking-wider mb-0.5 leading-none">
                  {item.brand}
                </p>
                <h3 className="text-xs sm:text-sm font-bold text-slate-800 leading-snug mb-1 truncate">
                  {item.title}
                </h3>
                <div className="mb-2">
                  <Stars count={item.rating} size={12} />
                </div>

                {/* Price block */}
                <div className="flex items-baseline gap-2 font-mono mb-3">
                  <span className="font-bold text-sm sm:text-base text-slate-800">
                    ₹{item.price.toLocaleString("en-IN")}
                  </span>
                  <span className="text-xs text-slate-400 line-through">
                    ₹{item.mrp.toLocaleString("en-IN")}
                  </span>
                  <span className="text-[10px] font-bold text-green-600">{item.off}</span>
                </div>
              </div>

              {/* Add to Cart button */}
              <button
                onClick={() => onAddToCart(item.title)}
                className="w-full bg-teal-500 hover:bg-teal-600 text-white font-bold text-xs py-2 rounded-lg transition-colors flex items-center justify-center gap-1.5"
              >
                <ShoppingCart size={13} />
                <span>Add to Cart</span>
              </button>
            </div>
          );
        })}
      </div>
    </section>
  );
}
