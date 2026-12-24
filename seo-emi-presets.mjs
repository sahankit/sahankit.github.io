/** Bank-specific home-loan EMI/prepayment landing pages. */

const BANKS = [
  {
    slug: "sbi",
    name: "SBI",
    rate: 8.0,
    file: "sbi-home-loan-emi-calculator.html",
    path: "/sbi-home-loan-emi-calculator/",
    keywords: "sbi home loan emi calculator, sbi housing loan emi, sbi home loan prepayment",
  },
  {
    slug: "hdfc",
    name: "HDFC",
    rate: 8.35,
    file: "hdfc-home-loan-emi-calculator.html",
    path: "/hdfc-home-loan-emi-calculator/",
    keywords: "hdfc home loan emi calculator, hdfc housing loan emi, hdfc home loan prepayment",
  },
  {
    slug: "icici",
    name: "ICICI",
    rate: 8.4,
    file: "icici-home-loan-emi-calculator.html",
    path: "/icici-home-loan-emi-calculator/",
    keywords: "icici home loan emi calculator, icici housing loan emi, icici home loan prepayment",
  },
];

function emi(P, annual, years) {
  const n = years * 12;
  const r = annual / 100 / 12;
  if (!r) return P / n;
  return (P * r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1);
}

const SAMPLE_PRINCIPAL = 5_000_000;
const SAMPLE_YEARS = 20;

export const BANK_EMI_PRESETS = BANKS.map((b) => {
  const monthly = emi(SAMPLE_PRINCIPAL, b.rate, SAMPLE_YEARS);
  const total = monthly * SAMPLE_YEARS * 12;
  const fmt = (n) => `₹${Math.round(n).toLocaleString("en-IN")}`;
  const qs = new URLSearchParams({
    p: String(SAMPLE_PRINCIPAL),
    r: String(b.rate),
    y: String(SAMPLE_YEARS),
  });
  const ppQs = new URLSearchParams({
    p: String(SAMPLE_PRINCIPAL),
    r: String(b.rate),
    n: String(SAMPLE_YEARS),
    pp: "200000",
    freq: "year",
  });
  return {
    ...b,
    principal: SAMPLE_PRINCIPAL,
    years: SAMPLE_YEARS,
    monthly,
    interest: total - SAMPLE_PRINCIPAL,
    total,
    h1: `${b.name} home loan EMI & prepayment calculator`,
    lead: `Illustrative ${b.name} floating rate ${b.rate.toFixed(2)}% p.a. on a ₹50 lakh, 20-year loan → EMI ${fmt(monthly)}. Confirm the live rate with ${b.name} before applying.`,
    metaTitle: `${b.name} Home Loan EMI & Prepayment Calculator — ${b.rate.toFixed(2)}% Preset`,
    metaDescription: `Estimate ${b.name} home loan EMI at an illustrative ${b.rate.toFixed(2)}% p.a., then open prepayment to see interest saved with a ₹2 lakh yearly part-payment. Not a bank quote.`,
    calcHref: `/home-loan-calculator/?${qs.toString()}`,
    prepayHref: `/home-loan-prepayment-calculator/?${ppQs.toString()}`,
    table: [
      ["Illustrative rate", `${b.rate.toFixed(2)}% p.a.`],
      ["Sample loan", `${fmt(SAMPLE_PRINCIPAL)} × ${SAMPLE_YEARS} years`],
      ["Monthly EMI", fmt(monthly)],
      ["Total interest", fmt(total - SAMPLE_PRINCIPAL)],
    ],
  };
});

const rupees = (n) => `₹${Math.round(n).toLocaleString("en-IN")}`;
const rateOf = (slug) => BANKS.find((b) => b.slug === slug).rate;
const interestOf = (P, rate, years) => emi(P, rate, years) * years * 12 - P;

/** Months to clear a loan when the EMI is `pay`. */
function monthsToClear(P, rate, pay) {
  const i = rate / 1200;
  return Math.ceil(-Math.log(1 - (P * i) / pay) / Math.log(1 + i));
}

// ₹40 lakh with 15 years left, moved from 9.10% to the illustrative ICICI rate.
const BT = { P: 4_000_000, years: 15, from: 9.1, cost: 25_000 };
const btSaving = emi(BT.P, BT.from, BT.years) - emi(BT.P, rateOf("icici"), BT.years);

