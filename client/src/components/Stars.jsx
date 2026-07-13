import { Star } from "lucide-react";

export default function Stars({ count, size = 13 }) {
  return (
    <div className="flex items-center gap-0.5">
      {[0, 1, 2, 3, 4].map((i) => (
        <Star key={i} size={size} className={i < count ? "fill-amber-400 text-amber-400" : "text-slate-200"} />
      ))}
    </div>
  );
}
