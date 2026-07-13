import { Home, X, LayoutGrid, Heart, ShoppingCart, LogOut } from "lucide-react";

export default function SideMenu({
  open, onClose,
  isLoggedIn, userName, onLogout,
  onNavigateHome, onNavigateCategories, onNavigateLogin,
  wishlistCount, cartCount,
  onNavigateWishlist, onNavigateCart,
}) {
  return (
    <>
      <div
        className={`fixed inset-0 z-50 bg-slate-900/30 transition-opacity duration-300 ${
          open ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        }`}
        onClick={onClose}
      />
      <aside
        className={`fixed top-0 left-0 h-full w-72 bg-white z-50 shadow-2xl transition-transform duration-300 flex flex-col ${
          open ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="bg-teal-500 px-5 py-4 flex items-center justify-between">
          <span className="font-display font-extrabold text-xl text-white flex items-center gap-1">
            <Home size={18} className="text-white" /> Mela
          </span>
          <button onClick={onClose} className="text-white" aria-label="Close menu">
            <X size={20} />
          </button>
        </div>

        <div className="px-5 py-4 border-b border-slate-200">
          {isLoggedIn ? (
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs text-slate-400">Hello,</p>
                <p className="font-semibold text-slate-800 capitalize">{userName}</p>
              </div>
              <button onClick={onLogout} className="flex items-center gap-1 text-xs text-teal-600 font-semibold">
                <LogOut size={14} /> Logout
              </button>
            </div>
          ) : (
            <button
              onClick={onNavigateLogin}
              className="w-full bg-teal-500 hover:bg-teal-600 text-white font-semibold text-sm py-2.5 rounded-lg transition-colors"
            >
              Log in / Sign up
            </button>
          )}
        </div>

        <nav className="flex-1 overflow-y-auto py-2">
          <button
            onClick={onNavigateHome}
            className="w-full flex items-center gap-3 px-5 py-3 text-sm font-medium text-slate-700 hover:bg-teal-50/50"
          >
            <Home size={18} /> Home
          </button>
          <button
            onClick={onNavigateCategories}
            className="w-full flex items-center gap-3 px-5 py-3 text-sm font-medium text-slate-700 hover:bg-teal-50/50"
          >
            <LayoutGrid size={18} /> All Categories
          </button>
          <button
            onClick={onNavigateWishlist}
            className="w-full flex items-center justify-between px-5 py-3 text-sm font-medium text-slate-700 hover:bg-teal-50/50"
          >
            <span className="flex items-center gap-3"><Heart size={18} /> Wishlist</span>
            {wishlistCount > 0 && (
              <span className="bg-teal-500 text-white text-[10px] font-mono rounded-full px-1.5 py-0.5">{wishlistCount}</span>
            )}
          </button>
          <button
            onClick={onNavigateCart}
            className="w-full flex items-center justify-between px-5 py-3 text-sm font-medium text-slate-700 hover:bg-teal-50/50"
          >
            <span className="flex items-center gap-3"><ShoppingCart size={18} /> Cart</span>
            <span className="bg-teal-500 text-white text-[10px] font-mono rounded-full px-1.5 py-0.5">{cartCount}</span>
          </button>
          <div className="border-t border-slate-200 my-2" />
          <button className="w-full flex items-center gap-3 px-5 py-3 text-sm text-slate-500 hover:bg-teal-50/50">Sell on Mela</button>
          <button className="w-full flex items-center gap-3 px-5 py-3 text-sm text-slate-500 hover:bg-teal-50/50">Track Order</button>
          <button className="w-full flex items-center gap-3 px-5 py-3 text-sm text-slate-500 hover:bg-teal-50/50">Help & Support</button>
        </nav>
      </aside>
    </>
  );
}