const HDFC_EMI = emi(SAMPLE_PRINCIPAL, rateOf("hdfc"), SAMPLE_YEARS);
const HDFC_UP = rateOf("hdfc") + 0.5;
const hdfcMonths = monthsToClear(SAMPLE_PRINCIPAL, HDFC_UP, HDFC_EMI);

/** A different question on each bank page, so the pages are not copies of each other. */
const BANK_SECTIONS = {
  sbi: [
    {
      h2: `EMI by loan amount at ${rateOf("sbi").toFixed(2)}% for 20 years`,
      table: {
        headers: ["Loan", "EMI", "Total interest"],
        rows: [20, 30, 40, 50, 75, 100].map((l) => [
          l === 100 ? "₹1 crore" : `₹${l} lakh`,
          rupees(emi(l * 1e5, rateOf("sbi"), 20)),
          rupees(interestOf(l * 1e5, rateOf("sbi"), 20)),
        ]),
      },
    },
    {
      h2: "How much of the price can you borrow?",
      paragraphs: [
        "The Reserve Bank sets a limit for all banks. A home loan can cover up to 90% of the property value for loans up to ₹30 lakh, 80% for loans above ₹30 lakh and up to ₹75 lakh, and 75% above that.",
        `For a flat of ₹60 lakh, the most you can borrow is ₹48 lakh. You need ₹12 lakh of your own, and also money for stamp duty and registration. The EMI on ₹48 lakh is about ${rupees(emi(48e5, rateOf("sbi"), 20))}.`,
      ],
    },
  ],
  hdfc: [
    {
      h2: "What happens to the EMI when the rate changes",
      table: {
        headers: ["Rate", "EMI on ₹50 lakh, 20 years", `Change from ${rateOf("hdfc").toFixed(2)}%`],
        rows: [-0.5, -0.25, 0, 0.25, 0.5, 1].map((d) => {
          const e = emi(SAMPLE_PRINCIPAL, rateOf("hdfc") + d, SAMPLE_YEARS);
          const diff = Math.round(e) - Math.round(HDFC_EMI);
          return [`${(rateOf("hdfc") + d).toFixed(2)}%`, rupees(e), diff ? `${diff > 0 ? "+" : "−"}${rupees(Math.abs(diff))}` : "—"];
        }),
      },
    },
    {
      h2: "Keep the EMI or keep the end date?",
      paragraphs: [
        "Most new home loans follow the RBI repo rate. When it moves, the bank can change your EMI or the number of months.",
        `Suppose the rate rises by 0.50% at the start and you keep paying ${rupees(HDFC_EMI)}. The loan then takes about ${hdfcMonths} months and not 240. That is ${hdfcMonths - 240} more payments. If you can afford it, ask the bank to raise the EMI and keep the end date.`,
        "When rates fall, do the opposite. Keep the old EMI, and the loan ends sooner.",
      ],
    },
  ],
  icici: [
    {
      h2: `EMI by loan period at ${rateOf("icici").toFixed(2)}% on ₹50 lakh`,
      table: {
        headers: ["Period", "EMI", "Total interest"],
        rows: [10, 15, 20, 25, 30].map((y) => [
          `${y} years`,
          rupees(emi(SAMPLE_PRINCIPAL, rateOf("icici"), y)),
          rupees(interestOf(SAMPLE_PRINCIPAL, rateOf("icici"), y)),
        ]),
      },
      paragraphs: [
        `From 20 to 30 years the EMI falls by ${rupees(emi(SAMPLE_PRINCIPAL, rateOf("icici"), 20) - emi(SAMPLE_PRINCIPAL, rateOf("icici"), 30))}, but the interest grows by ${rupees(interestOf(SAMPLE_PRINCIPAL, rateOf("icici"), 30) - interestOf(SAMPLE_PRINCIPAL, rateOf("icici"), 20))}. A long period makes the loan easier each month and much more expensive in total.`,
      ],
    },
    {
      h2: "Is it worth moving a loan from another bank?",
      paragraphs: [
        `Say you owe ₹40 lakh, 15 years are left and you pay ${BT.from.toFixed(2)}%. At ${rateOf("icici").toFixed(2)}% the EMI is ${rupees(btSaving)} lower. If the move costs ${rupees(BT.cost)} in fees and legal charges, you get that back in about ${Math.ceil(BT.cost / btSaving)} months.`,
        "First ask your present bank for a lower rate. It often agrees for a small fee, and you avoid new paperwork. Do not start again with 20 years when you move, because the extra years can cost more than the lower rate saves.",
      ],
    },
  ],
};

