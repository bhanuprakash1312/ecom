import PriceTag from "../../components/PriceTag";

export default function ProductGallery({ product }) {
  return (
    <div>
      <div className="relative rounded-2xl aspect-square flex items-center justify-center bg-slate-50 border border-slate-200 mb-3 overflow-hidden">
        <PriceTag label={product.off} />
        <img src={product.image} alt={product.title} className="w-full h-full object-cover rounded-2xl" />
      </div>
      <div className="flex gap-2">
        {[0, 1, 2, 3].map((i) => (
          <div
            key={i}
            className={`w-16 h-16 rounded-lg flex items-center justify-center bg-slate-50 border-2 overflow-hidden ${i === 0 ? "border-teal-500" : "border-slate-200"}`}
          >
            <img src={product.image} alt={product.title} className="w-full h-full object-cover rounded-lg" />
          </div>
        ))}
      </div>
    </div>
  );
}
