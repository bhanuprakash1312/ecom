export default function PriceTag({ label }) {
  return (
    <span className="absolute -top-2 left-3 -rotate-6 bg-teal-500 text-white rounded px-2 py-0.5 text-[10px] font-mono font-semibold shadow-sm border border-teal-600">
      {label}
    </span>
  );
}
