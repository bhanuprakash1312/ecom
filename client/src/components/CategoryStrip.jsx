import { LayoutGrid } from "lucide-react";

export default function CategoryStrip({ categories = [], selectedCategory, onSelectCategory, onViewAll }) {
  return (
    <div className="bg-white border-b border-slate-200 px-4 sm:px-8 py-4 flex gap-4 sm:gap-6 overflow-x-auto">
      {categories.slice(0, 8).map(({ label, icon: Icon }) => (
        <button
          key={label}
          onClick={() => onSelectCategory(label)}
          className="flex flex-col items-center gap-2 flex-shrink-0 w-16 sm:w-20 text-center cursor-pointer group"
        >
          <div
            className={`w-13 h-13 sm:w-16 sm:h-16 rounded-full flex items-center justify-center hover:-translate-y-0.5 transition-all border ${
              selectedCategory === label
                ? "bg-teal-500 border-teal-500 shadow-md text-white scale-105"
                : "bg-slate-50 border-slate-200 text-slate-500 group-hover:border-teal-200 group-hover:text-teal-600"
            }`}
          >
            <Icon size={22} className={selectedCategory === label ? "text-white" : "text-teal-600"} />
          </div>
          <span className="text-[11px] sm:text-xs font-semibold text-slate-700">{label}</span>
        </button>
      ))}
      <button
        onClick={onViewAll}
        className="flex flex-col items-center gap-2 flex-shrink-0 w-16 sm:w-20 text-center cursor-pointer group"
      >
        <div className="w-13 h-13 sm:w-16 sm:h-16 rounded-full flex items-center justify-center bg-slate-50 border border-slate-200 hover:-translate-y-0.5 transition-all group-hover:border-teal-200">
          <LayoutGrid size={22} className="text-teal-600" />
        </div>
        <span className="text-[11px] sm:text-xs font-semibold text-slate-700">View All</span>
      </button>
    </div>
  );
}