const BANK_FAQS = {
  sbi: [
    {
      q: "Which costs are not in the EMI?",
      a: "The EMI covers the loan and its interest. Processing fee, GST on the fee, legal and valuation charges, insurance, stamp duty and registration are extra. Ask the bank for the full list in writing.",
    },
    {
      q: "Can I get a lower rate?",
      a: "The rate depends mainly on your credit score, the loan amount and the type of loan. A better score before you apply, or a woman as an applicant at some banks, can reduce it.",
    },
  ],
  hdfc: [
    {
      q: "Will I pay a penalty if I repay early?",
      a: "Not on a floating-rate home loan taken by an individual. The Reserve Bank does not allow banks to charge for early repayment on these. A fixed-rate loan can have a charge.",
    },
    {
      q: "How often can the rate change?",
      a: "A loan linked to the repo rate must be reset at least once every three months. Your sanction letter gives the dates and the margin that the bank adds.",
    },
  ],
  icici: [
    {
      q: "Is a 30-year loan a bad idea?",
      a: "Not if you use it with care. Take the longer period for a lower fixed payment and pay extra when you can. On a floating-rate loan to an individual there is no charge for this.",
    },
    {
      q: "How much EMI is safe?",
      a: "Many lenders want all your EMIs together to stay below about 40 to 50% of your take-home pay. A lower share leaves room for a rise in the rate.",
    },
  ],
};

const nocost = (price, months, annual, fee) => {
  const i = annual / 1200;
  const pay = price / months;
  const financed = (pay * (1 - (1 + i) ** -months)) / i;
  const interest = price - financed;
  const gst = interest * 0.18;
  return { interest, gst, extra: gst + fee * 1.18 };
};
const NC_PRICE = 49_999;
const NC_FEE = 199;

export const CREDIT_NOCOST_PRESET = {
  file: "credit-card-no-cost-emi-calculator.html",
  path: "/credit-card-no-cost-emi-calculator/",
  h1: "Credit card no-cost EMI — hidden GST & processing fee",
  lead: "No-cost EMI still attracts 18% GST on the interest component plus any processing fee. This page opens the true-cost calculator with typical card tenure presets.",
  metaTitle: "Credit Card No-Cost EMI Hidden Interest Calculator — GST on Interest",
  metaDescription:
    "See why Amazon/Flipkart no-cost EMI still costs extra: 18% GST on the bank interest plus processing fee. Effective APR vs cash price.",
  keywords: "no cost emi gst, credit card no cost emi hidden interest, no cost emi true cost india, gst on emi interest 18%",
  calcHref: "/no-cost-emi-calculator/?price=49999&months=6&annualRate=15&processingFee=199",
};

