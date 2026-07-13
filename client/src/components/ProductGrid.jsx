import { X } from "lucide-react";
import ProductCard from "./ProductCard";

export default function ProductGrid({
  products, loading, selectedCategory, searchQuery, wishlist,
  onOpenProduct, onToggleWishlist, onAddToCart, onClearCategory,
}) {
  if (loading) {
    return (
      <section className="px-4 sm:px-8 py-6">
        <div className="h-7 w-48 bg-slate-100 animate-pulse rounded mb-5"></div>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-5">
          {[0, 1, 2, 3].map((i) => (
            <div key={i} className="border border-slate-200 rounded-xl p-4 animate-pulse space-y-3">
              <div className="aspect-square bg-slate-100 rounded-lg"></div>
              <div className="h-4 bg-slate-100 rounded w-3/4"></div>
              <div className="h-3 bg-slate-100 rounded w-1/2"></div>
              <div className="h-5 bg-slate-100 rounded w-1/3 mt-2"></div>
            </div>
          ))}
        </div>
      </section>
    );
  }

  return (
    <section className="px-4 sm:px-8 py-6">
      <div className="flex items-center justify-between mb-5 flex-wrap gap-3">
        <h2 className="font-display font-bold text-xl sm:text-2xl text-slate-800">
          {selectedCategory ? selectedCategory : searchQuery ? `Results for "${searchQuery}"` : "Trending across categories"}
        </h2>
        {selectedCategory && (
          <button
            onClick={onClearCategory}
            className="flex items-center gap-1 text-xs font-semibold bg-teal-50 text-teal-600 px-3 py-1.5 rounded-full"
          >
            Clear filter <X size={13} />
          </button>
        )}
      </div>

      {products.length === 0 ? (
        <p className="text-sm text-slate-500">
          No trending products here yet — check back soon, or browse another stall.
        </p>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-5">
          {products.map((p) => (
            <ProductCard
              key={p.title}
              product={p}
              saved={wishlist.has(p.title)}
              onOpen={onOpenProduct}
              onToggleWishlist={onToggleWishlist}
              onAddToCart={onAddToCart}
            />
          ))}
        </div>
      )}
    </section>
  );
}
