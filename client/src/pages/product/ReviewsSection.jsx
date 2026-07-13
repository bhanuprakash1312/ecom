import { useState } from "react";
import { Star, ThumbsUp } from "lucide-react";
import Stars from "../../components/Stars";
import { getBreakdown } from "../../utils/helpers";

export default function ReviewsSection({ product }) {
  const [helpfulVotes, setHelpfulVotes] = useState({});

  function toggleHelpful(key) {
    setHelpfulVotes((prev) => ({ ...prev, [key]: !prev[key] }));
  }

  return (
    <div id="reviews" className="mt-10 max-w-3xl">
      <h2 className="font-display font-bold text-xl text-slate-800 mb-4">Ratings & Reviews</h2>
      <div className="bg-white border border-slate-200 rounded-xl p-5 flex flex-col sm:flex-row gap-6 mb-5">
        <div className="flex flex-col items-center justify-center sm:border-r sm:border-slate-200 sm:pr-6">
          <span className="font-display font-bold text-3xl text-slate-800">{product.rating}.0</span>
          <Stars count={product.rating} size={15} />
          <span className="text-xs text-slate-400 mt-1">{product.reviews} ratings</span>
        </div>
        <div className="flex-1 space-y-1.5">
          {getBreakdown(product.rating).map(([star, pct]) => (
            <div key={star} className="flex items-center gap-2 text-xs text-slate-500">
              <span className="w-3">{star}</span>
              <Star size={11} className="fill-amber-400 text-amber-400" />
              <div className="flex-1 h-2 bg-slate-100 rounded-full overflow-hidden">
                <div className="h-full bg-amber-400" style={{ width: `${pct}%` }} />
              </div>
              <span className="w-8 text-right">{pct}%</span>
            </div>
          ))}
        </div>
      </div>

      <div className="space-y-3">
        {product.reviewsList.map((r, i) => {
          const key = `${product.title}-${i}`;
          const voted = !!helpfulVotes[key];
          return (
            <div key={i} className="bg-white border border-slate-200 rounded-xl p-4">
              <div className="flex items-center justify-between mb-1">
                <span className="text-sm font-semibold text-slate-800">{r.name}</span>
                <span className="text-xs text-slate-400">{r.date}</span>
              </div>
              <Stars count={r.rating} size={12} />
              <p className="text-sm text-slate-600 mt-2 mb-3">{r.comment}</p>
              <button
                onClick={() => toggleHelpful(key)}
                className={`flex items-center gap-1.5 text-xs font-medium ${voted ? "text-teal-600" : "text-slate-400"}`}
              >
                <ThumbsUp size={13} className={voted ? "fill-teal-600" : ""} />
                Helpful ({r.helpful + (voted ? 1 : 0)})
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
}
