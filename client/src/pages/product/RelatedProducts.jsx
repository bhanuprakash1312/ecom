import { PRODUCTS } from "../../data/products";

export default function RelatedProducts({ product, onOpenProduct }) {
  const related = PRODUCTS.filter((p) => p.category === product.category && p.title !== product.title);
  if (related.length === 0) return null;

  return (
    <div className="mt-10">
      <h2 className="font-display font-bold text-lg text-slate-800 mb-4">You may also like</h2>
      <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 max-w-3xl">
        {related.map((p) => {
          return (
            <button
              key={p.title}
              onClick={() => onOpenProduct(p.title)}
              className="text-left bg-white border border-slate-200 rounded-xl p-3 hover:-translate-y-1 hover:shadow-md transition-transform"
            >
              <div className="aspect-square rounded-lg mb-2 flex items-center justify-center bg-slate-50 border border-slate-200/60 overflow-hidden">
                <img src={p.image} alt={p.title} className="w-full h-full object-cover rounded-lg" />
              </div>
              <p className="text-xs font-semibold text-slate-800 leading-snug mb-1">{p.title}</p>
              <p className="text-sm font-mono font-bold text-slate-800">₹{p.price.toLocaleString("en-IN")}</p>
            </button>
          );
        })}
      </div>
    </div>
  );
}
