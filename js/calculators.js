export function toggleGstRows(supplyNature) {
  const intraRows = document.getElementById("gst-intra-rows");
  const interRow = document.getElementById("gst-inter-row");
  if (!intraRows || !interRow) return;

  const isInter = supplyNature === "inter";
  intraRows.classList.toggle("hidden", isInter);
  interRow.classList.toggle("hidden", !isInter);
}

// FY 2025-26 (AY 2026-27) New Regime: 87A rebate up to ₹12L taxable (₹12.75L gross w/ ₹75k std deduction)
export function calcNewRegimeTax(grossIncome, isSalaried = true) {
  const taxable = Math.max(0, grossIncome - (isSalaried ? 75000 : 0));
  if (taxable <= 1200000) return 0;

  let tax = 0;
  let rem = taxable;
  for (const [width, rate] of [
    [400000, 0],
    [400000, 0.05],
    [400000, 0.10],
    [400000, 0.15],
    [400000, 0.20],
    [Infinity, 0.30],
  ]) {
    const part = Math.min(rem, width);
    tax += part * rate;
    rem -= part;
    if (rem <= 0) break;
  }
  return Math.round(tax * 1.04);
}
