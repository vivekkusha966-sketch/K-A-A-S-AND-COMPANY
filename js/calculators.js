document.addEventListener("DOMContentLoaded", () => {
  const formatINR = (num, decimals = 2) =>
    "₹" +
    Number(num).toLocaleString("en-IN", {
      minimumFractionDigits: decimals,
      maximumFractionDigits: decimals,
    });

  // ---------------- GST CALCULATOR ----------------
  const gstAmount = document.getElementById("gstAmount");
  const gstRate = document.getElementById("gstRate");
  const gstMode = document.getElementById("gstMode");
  const gstSupplyType = document.getElementById("gstSupplyType");

  const rowCgst = document.getElementById("rowCgst");
  const rowSgst = document.getElementById("rowSgst");
  const rowIgst = document.getElementById("rowIgst");

  function calculateGST() {
    const amount = parseFloat(gstAmount.value) || 0;
    const rate = parseFloat(gstRate.value) || 0;
    const mode = gstMode.value;
    const supply = gstSupplyType.value;

    let base = 0;
    let totalGst = 0;
    let total = 0;

    if (mode === "exclusive") {
      base = amount;
      totalGst = (base * rate) / 100;
      total = base + totalGst;
    } else {
      total = amount;
      base = total / (1 + rate / 100);
      totalGst = total - base;
    }

    document.getElementById("gstBaseOut").textContent = formatINR(base);
    document.getElementById("gstTotalOut").textContent = formatINR(total);

    if (supply === "intra") {
      rowCgst.classList.remove("hidden");
      rowSgst.classList.remove("hidden");
      rowIgst.classList.add("hidden");
      document.getElementById("gstCgstOut").textContent = formatINR(totalGst / 2);
      document.getElementById("gstSgstOut").textContent = formatINR(totalGst / 2);
    } else {
      rowCgst.classList.add("hidden");
      rowSgst.classList.add("hidden");
      rowIgst.classList.remove("hidden");
      document.getElementById("gstIgstOut").textContent = formatINR(totalGst);
    }
  }

  [gstAmount, gstRate, gstMode, gstSupplyType].forEach((el) => {
    if (el) el.addEventListener("input", calculateGST);
  });

  // -------- INCOME TAX CALCULATOR (FY 2025-26 / AY 2026-27 NEW REGIME) --------
  const grossIncomeEl = document.getElementById("grossIncome");
  const isSalariedEl = document.getElementById("isSalaried");

  function calculateIncomeTax() {
    const gross = Math.max(0, parseFloat(grossIncomeEl.value) || 0);
    const stdDeduction = isSalariedEl.checked ? 75000 : 0;
    const taxable = Math.max(0, gross - stdDeduction);

    // FY 2025-26 New Regime Slabs
    let slabTax = 0;
    const slabs = [
      { limit: 400000, rate: 0 },
      { limit: 800000, rate: 0.05 },
      { limit: 1200000, rate: 0.1 },
      { limit: 1600000, rate: 0.15 },
      { limit: 2000000, rate: 0.2 },
      { limit: 2400000, rate: 0.25 },
      { limit: Infinity, rate: 0.3 },
    ];

    let prevLimit = 0;
    for (const slab of slabs) {
      if (taxable > prevLimit) {
        const chunk = Math.min(taxable, slab.limit) - prevLimit;
        slabTax += chunk * slab.rate;
        prevLimit = slab.limit;
      } else {
        break;
      }
    }

    // Section 87A Rebate (up to ₹12,00,000 taxable income) + Marginal Relief
    let relief = 0;
    if (taxable <= 1200000) {
      relief = slabTax;
    } else {
      const excessIncome = taxable - 1200000;
      if (slabTax > excessIncome) {
        relief = slabTax - excessIncome;
      }
    }

    const taxAfterRelief = Math.max(0, slabTax - relief);
    const cess = taxAfterRelief * 0.04;
    const totalTax = Math.round(taxAfterRelief + cess);

    document.getElementById("taxableIncomeOut").textContent = formatINR(taxable, 0);
    document.getElementById("slabTaxOut").textContent = formatINR(Math.round(slabTax), 0);
    document.getElementById("rebateOut").textContent = "- " + formatINR(Math.round(relief), 0);
    document.getElementById("cessOut").textContent = formatINR(Math.round(cess), 0);
    document.getElementById("totalTaxOut").textContent = formatINR(totalTax, 0);
  }

  [grossIncomeEl, isSalariedEl].forEach((el) => {
    if (el) el.addEventListener("input", calculateIncomeTax);
  });

  // Initial calculations on load
  calculateGST();
  calculateIncomeTax();
});
