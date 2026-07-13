import { Menu, Home, Search, User, Heart, ShoppingCart } from "lucide-react";

export default function Header({
  view, onLogoClick, onOpenMenu,
  searchQuery, onSearchChange,
  isLoggedIn, userName, onAccountClick,
  wishlistCount, cartCount,
  onWishlistClick, onCartClick,
}) {
  return (
    <header className="bg-white px-4 sm:px-8 py-3 flex flex-wrap items-center gap-4 border-b border-slate-200 shadow-sm">
      <div className="flex items-center gap-2 flex-shrink-0">
        <button className="text-slate-600" onClick={onOpenMenu} aria-label="Open menu">
          <Menu size={22} />
        </button>
        <button
          className="font-display font-extrabold text-2xl text-teal-600 flex items-center gap-1"
          onClick={onLogoClick}
        >
          <Home size={20} className="text-teal-600" />
          Mela
        </button>
      </div>

      {view !== "login" && (
        <div className="flex flex-1 min-w-[220px] order-3 sm:order-none basis-full sm:basis-auto bg-slate-50 border border-slate-200 rounded-lg overflow-hidden">
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Search for products, brands and more"
            className="flex-1 px-4 py-2.5 text-sm outline-none bg-transparent"
          />
          <button className="bg-teal-500 hover:bg-teal-600 px-5 font-semibold text-white text-sm flex items-center gap-1 transition-colors">
            <Search size={16} />
            <span className="hidden sm:inline">Search</span>
          </button>
        </div>
      )}

      <div className="flex items-center gap-4 sm:gap-6 text-slate-600 text-xs flex-shrink-0 ml-auto sm:ml-0">
        <button onClick={onAccountClick} className="hidden sm:flex flex-col items-center gap-0.5">
          <User size={18} />
          <span className="capitalize">{isLoggedIn ? userName : "Account"}</span>
        </button>
        <button onClick={onWishlistClick} className="hidden sm:flex flex-col items-center gap-0.5 relative">
          <Heart size={18} />
          Wishlist
          {wishlistCount > 0 && (
            <span className="absolute -top-1 -right-2 bg-teal-500 text-white rounded-full text-[10px] font-mono px-1.5">{wishlistCount}</span>
          )}
        </button>
        <button onClick={onCartClick} className="flex flex-col items-center gap-0.5 relative">
          <ShoppingCart size={18} />
          <span className="hidden sm:inline">Cart</span>
          <span className="absolute -top-1 -right-2 bg-teal-500 text-white rounded-full text-[10px] font-mono px-1.5">{cartCount}</span>
        </button>
      </div>
    </header>
  );
}
