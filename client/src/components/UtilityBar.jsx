export default function UtilityBar() {
  return (
    <div className="bg-slate-50 text-slate-600 text-xs px-4 sm:px-8 py-1.5 flex flex-wrap justify-between gap-2 border-b border-slate-200">
      <span>Deliver to <strong className="text-slate-800">Bengaluru 560001</strong></span>
      <div className="hidden sm:flex gap-4">
        <a href="#" className="hover:text-teal-600">Track Order</a>
        <a href="#" className="hover:text-teal-600">Sell on Mela</a>
        <a href="#" className="hover:text-teal-600">Get the App</a>
        <a href="#" className="hover:text-teal-600">Help</a>
      </div>
    </div>
  );
}
