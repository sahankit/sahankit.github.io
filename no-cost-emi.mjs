/** True cost of India “no-cost EMI”: GST on interest + processing fee. */

export const GST_RATE = 0.18;

function monthlyRate(annualPct) {
  return annualPct / 100 / 12;
}

function presentValueOfAnnuity(emi, i, n) {
  if (n <= 0) return 0;
  if (i === 0) return emi * n;
  return (emi * (1 - Math.pow(1 + i, -n))) / i;
}

/**
 * No-cost EMI: you still pay cash price P as n equal EMIs. The lender finances a
 * smaller principal (present value of those EMIs at the bank rate). Interest is
 * the gap; GST @ 18% is charged on that interest, plus GST on processing fee.
 */
export function noCostEmiCost({
  price,
  months,
  annualRate,
  processingFee = 0,
  gstRate = GST_RATE,
}) {
  const n = Math.round(months);
  if (!(price > 0) || !(n >= 1) || !(annualRate >= 0)) {
    throw new Error("Invalid no-cost EMI inputs");
  }
  const i = monthlyRate(annualRate);
  const emi = price / n;
  const financed = presentValueOfAnnuity(emi, i, n);
  const interest = Math.max(0, price - financed);
  const gstInterest = interest * gstRate;
  const gstFee = Math.max(0, processingFee) * gstRate;
  const extra = gstInterest + Math.max(0, processingFee) + gstFee;
  const totalPaid = price + extra;
  const simpleApr = financed > 0 ? (extra / financed) * (12 / n) * 100 : 0;
  return {
    emi,
    financed,
    merchantDiscount: interest,
    interest,
    gstInterest,
    processingFee: Math.max(0, processingFee),
    gstFee,
    extra,
    totalPaid,
    effectiveApr: simpleApr,
    gstRate,
  };
}
