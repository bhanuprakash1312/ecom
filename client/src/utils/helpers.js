export function pad(n) {
  return n.toString().padStart(2, "0");
}

export function computeOffers(price) {
  const instant = Math.min(Math.round(price * 0.1), 150);
  const emiMonthly = Math.round(price / 3);
  return [
    `10% instant discount up to ₹${instant} on Axis Bank Credit Cards`,
    `Flat ₹50 off on orders above ₹499 — code MELA50`,
    price >= 999
      ? `No Cost EMI from ₹${emiMonthly}/month on select cards`
      : `No Cost EMI available on orders above ₹999`,
  ];
}

export function getBreakdown(rating) {
  return rating >= 5
    ? [["5", 70], ["4", 20], ["3", 6], ["2", 3], ["1", 1]]
    : [["5", 45], ["4", 30], ["3", 15], ["2", 7], ["1", 3]];
}
