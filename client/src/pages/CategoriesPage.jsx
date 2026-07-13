import { useState, useEffect } from "react";
import { ChevronLeft } from "lucide-react";
import { api } from "../services/api";

export default function CategoriesPage({ searchQuery, onSelectCategory, onBack }) {
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    async function loadCategories() {
      try {
        const data = await api.getCategories();
        if (active) setCategories(data);
      } catch (err) {
        console.error(err);
      } finally {
        if (active) setLoading(false);
      }
    }
    loadCategories();
    return () => { active = false; };
  }, []);

  const filtered = categories.filter((c) =>
    c.label.toLowerCase().includes(searchQuery.toLowerCase())
  );

  if (loading) {
    return (
      <section className="px-4 sm:px-8 py-8 flex flex-col items-center justify-center min-h-[30vh]">
        <div className="animate-spin rounded-full h-8 w-8 border-2 border-slate-200 border-t-teal-500 mb-3"></div>
        <p className="text-xs text-slate-500 font-semibold uppercase tracking-wider">Loading categories...</p>
      </section>
    );
  }

  return (
    <section className="px-4 sm:px-8 py-8">
      <button onClick={onBack} className="flex items-center gap-1 text-sm text-slate-600 font-medium mb-5">
        <ChevronLeft size={16} /> Back to home
      </button>
      <h2 className="font-display font-bold text-2xl text-slate-800 mb-1">Shop by category</h2>
      <p className="text-sm text-slate-500 mb-6">Pick a stall to see what's trending inside it.</p>

      {filtered.length === 0 ? (
        <p className="text-sm text-slate-500">No categories match "{searchQuery}".</p>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-6 gap-4">
          {filtered.map(({ label, icon: Icon }) => (
            <button
              key={label}
              onClick={() => onSelectCategory(label)}
              className="flex flex-col items-center gap-3 bg-white border border-slate-200 rounded-xl p-5 hover:-translate-y-1 hover:shadow-md hover:border-slate-300 transition-all"
            >
              <div className="w-14 h-14 rounded-full flex items-center justify-center bg-slate-50 border border-slate-200/60">
                <Icon size={24} className="text-teal-600" />
              </div>
              <span className="text-sm font-semibold text-slate-700">{label}</span>
            </button>
          ))}
        </div>
      )}
    </section>
  );
}
