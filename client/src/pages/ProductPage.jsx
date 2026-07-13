import { ChevronLeft } from "lucide-react";
import ProductGallery from "./product/ProductGallery";
import ProductInfo from "./product/ProductInfo";
import ReviewsSection from "./product/ReviewsSection";
import RelatedProducts from "./product/RelatedProducts";

export default function ProductPage({
  product, quantity, onQuantityChange, wishlist,
  onToggleWishlist, onAddToCart, onBuyNow, onOpenProduct, onBack,
}) {
  if (!product) return null;

  return (
    <section className="px-4 sm:px-8 py-6">
      <button onClick={onBack} className="flex items-center gap-1 text-sm text-slate-600 font-medium mb-5">
        <ChevronLeft size={16} /> Back to results
      </button>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <ProductGallery product={product} />
        <ProductInfo
          product={product}
          quantity={quantity}
          onQuantityChange={onQuantityChange}
          isWishlisted={wishlist.has(product.title)}
          onToggleWishlist={onToggleWishlist}
          onAddToCart={onAddToCart}
          onBuyNow={onBuyNow}
        />
      </div>

      <ReviewsSection product={product} />
      <RelatedProducts product={product} onOpenProduct={onOpenProduct} />
    </section>
  );
}
