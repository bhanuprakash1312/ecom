import { useState, useEffect } from "react";
import { pad } from "../utils/helpers";

// Self-contained countdown — owns its own tick interval so parent
// components don't re-render every second.
export default function DealTimer() {
  const [remaining, setRemaining] = useState(6 * 3600 + 42 * 60 + 15);

  useEffect(() => {
    const id = setInterval(() => setRemaining((r) => (r <= 0 ? 6 * 3600 : r - 1)), 1000);
    return () => clearInterval(id);
  }, []);

  const hh = Math.floor(remaining / 3600);
  const mm = Math.floor((remaining % 3600) / 60);
  const ss = remaining % 60;

  return (
    <div className="px-4 sm:px-8 py-2">
      <div className="bg-teal-500 text-white rounded-2xl px-5 sm:px-8 py-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <h3 className="font-display font-bold text-lg">Deal of the Day</h3>
        <div className="flex gap-2 font-mono">
          {[["HRS", hh], ["MIN", mm], ["SEC", ss]].map(([label, val]) => (
            <div key={label} className="bg-white/20 rounded-md px-3 py-2 text-center min-w-[52px]">
              <div className="font-semibold text-sm sm:text-base">{pad(val)}</div>
              <div className="text-[10px] text-white/80">{label}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
