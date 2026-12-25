/** Shared India salaried tax estimate (mirrors in-browser IndiaTax). */
import {
  CESS_RATE,
  NEW_REGIME_SLABS,
  OLD_REGIME_SLABS,
  REBATE_87A_NEW_TAXABLE_MAX,
  REBATE_87A_OLD_CAP,
  REBATE_87A_OLD_TAXABLE_MAX,
  STD_DED_NEW,
  STD_DED_OLD,
} from "./india-tax-fy.mjs";

function slabTax(taxable, slabs) {
  if (taxable <= 0) return 0;
  let tax = 0;
  let lower = 0;
  for (const [upper, rate] of slabs) {
    if (taxable <= lower) break;
    tax += (Math.min(taxable, upper) - lower) * rate;
    lower = upper;
    if (taxable <= upper) break;
  }
  return tax;
}

function rebate87A(tax, incomeForRebate, regime) {
  if (regime === "new") {
    if (incomeForRebate <= REBATE_87A_NEW_TAXABLE_MAX) return tax;
    const cap = Math.max(0, incomeForRebate - REBATE_87A_NEW_TAXABLE_MAX);
    return tax > cap ? tax - cap : 0;
  }
  if (incomeForRebate <= REBATE_87A_OLD_TAXABLE_MAX) return Math.min(tax, REBATE_87A_OLD_CAP);
  return 0;
}

export function calcRegime(gross, regime, ded = {}) {
  const std = regime === "new" ? STD_DED_NEW : STD_DED_OLD;
  let taxable = gross - std;
  if (regime === "old") {
    taxable -=
      Math.min(Math.max(ded.c80c ?? 0, 0), 150000) +
      Math.min(Math.max(ded.nps ?? 0, 0), 50000) +
      Math.max(ded.d80d ?? 0, 0) +
      Math.max(ded.hra ?? 0, 0) +
      Math.max(ded.other ?? 0, 0);
  }
  taxable = Math.max(0, taxable);
  const slabs = regime === "new" ? NEW_REGIME_SLABS : OLD_REGIME_SLABS;
  const raw = slabTax(taxable, slabs);
  const reb = rebate87A(raw, taxable, regime);
  const afterReb = Math.max(0, raw - reb);
  const total = afterReb + afterReb * CESS_RATE;
  return { taxable, raw, reb, afterReb, total, cessAmt: afterReb * CESS_RATE };
}

export const METRO_SALARY_DEDUCTIONS = {
  c80c: 150000,
  nps: 0,
  d80d: 25000,
  hra: 120000,
  other: 0,
};

export function lpaVerdictLine(gross, ded = METRO_SALARY_DEDUCTIONS) {
  const neu = calcRegime(gross, "new", ded);
  const old = calcRegime(gross, "old", ded);
  const saveNew = old.total - neu.total;
  const lpa = (gross / 100000).toFixed(2).replace(/\.00$/, "");
  const fmt = (n) => `₹${Math.round(n).toLocaleString("en-IN")}`;
  if (Math.abs(saveNew) < 1) {
    return `At ₹${lpa} LPA gross with typical metro 80C/HRA/80D defaults, new and old regimes estimate about ${fmt(neu.total)} tax each for FY 2026–27.`;
  }
  if (saveNew > 0) {
    return `At ₹${lpa} LPA gross, the new regime estimates ${fmt(neu.total)} tax vs ${fmt(old.total)} in the old regime—you save about ${fmt(saveNew)} annually with new.`;
  }
  return `At ₹${lpa} LPA gross, the old regime estimates ${fmt(old.total)} tax vs ${fmt(neu.total)} in the new regime—you save about ${fmt(-saveNew)} annually with old.`;
}

const fmtInr = (n) => `₹${Math.round(n).toLocaleString("en-IN")}`;

/**
 * Minimum 80C + HRA (80C capped at ₹1.5L) so old-regime tax ≤ new-regime tax.
 * 80D/NPS/other are held at `fixed` (defaults: 80D ₹25k).
 */
export function oldRegimeBreakeven(gross, fixed = { d80d: 25000, nps: 0, other: 0 }) {
  const neu = calcRegime(gross, "new", {});
  const evalExtra = (extra) => {
    const c80c = Math.min(Math.max(extra, 0), 150000);
    const hra = Math.max(0, extra - 150000);
    return calcRegime(gross, "old", { ...fixed, c80c, hra });
  };
  const maxExtra = Math.max(0, gross - STD_DED_OLD);
  if (evalExtra(maxExtra).total > neu.total + 1) {
    return { possible: false, needed80c: null, neededHra: null, extra: null, neu, oldAtMax: evalExtra(maxExtra) };
  }
  let lo = 0;
  let hi = maxExtra;
  for (let i = 0; i < 40; i++) {
    const mid = (lo + hi) / 2;
    if (evalExtra(mid).total <= neu.total) hi = mid;
    else lo = mid;
  }
  const extra = Math.ceil(hi - 0.01); // the search ends a hair above the exact amount
  const c80c = Math.min(extra, 150000);
  const hra = Math.max(0, extra - 150000);
  return { possible: true, needed80c: c80c, neededHra: hra, extra, neu, old: evalExtra(extra) };
}

export function breakevenLine(gross, fixed) {
  const b = oldRegimeBreakeven(gross, fixed);
  if (!b.possible) {
    return `Old regime cannot beat new at this salary even with very large 80C/HRA—new tax is ${fmtInr(b.neu.total)} while old at max modelled deductions is still ${fmtInr(b.oldAtMax.total)}.`;
  }
  if (b.extra <= 0) {
    return `Old regime already matches or beats new with ₹0 extra 80C/HRA (80D held at ₹25,000).`;
  }
  const hraPart = b.neededHra > 0 ? ` plus about ${fmtInr(b.neededHra)} HRA exemption` : "";
  return `For old regime to break even with new (tax ${fmtInr(b.neu.total)}), you need about ${fmtInr(b.needed80c)} of 80C${hraPart} (80D ₹25,000 held constant).`;
}

/** Worked 87A marginal-relief row around the ₹12L taxable (₹12.75L gross) cliff. */
export function marginalReliefRow(gross) {
  const neu = calcRegime(gross, "new", {});
  const taxable = neu.taxable;
  const excess = Math.max(0, taxable - REBATE_87A_NEW_TAXABLE_MAX);
  return {
    gross,
    taxable,
    tax: neu.total,
    excessOver12L: excess,
    reliefApplies: taxable > REBATE_87A_NEW_TAXABLE_MAX && neu.reb > 0,
  };
}