import { useState, useEffect } from "react";
import { api } from "./services/api";

import UtilityBar from "./components/UtilityBar";
import Header from "./components/Header";
import SideMenu from "./components/SideMenu";
import Toast from "./components/Toast";
import Footer from "./components/Footer";

import HomePage from "./pages/HomePage";
import CategoriesPage from "./pages/CategoriesPage";
import LoginPage from "./pages/LoginPage";
import ProductPage from "./pages/ProductPage";
import CartPage from "./pages/CartPage";
import WishlistPage from "./pages/WishlistPage";

import "./fonts.css";

export default function App() {
  // navigation
  const [view, setView] = useState("home"); // 'home' | 'login' | 'categories' | 'product' | 'cart' | 'wishlist'
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [selectedProductTitle, setSelectedProductTitle] = useState(null);
  const [quantity, setQuantity] = useState(1);

  // commerce state
  const [cart, setCart] = useState([
    { title: "Wireless Over-Ear Headphones", quantity: 1 },
    { title: "Cotton Regular-Fit Shirt", quantity: 2 },
  ]);
  const [wishlist, setWishlist] = useState(new Set(["Smartwatch with HR Monitor"]));
  const [toast, setToast] = useState(null);

  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  // auth state
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [userName, setUserName] = useState("");

  function showToast(msg) {
    setToast(msg);
    setTimeout(() => setToast(null), 1600);
  }

  function addToCart(title, qty = 1) {
    setCart((prev) => {
      const existing = prev.find((item) => item.title === title);
      if (existing) {
        return prev.map((item) =>
          item.title === title ? { ...item, quantity: item.quantity + qty } : item
        );
      }
      return [...prev, { title, quantity: qty }];
    });
    showToast(`Added "${title}" to cart`);
  }

  function updateCartQuantity(title, qty) {
    setCart((prev) =>
      prev.map((item) =>
        item.title === title ? { ...item, quantity: qty } : item
      )
    );
  }

  function removeFromCart(title) {
    setCart((prev) => prev.filter((item) => item.title !== title));
    showToast("Removed from cart");
  }

  function buyNow(title, qty = 1) {
    addToCart(title, qty);
    showToast("Redirecting to checkout…");
  }

  function toggleWishlist(title) {
    setWishlist((prev) => {
      const next = new Set(prev);
      if (next.has(title)) {
        next.delete(title);
        showToast("Removed from wishlist");
      } else {
        next.add(title);
        showToast("Saved to wishlist");
      }
      return next;
    });
  }

  function goToCategory(label) {
    setSelectedCategory(label);
    setView("home");
    setMenuOpen(false);
  }

  function openProduct(title) {
    setSelectedProductTitle(title);
    setQuantity(1);
    setView("product");
    window.scrollTo?.({ top: 0, behavior: "smooth" });
  }

  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loadingProducts, setLoadingProducts] = useState(true);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [loadingProduct, setLoadingProduct] = useState(false);

  // Load Categories on mount
  useEffect(() => {
    let active = true;
    async function loadCategories() {
      try {
        const data = await api.getCategories();
        if (active) setCategories(data);
      } catch (err) {
        console.error(err);
      }
    }
    loadCategories();
    return () => { active = false; };
  }, []);

  function handleAuthSuccess(name, mode) {
    setIsLoggedIn(true);
    setUserName(name);
    setView("home");
    showToast(mode === "signup" ? "Account created — welcome!" : "Logged in successfully");
  }

  function handleLogout() {
    setIsLoggedIn(false);
    setUserName("");
    setMenuOpen(false);
    showToast("Logged out");
  }

  const [debouncedSearchQuery, setDebouncedSearchQuery] = useState("");

  useEffect(() => {
    const handler = setTimeout(() => {
      setDebouncedSearchQuery(searchQuery);
    }, 300);

    return () => {
      clearTimeout(handler);
    };
  }, [searchQuery]);

  // Load Products when search query or category filter updates
  useEffect(() => {
    let active = true;
    async function loadProducts() {
      setLoadingProducts(true);
      try {
        const data = await api.getProducts({
          searchQuery: debouncedSearchQuery,
          category: selectedCategory
        });
        if (active) setProducts(data);
      } catch (err) {
        console.error(err);
      } finally {
        if (active) setLoadingProducts(false);
      }
    }
    loadProducts();
    return () => { active = false; };
  }, [debouncedSearchQuery, selectedCategory]);

  // Load detailed Product catalog for page detail view
  useEffect(() => {
    if (!selectedProductTitle) return;
    let active = true;
    async function loadProductDetail() {
      setLoadingProduct(true);
      try {
        const data = await api.getProductByTitle(selectedProductTitle);
        if (active) setSelectedProduct(data);
      } catch (err) {
        console.error(err);
      } finally {
        if (active) setLoadingProduct(false);
      }
    }
    loadProductDetail();
    return () => { active = false; };
  }, [selectedProductTitle]);

  function handleSearchChange(value) {
    setSearchQuery(value);
    if (view === "product") setView("home");
  }

  return (
    <div className="min-h-screen bg-white text-slate-800 font-sans relative">
      <Toast message={toast} />

      <SideMenu
        open={menuOpen}
        onClose={() => setMenuOpen(false)}
        isLoggedIn={isLoggedIn}
        userName={userName}
        onLogout={handleLogout}
        onNavigateHome={() => { setView("home"); setSelectedCategory(null); setMenuOpen(false); }}
        onNavigateCategories={() => { setView("categories"); setMenuOpen(false); }}
        onNavigateLogin={() => { setView("login"); setMenuOpen(false); }}
        wishlistCount={wishlist.size}
        cartCount={cartCount}
        onNavigateWishlist={() => { setView("wishlist"); setMenuOpen(false); }}
        onNavigateCart={() => { setView("cart"); setMenuOpen(false); }}
      />

      <UtilityBar />

      <Header
        view={view}
        onLogoClick={() => { setView("home"); setSelectedCategory(null); }}
        onOpenMenu={() => setMenuOpen(true)}
        searchQuery={searchQuery}
        onSearchChange={handleSearchChange}
        isLoggedIn={isLoggedIn}
        userName={userName}
        onAccountClick={() => !isLoggedIn && setView("login")}
        wishlistCount={wishlist.size}
        cartCount={cartCount}
        onWishlistClick={() => setView("wishlist")}
        onCartClick={() => setView("cart")}
      />

      {view === "login" && (
        <LoginPage onBack={() => setView("home")} onAuthSuccess={handleAuthSuccess} />
      )}

      {view === "categories" && (
        <CategoriesPage
          searchQuery={debouncedSearchQuery}
          onSelectCategory={goToCategory}
          onBack={() => setView("home")}
        />
      )}

      {view === "cart" && (
        <CartPage
          cart={cart}
          onUpdateQuantity={updateCartQuantity}
          onRemoveItem={removeFromCart}
          onOpenProduct={openProduct}
          onBack={() => setView("home")}
        />
      )}

      {view === "wishlist" && (
        <WishlistPage
          wishlist={wishlist}
          onToggleWishlist={toggleWishlist}
          onAddToCart={(title) => {
            addToCart(title, 1);
            toggleWishlist(title);
          }}
          onOpenProduct={openProduct}
          onBack={() => setView("home")}
        />
      )}

      {view === "product" && (
        loadingProduct ? (
          <div className="flex flex-col items-center justify-center min-h-[50vh]">
            <div className="animate-spin rounded-full h-8 w-8 border-2 border-slate-200 border-t-teal-500 mb-3"></div>
            <p className="text-xs text-slate-500 font-semibold uppercase tracking-wider">Loading product details...</p>
          </div>
        ) : selectedProduct && (
          <ProductPage
            product={selectedProduct}
            quantity={quantity}
            onQuantityChange={setQuantity}
            wishlist={wishlist}
            onToggleWishlist={toggleWishlist}
            onAddToCart={addToCart}
            onBuyNow={buyNow}
            onOpenProduct={openProduct}
            onBack={() => setView("home")}
          />
        )
      )}

      {view === "home" && (
        <HomePage
          products={products}
          categories={categories}
          loading={loadingProducts}
          selectedCategory={selectedCategory}
          searchQuery={debouncedSearchQuery}
          wishlist={wishlist}
          onSelectCategory={goToCategory}
          onViewAllCategories={() => setView("categories")}
          onClearCategory={() => setSelectedCategory(null)}
          onOpenProduct={openProduct}
          onToggleWishlist={toggleWishlist}
          onAddToCart={addToCart}
        />
      )}

      <Footer onCategoryClick={goToCategory} />
    </div>
  );
}
