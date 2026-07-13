export default function Hero() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 px-4 sm:px-8 py-4">
      <div className="md:col-span-2 rounded-2xl p-6 sm:p-9 min-h-[150px] sm:min-h-[220px] flex flex-col justify-center bg-teal-500 text-white relative overflow-hidden">
        <h2 className="font-display font-extrabold text-2xl sm:text-4xl leading-tight max-w-[10ch]">
          The Big Everyday Sale
        </h2>
        <p className="mt-2 text-sm sm:text-base opacity-90 max-w-[28ch]">
          Up to 70% off across electronics, fashion & home — new stalls added daily.
        </p>
        <a href="#" className="mt-4 sm:mt-5 inline-block w-fit bg-white text-teal-600 font-bold text-sm px-5 py-2.5 rounded-lg hover:bg-slate-50 transition-colors">
          Shop the sale
        </a>
      </div>
      <div className="rounded-2xl p-6 sm:p-9 min-h-[150px] sm:min-h-[220px] flex flex-col justify-center bg-slate-50 border border-slate-200 text-slate-850 relative overflow-hidden">
        <h2 className="font-display font-extrabold text-xl sm:text-2xl text-slate-800 leading-tight max-w-[9ch]">
          Free delivery this week
        </h2>
        <p className="mt-2 text-sm text-slate-600 opacity-90 max-w-[24ch]">
          On every order above ₹399, no minimum for members.
        </p>
        <a href="#" className="mt-4 inline-block w-fit bg-teal-500 hover:bg-teal-600 text-white font-bold text-sm px-5 py-2.5 rounded-lg transition-colors">
          Learn more
        </a>
      </div>
    </div>
  );
}
