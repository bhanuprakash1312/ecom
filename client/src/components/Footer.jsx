export default function Footer({ onCategoryClick }) {
  return (
    <footer className="bg-white text-slate-500 px-4 sm:px-8 pt-9 pb-6 border-t border-slate-200">
      <div className="flex flex-wrap justify-between gap-8">
        <div className="min-w-[44%] sm:min-w-0">
          <h5 className="text-teal-650 text-xs uppercase tracking-wider mb-3 font-semibold">Shop</h5>
          {["Electronics", "Fashion", "Home & Kitchen", "Beauty"].map((l) => (
            <button
              key={l}
              onClick={() => onCategoryClick(l === "Home & Kitchen" ? "Home" : l)}
              className="block text-sm mb-2 hover:text-teal-600 text-left animate-none"
            >
              {l}
            </button>
          ))}
        </div>
        <div className="min-w-[44%] sm:min-w-0">
          <h5 className="text-teal-650 text-xs uppercase tracking-wider mb-3 font-semibold">Help</h5>
          {["Track your order", "Returns & refunds", "Shipping info", "Contact us"].map((l) => (
            <a key={l} href="#" className="block text-sm mb-2 hover:text-teal-600">{l}</a>
          ))}
        </div>
        <div className="min-w-[44%] sm:min-w-0">
          <h5 className="text-teal-650 text-xs uppercase tracking-wider mb-3 font-semibold">Sell on Mela</h5>
          {["Become a seller", "Seller support", "Fees & payouts"].map((l) => (
            <a key={l} href="#" className="block text-sm mb-2 hover:text-teal-600">{l}</a>
          ))}
        </div>
        <div className="min-w-[44%] sm:min-w-0">
          <h5 className="text-teal-650 text-xs uppercase tracking-wider mb-3 font-semibold">Get the app</h5>
          <p className="text-sm mb-3">Faster checkout, app-only deals.</p>
          <div className="flex gap-2">
            <span className="border border-slate-200 rounded-md px-3 py-1.5 text-xs">App Store</span>
            <span className="border border-slate-200 rounded-md px-3 py-1.5 text-xs">Google Play</span>
          </div>
        </div>
      </div>
      <div className="mt-8 pt-5 border-t border-slate-200 flex flex-wrap justify-between gap-2 text-xs text-slate-400">
        <span>© 2026 Mela Marketplace</span>
        <span>All categories, one roof.</span>
      </div>
    </footer>
  );
}