export const emiPresetPageSeo = Object.fromEntries([
  ...BANK_EMI_PRESETS.map((p) => [
    p.file,
    {
      metaTitle: p.metaTitle,
      metaDescription: p.metaDescription,
      keywords: p.keywords,
      sitemapPriority: "0.88",
      sitemapChangefreq: "weekly",
      directAnswer: p.lead,
      geoFormula: `EMI = P × r × (1+r)^n / ((1+r)^n − 1), where r is monthly rate and n is months. Example at ₹50 lakh, ${p.rate.toFixed(2)}%, 20 years: EMI ≈ ₹${Math.round(p.monthly).toLocaleString("en-IN")}. Rates are illustrative (Nov 2026) — not ${p.name}'s official quote.`,
      sections: [
        {
          h2: "Sample ₹50 lakh / 20-year schedule",
          table: { headers: ["Item", "Amount"], rows: p.table },
        },
        ...BANK_SECTIONS[p.slug],
        {
          h2: "Prepayment vs tenure",
          paragraphs: [
            `A ₹2 lakh yearly prepayment on this sample usually cuts years of interest. Open the <a href="${p.prepayHref}">prepayment calculator with ${p.name} rate filled</a> and compare reducing tenure vs reducing EMI.`,
          ],
        },
      ],
      faqs: [
        {
          q: `Is ${p.rate.toFixed(2)}% the official ${p.name} home loan rate?`,
          a: `No. It is a round number for search landing pages. ${p.name} prices floating rates by repo, CIBIL, and product. Use their sanction letter.`,
        },
        ...BANK_FAQS[p.slug],
      ],
      related: [
        { href: "/home-loan-calculator/", label: "Home loan EMI (any rate)" },
        { href: "/home-loan-prepayment-calculator/", label: "Home loan prepayment" },
        { href: "/no-cost-emi-calculator/", label: "No-cost EMI true cost" },
        { href: "/emi-calculator/", label: "Generic EMI calculator" },
      ],
    },
  ]),
  [
    CREDIT_NOCOST_PRESET.file,
    {
      metaTitle: CREDIT_NOCOST_PRESET.metaTitle,
      metaDescription: CREDIT_NOCOST_PRESET.metaDescription,
      keywords: CREDIT_NOCOST_PRESET.keywords,
      sitemapPriority: "0.9",
      sitemapChangefreq: "weekly",
      directAnswer: CREDIT_NOCOST_PRESET.lead,
      geoFormula:
        "No-cost EMI: monthly EMI = cash price ÷ months. Financed principal = present value of those EMIs at the card rate. Interest = cash price − financed principal. Extra cost = 18% GST × interest + processing fee × 1.18.",
      sections: [
        {
          h2: "Why “no-cost” is not free",
          paragraphs: [
            "The brand funds the interest so EMIs add up to the cash price. The bank still books interest, and GST @ 18% on that interest is usually collected from you, along with any card processing fee.",
          ],
        },
        {
          h2: `Extra cost on a ${rupees(NC_PRICE)} phone`,
          table: {
            headers: ["Months", "Interest paid by the seller", "GST on interest, paid by you", "Extra cost with the fee"],
            rows: [3, 6, 9, 12, 18].map((m) => {
              const c = nocost(NC_PRICE, m, 15, NC_FEE);
              return [String(m), rupees(c.interest), rupees(c.gst), rupees(c.extra)];
            }),
          },
          paragraphs: [
            "The table uses a card rate of 15% a year and a processing fee of ₹199 plus GST. Your bank's rate and fee are on the payment page.",
          ],
        },
        {
          h2: "Check the cash price first",
          paragraphs: [
            `The larger cost is often a discount that you lose. If the shop gives ₹2,500 off for full payment and nothing on the EMI plan, a six-month plan costs you about ${rupees(2500 + nocost(NC_PRICE, 6, 15, NC_FEE).extra)} more than paying at once.`,
          ],
          list: [
            "Look at the final amount for both ways of paying, on the last screen before you pay.",
            "See if the discount appears at once or comes later as cashback.",
            "The full price blocks your credit limit at the start. It is released as you pay.",
            "Card reward points are often not given on EMI purchases.",
          ],
        },
        {
          h2: "If you cancel or pay late",
          paragraphs: [
            "When you return the product, the seller refunds the price, but the processing fee and the GST already charged are often not returned. If you close the plan early, the bank can ask for a fee. If you miss a payment, normal card interest starts, and it is far higher than 15%.",
          ],
        },
      ],
      faqs: [
        {
          q: "Is GST on EMI interest legal?",
          a: "GST on the interest/finance component of EMI and on processing fees is standard in India. This tool estimates it; your card statement is authoritative.",
        },
        {
          q: "When is a no-cost EMI a good choice?",
          a: "When there is no lower price for paying at once, the fee is small and you would otherwise carry the amount on your card. The money you keep in the bank can then earn more than the extra cost.",
        },
      ],
      related: [
        { href: "/no-cost-emi-calculator/", label: "No-cost EMI calculator" },
        { href: "/emi-calculator/", label: "EMI calculator" },
        { href: "/gst-calculator/", label: "GST calculator" },
      ],
    },
  ],
]);
