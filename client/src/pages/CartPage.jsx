import { ChevronLeft, Minus, Plus, Trash2, ShoppingBag, Shield } from "lucide-react";
import { PRODUCTS } from "../data/products";

export default function CartPage({ cart, onUpdateQuantity, onRemoveItem, onOpenProduct, onBack }) {
  // Match cart items with full product details
  const cartDetails = cart
    .map((item) => {
      const product = PRODUCTS.find((p) => p.title === item.title);
      return product ? { ...product, quantity: item.quantity } : null;
    })
    .filter(Boolean);

  // Price calculations
  const totalMrp = cartDetails.reduce((sum, item) => sum + item.mrp * item.quantity, 0);
  const totalDiscount = cartDetails.reduce((sum, item) => sum + (item.mrp - item.price) * item.quantity, 0);
  const finalPrice = totalMrp - totalDiscount;
  const deliveryCharges = finalPrice > 399 || finalPrice === 0 ? 0 : 40;
  const grandTotal = finalPrice + deliveryCharges;

  if (cartDetails.length === 0) {
    return (
      <section className="px-4 sm:px-8 py-12 flex flex-col items-center justify-center min-h-[50vh]">
        <div className="w-20 h-20 rounded-full bg-slate-50 border border-slate-200 flex items-center justify-center mb-5 text-teal-600">
          <ShoppingBag size={38} />
        </div>
        <h2 className="font-display font-bold text-2xl text-slate-800 mb-2">Your Cart is Empty</h2>
        <p className="text-sm text-slate-500 text-center max-w-[32ch] mb-6">
          Looks like you haven't added anything to your cart yet. Explore our top trending deals!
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

      <h1 className="font-display font-bold text-2xl text-slate-800 mb-6">Shopping Cart ({cartDetails.length})</h1>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-start">
        {/* Left Column: Cart Items */}
        <div className="lg:col-span-2 space-y-4">
          {cartDetails.map((item) => {
            return (
              <div
                key={item.title}
                className="bg-white border border-slate-200 rounded-xl p-4 sm:p-5 flex gap-4"
              >
                {/* Product Icon Thumbnail */}
                <div
                  onClick={() => onOpenProduct(item.title)}
                  className="w-20 h-20 sm:w-24 sm:h-24 rounded-lg bg-slate-50 border border-slate-100 flex items-center justify-center flex-shrink-0 cursor-pointer overflow-hidden"
                >
                  <img src={item.image} alt={item.title} className="w-full h-full object-cover rounded-lg" />
                </div>

                {/* Details */}
                <div className="flex-1 min-w-0 flex flex-col justify-between">
                  <div>
                    <div className="flex justify-between items-start gap-2">
                      <h3
                        onClick={() => onOpenProduct(item.title)}
                        className="text-sm sm:text-base font-bold text-slate-800 hover:text-teal-600 transition-colors truncate cursor-pointer"
                      >
                        {item.title}
                      </h3>
                      <button
                        onClick={() => onRemoveItem(item.title)}
                        className="text-slate-400 hover:text-red-500 transition-colors p-1"
                        aria-label="Remove item"
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>
                    <p className="text-xs text-slate-400 font-medium uppercase mt-0.5">{item.brand}</p>
                  </div>

                  <div className="flex flex-wrap justify-between items-end gap-3 mt-2">
                    {/* Price details */}
                    <div className="flex items-baseline gap-2 font-mono">
                      <span className="text-base sm:text-lg font-bold text-slate-800">
                        ₹{(item.price * item.quantity).toLocaleString("en-IN")}
                      </span>
                      <span className="text-xs text-slate-400 line-through">
                        ₹{(item.mrp * item.quantity).toLocaleString("en-IN")}
                      </span>
                      <span className="text-xs font-semibold text-green-650">{item.off}</span>
                    </div>

                    {/* Quantity selectors */}
                    <div className="flex items-center border border-slate-200 rounded-lg">
                      <button
                        onClick={() => onUpdateQuantity(item.title, Math.max(1, item.quantity - 1))}
                        disabled={item.quantity <= 1}
                        className="p-1.5 text-slate-500 hover:text-teal-600 disabled:opacity-30 disabled:hover:text-slate-500"
                        aria-label="Decrease quantity"
                      >
                        <Minus size={13} />
                      </button>
                      <span className="w-7 text-center text-xs font-semibold font-mono">{item.quantity}</span>
                      <button
                        onClick={() => onUpdateQuantity(item.title, Math.min(10, item.quantity + 1))}
                        disabled={item.quantity >= 10}
                        className="p-1.5 text-slate-500 hover:text-teal-600 disabled:opacity-30 disabled:hover:text-slate-500"
                        aria-label="Increase quantity"
                      >
                        <Plus size={13} />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Right Column: Price Summary */}
        <div className="bg-slate-50 border border-slate-200 rounded-xl p-5 sm:p-6 space-y-4">
          <h2 className="text-sm font-semibold uppercase tracking-wider text-slate-400 pb-2 border-b border-slate-200">
            Price Details
          </h2>

          <div className="space-y-3 text-sm">
            <div className="flex justify-between text-slate-600">
              <span>Price ({cartDetails.reduce((sum, i) => sum + i.quantity, 0)} items)</span>
              <span className="font-mono">₹{totalMrp.toLocaleString("en-IN")}</span>
            </div>
            <div className="flex justify-between text-slate-600">
              <span>Discount</span>
              <span className="font-mono text-green-600">-₹{totalDiscount.toLocaleString("en-IN")}</span>
            </div>
            <div className="flex justify-between text-slate-600">
              <span>Delivery Charges</span>
              <span className="font-mono">
                {deliveryCharges === 0 ? <span className="text-green-600 font-semibold">FREE</span> : `₹${deliveryCharges}`}
              </span>
            </div>
          </div>

          <div className="pt-4 border-t border-slate-200 flex justify-between font-bold text-slate-800 text-base">
            <span>Total Amount</span>
            <span className="font-mono">₹{grandTotal.toLocaleString("en-IN")}</span>
          </div>

          {totalDiscount > 0 && (
            <p className="text-xs font-semibold text-green-600 bg-green-50/50 border border-green-150 rounded-lg p-2.5 text-center">
              You will save ₹{totalDiscount.toLocaleString("en-IN")} on this order
            </p>
          )}

          <button className="w-full bg-teal-500 hover:bg-teal-600 text-white font-bold text-sm py-3.5 rounded-lg transition-colors shadow-sm">
            Proceed to Checkout
          </button>

          <div className="flex items-center justify-center gap-1.5 text-[11px] text-slate-400 font-medium pt-2">
            <Shield size={14} className="text-slate-400" />
            <span>Safe and Secure Payments. 100% Trust.</span>
          </div>
        </div>
      </div>
    </section>
  );
}
