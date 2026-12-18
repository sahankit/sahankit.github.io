/** SEO for batch 59 — labour code salary impact, gold jewellery price (India). */

import { calcRegime } from "./india-tax-calc.mjs";

const inr = (n, d = 0) =>
  (n < 0 ? "−₹" : "₹") +
  Math.abs(n).toLocaleString("en-IN", { minimumFractionDigits: d, maximumFractionDigits: d });
const signed = (n) => (Math.round(n) > 0 ? "+" : "") + inr(Math.round(n));

/* ---------- Labour codes: 50% wage rule (mirrors the in-page calculator) ---------- */
const GRAT = 15 / 26 / 12; // ≈ 4.81% of wages
const PF_CEILING_YEAR = 25000 * 12; // S.O. 5109(E), w.e.f. 17 Sep 2026
const PT = 2500;
const pfOf = (w, capped) => 0.12 * (capped ? Math.min(w, PF_CEILING_YEAR) : w);
function structure(ctc, w, capped, gratIn) {
  const pf = pfOf(w, capped);
  const gr = w * GRAT;
  const gross = ctc - pf - (gratIn ? gr : 0);
  const tax = calcRegime(Math.max(0, gross), "new").total;
  return { w, pf, gr, gross, tax, inhand: gross - pf - PT - tax };
}
function labourCode(ctc, basicPct, capped = false, gratIn = true) {
  const basic = (ctc * basicPct) / 100;
  const before = structure(ctc, basic, capped, gratIn);
  let w = basic;
  for (let i = 0; i < 100; i++) {
    w = Math.max(basic, 0.5 * (ctc - pfOf(w, capped) - (gratIn ? w * GRAT : 0)));
  }
  const after = structure(ctc, w, capped, gratIn);
  return {
    before,
    after,
    dIn: (after.inhand - before.inhand) / 12,
    dRet: 2 * (after.pf - before.pf) + (after.gr - before.gr),
  };
}
const lcRows = [600000, 900000, 1200000, 1800000, 2500000, 4000000].map((ctc) => {
  const r = labourCode(ctc, 30);
  return [
    inr(ctc),
    `${inr(r.before.w / 12)} → ${inr(r.after.w / 12)}`,
    inr(r.before.inhand / 12),
    inr(r.after.inhand / 12),
    signed(r.dIn),
    signed(r.dRet),
  ];
});
const LC12 = labourCode(1200000, 30);
const LC12CAP = labourCode(1200000, 30, true);
const pfRows = [15000, 20000, 25000, 35000, 50000, 75000].map((m) => [
  inr(m),
  inr(0.12 * m),
  inr(0.12 * Math.min(m, 25000)),
  inr(0.12 * Math.min(m, 15000)),
]);

/* ---------- Gold jewellery ---------- */
const SAMPLE_24K = 130000; // ₹ per 10 g, illustrative (roughly the December 2026 level)
const PURITY = [
  ["24K", 1, "99.9%", "999"],
  ["22K", 0.916, "91.6%", "916"],
  ["18K", 0.75, "75%", "750"],
  ["14K", 0.585, "58.5%", "585"],
];
const goldRows = PURITY.map(([k, f]) => {
  const perG = (SAMPLE_24K / 10) * f;
  const piece = perG * 10;
  const withMk = piece * 1.12 * 1.03;
  return [k, inr(perG), inr(piece), inr(withMk)];
});
// Worked example: 10 g of 22K at ₹1,00,000 per 10 g (24K), 12% making.
const EX_GOLD = 10 * 10000 * 0.916;
const EX_MK = EX_GOLD * 0.12;
const EX_GST = (EX_GOLD + EX_MK) * 0.03;
const EX_TOTAL = EX_GOLD + EX_MK + EX_GST;

