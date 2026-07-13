import CategoryStrip from "../components/CategoryStrip";
import Hero from "../components/Hero";
import DealTimer from "../components/DealTimer";
import ProductGrid from "../components/ProductGrid";
import TrustStrip from "../components/TrustStrip";

export default function HomePage({
  products, categories, loading, selectedCategory, searchQuery, wishlist,
  onSelectCategory, onViewAllCategories, onClearCategory,
  onOpenProduct, onToggleWishlist, onAddToCart,
}) {
  const showPromo = !selectedCategory && !searchQuery;

  return (
    <>
      <CategoryStrip
        categories={categories}
        selectedCategory={selectedCategory}
        onSelectCategory={onSelectCategory}
        onViewAll={onViewAllCategories}
      />
      {showPromo && <Hero />}
      {showPromo && <DealTimer />}
      <ProductGrid
        products={products}
        loading={loading}
        selectedCategory={selectedCategory}
        searchQuery={searchQuery}
        wishlist={wishlist}
        onOpenProduct={onOpenProduct}
        onToggleWishlist={onToggleWishlist}
        onAddToCart={onAddToCart}
        onClearCategory={onClearCategory}
      />
      <TrustStrip />
    </>
  );
}
