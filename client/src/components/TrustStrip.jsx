import { Truck, Banknote, RotateCcw, ShieldCheck } from "lucide-react";

const ITEMS = [
  [Truck, "Free Delivery", "On orders above ₹399"],
  [Banknote, "Cash on Delivery", "Pay when it arrives"],
  [RotateCcw, "7-Day Returns", "No questions asked"],
  [ShieldCheck, "Secure Payments", "100% protected checkout"],
];

export default function TrustStrip() {
  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-px bg-slate-200 border border-slate-200 rounded-xl overflow-hidden mx-4 sm:mx-8 mb-6">
      {ITEMS.map(([Icon, title, desc]) => (
        <div key={title} className="bg-white p-4 text-center">
          <Icon size={22} className="mx-auto mb-2 text-teal-600" />
          <h5 className="text-sm font-semibold text-slate-800">{title}</h5>
          <p className="text-xs text-slate-500">{desc}</p>
        </div>
      ))}
    </div>
  );
}