export const batch59PageSeo = {
  "labour-code-salary-calculator.html": {
    metaTitle: "Labour Code Salary Calculator 2026 — New In-Hand Pay",
    metaDescription:
      "See how the new labour codes' 50% wage rule changes your basic, PF, gratuity and monthly in-hand salary. Free calculator with the ₹25,000 EPF wage ceiling.",
    keywords:
      "labour code salary calculator, new labour code in hand salary calculator, 50% basic salary rule calculator, new wage code salary calculator, labour code take home salary, basic salary 50 percent of ctc, new labour code pf calculation, labour code gratuity calculator",
    sitemapPriority: "0.92",
    directAnswer: `Under the Code on Wages, allowances excluded from "wages" (HRA, conveyance, bonus, overtime and similar) cannot exceed 50% of your pay, so basic + DA must be at least about half. On a ₹12 lakh CTC with basic at 30%, wages rise from ${inr(LC12.before.w / 12)} to about ${inr(LC12.after.w / 12)} a month: monthly in-hand ${LC12.dIn < 0 ? "falls by about " + inr(Math.round(-LC12.dIn)) : "changes by " + signed(LC12.dIn)}, while PF and gratuity add ${inr(Math.round(LC12.dRet))} a year to your retirement savings.`,
    related: [
      { href: "/ctc-to-in-hand-calculator/", label: "CTC to in-hand calculator" },
      { href: "/salary-calculator/", label: "Salary calculator" },
      { href: "/epf-calculator/", label: "EPF calculator" },
      { href: "/gratuity-calculator/", label: "Gratuity calculator" },
      { href: "/income-tax-calculator/", label: "Income tax calculator (FY 2026–27)" },
      { href: "/professional-tax-calculator/", label: "Professional tax calculator" },
    ],
    sections: [
      {
        h2: "What the 50% wage rule means for your salary",
        paragraphs: [
          "India's four labour codes (the Code on Wages, the Industrial Relations Code, the Code on Social Security and the OSH Code) were brought into force on <strong>21 November 2025</strong> through central notifications S.O. 5319(E) to 5322(E), replacing 29 older labour laws. Central and state rules have been notified in stages since then, so employers are moving salary structures at different times. Check the date your employer applies the new definition from.",
          "The change that affects payslips is the single definition of <strong>wages</strong> in section 2(y) of the Code on Wages. Wages mean basic pay, dearness allowance (DA) and retaining allowance. A list of payments is excluded, but the first proviso caps those exclusions at <strong>50% of total remuneration</strong>; any excess is added back to wages. Because PF and gratuity are calculated on wages, a low-basic structure now costs more in contributions.",
          "Items excluded from wages, up to the 50% limit, include:",
        ],
        list: [
          "House rent allowance (HRA) and conveyance or travel concessions",
          "Overtime allowance, commission and statutory bonus not part of the regular pay",
          "Employer contributions to PF, NPS or any pension fund, and interest on them",
          "Gratuity or retrenchment compensation paid when employment ends",
          "The value of housing, electricity, water, medical attendance and similar amenities",
        ],
      },
      {
        h2: "In-hand salary before and after: worked examples",
        paragraphs: [
          `Each row assumes basic + DA is 30% of CTC today, PF at 12% of full basic, gratuity included in CTC, professional tax of ${inr(PT)} a year and the FY 2026–27 new tax regime. Wages are raised until they reach half of gross pay (CTC minus employer PF and gratuity). The calculator above takes the cautious view that every allowance other than basic + DA counts toward the 50% limit; some employers treat special allowance as wages, which would mean a smaller change.`,
        ],
        table: {
          headers: ["Annual CTC", "Basic + DA per month (now → after)", "In-hand now / month", "In-hand after / month", "Change / month", "Extra PF + gratuity / year"],
          rows: lcRows,
        },
      },
      {
        h2: "PF on full basic or on the ₹25,000 wage ceiling",
        paragraphs: [
          "The EPF statutory wage ceiling was raised from ₹15,000 to <strong>₹25,000 a month</strong> from <strong>17 September 2026</strong> (Labour Ministry notification S.O. 5109(E) under the Code on Social Security). Employers that restrict PF to the ceiling now deduct at most <strong>₹3,000 a month</strong> from you and contribute the same on their side. Many larger employers instead deduct 12% of the full basic.",
          `If your PF is capped and your wages are already above ₹25,000 a month, the 50% rule does not change your PF at all; only the gratuity provision grows. On the same ₹12 lakh CTC with capped PF, in-hand changes by ${signed(LC12CAP.dIn)} a month instead of ${signed(LC12.dIn)}.`,
        ],
        table: {
          headers: ["Monthly wages", "Employee PF on full wages", "Capped at ₹25,000", "Old ₹15,000 cap"],
          rows: pfRows,
        },
      },
      {
        h2: "Gratuity: a bigger base, and one year for fixed-term staff",
        paragraphs: [
          "Gratuity is 15 days' wages for every completed year of service, using 26 working days a month: last monthly wages × 15/26 × years. Employers that include it in CTC set aside about <strong>4.81% of wages</strong> a year (15/26 ÷ 12). When wages rise under the 50% rule, the gratuity you eventually receive rises too.",
          "The Code on Social Security also lets <strong>fixed-term employees</strong> claim gratuity, on a pro-rata basis, after <strong>one year</strong> of service under the contract instead of five. Permanent employees still need five years of continuous service, except on death or disablement.",
        ],
      },
      {
        h2: "Why in-hand pay falls, and what you can do",
        paragraphs: [
          "Your CTC does not change, so higher PF and gratuity have to come out of the cash part of your pay. The money is not lost: employee and employer PF earn the declared EPF interest rate, and gratuity is paid when you leave. Employer PF up to 12% of wages is not taxed as salary unless total employer contributions to PF, NPS and superannuation exceed ₹7.5 lakh a year, so taxable salary usually falls slightly, which softens the drop.",
          "Under the new tax regime, professional tax and your own PF are not deductible, but employer NPS contributions under section 80CCD(2) are, up to 14% of basic + DA. If you would rather keep more cash each month, ask HR whether PF can be limited to the ₹25,000 ceiling, or compare restructured offers with the <a href=\"/ctc-to-in-hand-calculator/\">CTC to in-hand calculator</a>.",
        ],
      },
    ],
    faqs: [
      {
        q: "When do the new labour codes apply to my salary?",
        a: "The four codes came into force on 21 November 2025. Supporting central and state rules followed in stages, so each employer chooses when it moves salary structures. Your revised appointment or salary letter is the reliable date.",
      },
      {
        q: "Does the 50% rule mean basic must be 50% of CTC?",
        a: "Not exactly. The law says excluded payments such as HRA and conveyance cannot exceed half of total remuneration. Most employers read that as basic + DA (plus any allowance that counts as wages) being at least 50% of gross pay. Employer PF and gratuity inside CTC are usually left out of that comparison.",
      },
      {
        q: "Will my CTC go up under the labour codes?",
        a: "Usually not. Most employers keep CTC the same and reshuffle components, so higher PF and gratuity reduce the cash you receive each month. Some employers absorb the extra cost or pay gratuity on top of CTC.",
      },
      {
        q: "What is the new PF wage ceiling?",
        a: "₹25,000 a month from 17 September 2026 (S.O. 5109(E)), up from ₹15,000. If your employer caps PF at the ceiling, the maximum employee contribution is ₹3,000 a month. Contributions on full basic remain allowed.",
      },
      {
        q: "Is gratuity now payable after one year?",
        a: "For fixed-term employees, yes: they become eligible on a pro-rata basis after one year of service under the contract. Permanent employees still need five years of continuous service.",
      },
      {
        q: "Does this change my income tax?",
        a: "Slightly. Employer PF and the gratuity provision are not taxable salary, so when they rise your taxable income falls a little. The calculator applies FY 2026–27 new-regime slabs, the ₹75,000 standard deduction and the section 87A rebate.",
      },
    ],
  },

  "gold-jewellery-price-calculator.html": {
    metaTitle: "Gold Price Calculator India — 22K Jewellery, Making & GST",
    metaDescription:
      "Work out the real price of gold jewellery from today's 24K rate: 22K/18K purity, making charges, 3% GST, HUID hallmark fee and old gold exchange value.",
    keywords:
      "gold price calculator, gold jewellery price calculator, gold rate calculator, 22k gold price calculator, gold making charges calculator, gst on gold jewellery calculator, gold rate today 22 carat per gram, old gold exchange calculator, tola to gram",
    sitemapPriority: "0.92",
    directAnswer: `Jewellery price = weight × 24K rate per gram × purity (0.916 for 22K) + making charges + 3% GST on both + the hallmarking fee. For 10 g of 22K at ₹1,00,000 per 10 g (24K) with 12% making: gold ${inr(EX_GOLD)} + making ${inr(EX_MK)} + GST ${inr(EX_GST, 2)} = ${inr(EX_TOTAL, 2)} before hallmarking.`,
    related: [
      { href: "/gold-loan-calculator/", label: "Gold loan calculator" },
      { href: "/gst-calculator/", label: "GST calculator" },
      { href: "/capital-gains-tax-calculator/", label: "Capital gains tax calculator" },
      { href: "/ltcg-tax-calculator/", label: "LTCG tax calculator" },
      { href: "/income-tax-calculator/", label: "Income tax calculator" },
    ],
    sections: [
      {
        h2: "How jewellers price gold jewellery",
        paragraphs: [
          "Gold rates are quoted for 24 karat (999 fine) gold per 10 grams. A jewellery bill builds up from that rate in a fixed order, and the calculator follows the same steps:",
        ],
        list: [
          "<strong>Gold value</strong> = weight in grams × (24K rate ÷ 10) × purity factor. 22K uses 0.916, 18K 0.75 and 14K 0.585.",
          "<strong>Making charges</strong>: either a percentage of gold value (often 8%–25%, higher for intricate or handmade designs) or a flat amount per gram.",
          "<strong>Stones and other charges</strong>: stones, enamel or certification, usually priced separately from gold weight.",
          "<strong>GST at 3%</strong> on gold value, making and stones together.",
          "<strong>Hallmarking (HUID) fee</strong> per piece.",
          "Less the <strong>exchange value</strong> of any old gold you hand over.",
        ],
        ordered: true,
      },
      {
        h2: "22K, 18K and 14K gold rate per gram",
        paragraphs: [
          `Rates move every day and differ slightly by city, so treat this table as a pattern, not a quote. It uses an illustrative 24K rate of ${inr(SAMPLE_24K)} per 10 g; enter today's rate in the calculator for real figures. The last column adds 12% making and 3% GST to 10 g of each purity.`,
        ],
        table: {
          headers: ["Purity", "Per gram", "Per 10 g", "10 g jewellery with 12% making + GST"],
          rows: goldRows,
        },
      },
      {
        h2: "Gold purity chart and the BIS hallmark",
        paragraphs: [
          "Most Indian jewellery is 22K because pure gold is too soft to hold shape and stones; 18K and 14K are common for diamond and lightweight daily-wear pieces. Hallmarking is mandatory for gold jewellery sold in the districts notified by the government, and every hallmarked piece carries three marks: the <strong>BIS logo</strong>, the <strong>purity grade</strong> (for example 22K916) and a six-character alphanumeric <strong>HUID</strong>. You can check an HUID in the BIS CARE app before you pay.",
          "BIS raised the hallmarking fee jewellers pay to assaying centres from ₹45 to <strong>₹75 per article</strong> in September 2026 (minimum ₹200 per consignment). Jewellers usually pass this on, sometimes with 18% GST, so the calculator lets you change the amount.",
        ],
        table: {
          headers: ["Karat", "Gold content", "Fineness", "BIS grade mark"],
          rows: PURITY.map(([k, , pct, fine]) => [k, pct, fine, `${k}${fine}`]),
        },
      },
      {
        h2: "GST on gold jewellery: 3%, and where 5% applies",
        paragraphs: [
          "When a jeweller sells you finished jewellery, GST is <strong>3%</strong> on the full value, including making charges, whether the bill shows them separately or not. The 5% rate applies to <strong>job work</strong>: if you give your own gold to a karigar or jeweller to be made into jewellery, the making service is taxed at 5% and there is no GST on your own gold. When you exchange old gold, GST is normally charged on the entire new piece and the exchange value is then subtracted, which is how the calculator shows it.",
        ],
      },
      {
        h2: "Buying tips, gold investments and tax when you sell",
        paragraphs: [
          "Compare making charges, not just the gold rate; two shops with the same rate can differ by thousands of rupees on one necklace. Ask for gold and stone weights separately, confirm the exchange deduction before you hand over old jewellery, and keep the invoice: it records the price you paid for capital gains later.",
          "If you are buying only as an investment, gold ETFs and gold mutual funds avoid making charges and GST. No new Sovereign Gold Bonds have been issued since February 2024, though existing bonds still trade on stock exchanges.",
          "Selling physical gold or jewellery held for more than <strong>24 months</strong> gives long-term capital gains taxed at <strong>12.5% without indexation</strong> (plus surcharge and cess) for sales on or after 23 July 2024. Gains on gold held for 24 months or less are added to your income and taxed at slab rates. Listed gold ETFs become long-term after 12 months.",
        ],
      },
    ],
    faqs: [
      {
        q: "How is the 22K gold price calculated from the 24K rate?",
        a: "Multiply the 24K rate by 0.916 (22K is 91.6% pure). At ₹1,30,000 per 10 g for 24K, 22K gold is about ₹1,19,080 per 10 g or ₹11,908 per gram, before making charges and GST.",
      },
      {
        q: "Is GST on making charges 3% or 5%?",
        a: "When a jeweller sells you jewellery, making charges are part of the same sale and taxed at 3%. The 5% rate applies when you supply your own gold and pay only for job work.",
      },
      {
        q: "What is HUID on gold jewellery?",
        a: "HUID (Hallmark Unique Identification) is a six-character alphanumeric code given to each hallmarked piece. It links the item to its assaying centre and purity, and you can verify it in the BIS CARE app.",
      },
      {
        q: "How much do jewellers deduct when exchanging old gold?",
        a: "It varies. Many jewellers deduct nothing for their own hallmarked jewellery and 2%–10% for other old gold, often after testing purity. Always ask for the tested purity and the deduction rate in writing.",
      },
      {
        q: "How many grams are in a tola?",
        a: "One tola is 11.6638 grams, and one troy ounce, used for international gold prices, is 31.1035 grams. The calculator converts tola and ounce weights to grams before pricing.",
      },
      {
        q: "Why is the gold rate different in each city?",
        a: "Local demand, transport and dealer premiums make city rates differ by a few hundred rupees per 10 g. Always use the rate your jeweller quotes on the day of purchase.",
      },
    ],
  },
};
