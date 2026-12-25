/** SEO for batch 50 India keyword tools + upgrades for high-intent existing pages. */

export const batch50PageSeo = {
  "salary-hike-calculator.html": {
    metaTitle: "Salary Hike Calculator India — Increment % to New CTC",
    metaDescription:
      "Free salary hike calculator: enter current CTC and hike % to see new package, annual raise, and monthly equivalent. India appraisal increment tool.",
    keywords:
      "salary hike calculator, salary increment calculator india, ctc hike calculator, appraisal hike percentage, new salary after increment",
    sitemapPriority: "0.92",
    directAnswer:
      "New CTC = current CTC × (1 + hike%). Example: ₹12 lakh + 12% = ₹13.44 lakh (₹1.44 lakh raise ≈ ₹12,000 more per month before tax).",
    sections: [
      {
        h2: "How to use the salary hike calculator",
        ordered: true,
        list: [
          "Choose annual CTC or monthly gross.",
          "Enter your current amount from the offer or payslip.",
          "Enter the hike % from HR (or an absolute yearly raise).",
          "Read new CTC, raise amount, and monthly equivalent.",
        ],
      },
      {
        h2: "Hike % vs absolute raise",
        paragraphs: [
          "Appraisals are usually quoted as a percent of current CTC. If you negotiated a fixed rupee raise instead, leave the % blank and fill the absolute raise field.",
          "Take-home will be lower after PF, professional tax, and income tax—use the CTC to in-hand and income tax calculators next.",
        ],
      },
    ],
    faqs: [
      {
        q: "Is hike calculated on basic or CTC?",
        a: "Most private-sector letters apply % on CTC. Some PSUs quote basic+DA. Match whatever your letter states.",
      },
      {
        q: "Does a 12% hike mean 12% more in-hand?",
        a: "Not exactly. Higher CTC can push you into a higher tax slab and raise PF contributions. Compare in-hand separately.",
      },
      {
        q: "Can I compare two offers?",
        a: "Run this tool twice, or open the CTC to in-hand calculator with each package’s components.",
      },
    ],
    related: [
      { href: "/ctc-to-in-hand-calculator/", label: "CTC to in-hand" },
      { href: "/income-tax-calculator/", label: "Income tax calculator" },
      { href: "/salary-breakup-calculator/", label: "Salary breakup" },
      { href: "/eighth-pay-commission-calculator/", label: "8th Pay Commission" },
      { href: "/india/", label: "India hub" },
    ],
  },
  "eighth-pay-commission-calculator.html": {
    metaTitle: "8th Pay Commission Salary Calculator — Fitment Factor Estimate",
    metaDescription:
      "Estimate your 8th Pay Commission basic and gross pay at fitment factors from 1.83× to 3.83×, with DA and HRA. Scenarios only: no factor is announced yet.",
    keywords:
      "8th pay commission calculator, 8th cpc salary calculator, fitment factor calculator, da calculator central government, eighth pay commission salary",
    sitemapPriority: "0.93",
    directAnswer:
      "Estimated new basic = current basic × fitment factor. Gross then adds DA% and HRA% on the new basic. The government has not notified a final 8th CPC fitment factor—treat every result as a scenario.",
    sections: [
      {
        h2: "What this calculator assumes",
        paragraphs: [
          "Fitment multiplies today’s basic. After a pay revision, DA is often reset (start at 0% unless you override). HRA is applied on the new basic at X/Y/Z city rates you select.",
          "Cabinet DA updates for 7th CPC pay (for example 63% from July 2026) are inputs you can edit—they are not 8th CPC outcomes.",
        ],
        list: [
          "<strong>1.83×:</strong> the base case in bank research published in December 2026 (Axis Bank and JPMorgan estimates), about a 14% real pay rise once DA is merged.",
          "<strong>2.00×–2.28×:</strong> higher scenarios modelled in the same research.",
          "<strong>2.57×:</strong> the 7th CPC's factor, shown for reference.",
          "<strong>3.83×:</strong> the staff side's demand, with ₹69,000 minimum basic pay. It is a demand, not a proposal.",
        ],
      },
      {
        h2: "Status reminder",
        paragraphs: [
          "As of December 2026 the 8th Central Pay Commission had not submitted its recommendations; it has 18 months from its constitution, so the report is expected around mid-2027. The fitment factor, implementation date, arrears and allowances are all unconfirmed. Check Department of Expenditure and Finance Ministry notifications.",
        ],
      },
    ],
    faqs: [
      {
        q: "Has the fitment factor been announced?",
        a: "No. Use the dropdown to test scenarios. Official figures will come only after the Commission’s report and Cabinet acceptance.",
      },
      {
        q: "Why is DA set to 0% after revision?",
        a: "Fitment usually merges past DA into the new basic, so DA restarts. Change “DA after revision” if you want a different assumption.",
      },
      {
        q: "Does this cover state government pay?",
        a: "It models central-style basic × fitment. State revisions differ—use your state’s matrix when published.",
      },
    ],
    related: [
      { href: "/salary-hike-calculator/", label: "Salary hike calculator" },
      { href: "/income-tax-calculator/", label: "Income tax calculator" },
      { href: "/hra-calculator/", label: "HRA calculator" },
      { href: "/ctc-to-in-hand-calculator/", label: "CTC to in-hand" },
      { href: "/india/", label: "India hub" },
    ],
  },
  "gst-interest-late-fee-calculator.html": {
    metaTitle: "GST Interest & Late Fee Calculator India — GSTR-3B Delay",
    metaDescription:
      "Estimate GSTR-3B/GSTR-1 late fee (CGST+SGST per day with caps) and Section 50 interest at 18% p.a. on cash tax paid late. Free GST delay calculator.",
    keywords:
      "gst interest calculator, gst late fee calculator, gstr 3b late fee, section 50 interest gst, gst late fee india, interest on delayed gst payment",
    sitemapPriority: "0.92",
    directAnswer:
      "Interest ≈ tax paid late in cash × 18% × days late ÷ 365 (nearest rupee). Late fee is usually ₹25 CGST + ₹25 SGST per day for a non-nil return (₹10+₹10 if nil), capped by turnover band.",
    sections: [
      {
        h2: "Late fee caps (illustration)",
        paragraphs: [
          "Caps commonly discussed for tax periods from June 2021 onward: nil returns ₹250+₹250; turnover ≤ ₹1.5 cr → ₹1,000+₹1,000; ≤ ₹5 cr → ₹2,500+₹2,500; above ₹5 cr → ₹5,000+₹5,000 (CGST+SGST). Confirm live notifications before paying.",
        ],
      },
      {
        h2: "Interest on cash tax only",
        paragraphs: [
          "For a late return of the same period, interest under Section 50 typically applies to tax paid by debiting the electronic cash ledger, not the portion settled with ITC (Rule 88B). Enter only the cash portion here.",
        ],
      },
    ],
    faqs: [
      {
        q: "Is interest always 18%?",
        a: "The notified rate under Section 50(1) is 18% p.a. for delayed tax payment. Wrongly utilised ITC can attract a different rate under Section 50(3)—not modelled here.",
      },
      {
        q: "How are days counted?",
        a: "Days late = filing/payment date minus due date. Filing on the due date is not late.",
      },
      {
        q: "Does this replace the GST portal?",
        a: "No. Use it for planning. Pay what the portal computes.",
      },
    ],
    related: [
      { href: "/gst-calculator/", label: "GST calculator" },
      { href: "/gst-inclusive-calculator/", label: "GST inclusive calculator" },
      { href: "/tds-calculator/", label: "TDS calculator" },
      { href: "/india-invoice/", label: "GST invoice template" },
      { href: "/guides/india-gst-rates-reference/", label: "GST rates reference" },
    ],
  },

  // —— SEO upgrades for existing high-intent pages ——
  "whatsapp-link.html": {
    metaTitle: "WhatsApp Link Generator — Create wa.me Click-to-Chat Free",
    metaDescription:
      "Create a WhatsApp click-to-chat link (wa.me) with country code and optional prefilled message. Free WhatsApp link generator—no signup.",
    keywords:
      "whatsapp link generator, create whatsapp link, wa.me link generator, whatsapp click to chat, wa link generator, whatsapp chat link",
    sitemapPriority: "0.9",
    directAnswer:
      "A WhatsApp click-to-chat URL looks like https://wa.me/9198XXXXXXXX?text=Hello — country code + number, no + or zeros, optional URL-encoded message.",
    sections: [
      {
        h2: "How to create a WhatsApp link",
        ordered: true,
        list: [
          "Enter the phone number with country code (India: 91).",
          "Optionally add a prefilled message for support or sales.",
          "Copy the wa.me link into your website, Instagram bio, or QR.",
        ],
      },
    ],
    faqs: [
      { q: "Do I need WhatsApp Business?", a: "No. wa.me links work with regular WhatsApp and Business." },
      { q: "Why won’t the link open?", a: "Check the country code and remove spaces, +, or leading zeros from the national number." },
    ],
    related: [
      { href: "/upi-payment-link-generator/", label: "UPI payment link" },
      { href: "/upi-qr-fixed-amount/", label: "UPI QR fixed amount" },
      { href: "/qr-code-generator/", label: "QR code generator" },
      { href: "/india/", label: "India hub" },
    ],
  },
  "tds-calculator.html": {
    metaTitle: "TDS Calculator India — 194J, 194C Rates & Net Payable",
    metaDescription:
      "Calculate TDS and net payable with presets for 194J (10%), 194C (1%/2%), 194H, 194-I and custom rates. Free India TDS calculator—illustration only.",
    keywords:
      "tds calculator india, tds 194j calculator, tds on professional fees, tds 194c calculator, calculate tds amount, tds rate calculator",
    sitemapPriority: "0.91",
    directAnswer:
      "TDS = payment × rate%. Example: ₹75,000 professional fees @ 10% (194J) → TDS ₹7,500, net ₹67,500. Confirm thresholds and FY rates with a CA.",
    sections: [
      {
        h2: "Common resident TDS rate presets",
        paragraphs: [
          "Presets follow commonly cited rates for residents (thresholds apply—this tool does not auto-check annual limits). Without a valid PAN, higher rates may apply.",
        ],
        table: {
          headers: ["Nature", "Section", "Typical rate"],
          rows: [
            ["Professional / technical fees", "194J", "10% / 2% (as applicable)"],
            ["Contractor (individual)", "194C", "1%"],
            ["Contractor (others)", "194C", "2%"],
            ["Commission / brokerage", "194H", "2%"],
            ["Rent (land/building)", "194-I", "10%"],
          ],
        },
      },
    ],
    faqs: [
      {
        q: "Does this check the ₹50,000 threshold?",
        a: "No. Enter the payment you are making now. Thresholds and aggregate payments to the same payee need separate tracking.",
      },
      {
        q: "Is this updated for the new Income-tax Act tables?",
        a: "Rates are illustrative presets using familiar section labels. Always match the rate in force for your FY.",
      },
    ],
    related: [
      { href: "/income-tax-calculator/", label: "Income tax calculator" },
      { href: "/form-16-calculator/", label: "Form 16 summary" },
      { href: "/advance-tax-calculator/", label: "Advance tax" },
      { href: "/gst-interest-late-fee-calculator/", label: "GST interest & late fee" },
      { href: "/india/", label: "India hub" },
    ],
  },
  "car-loan-calculator.html": {
    metaTitle: "Car EMI Calculator India — Car Loan EMI Online Free",
    metaDescription:
      "Free car EMI calculator for India: vehicle price, down payment, interest rate and tenure → monthly car loan EMI, total interest and payable.",
    keywords:
      "car emi calculator, car loan emi calculator, auto loan calculator india, vehicle emi calculator, car loan calculator online",
    sitemapPriority: "0.91",
    directAnswer:
      "EMI = P × r × (1+r)^n / ((1+r)^n − 1), where P is loan amount (price − down payment), r monthly rate, n months. Example: ₹8 lakh loan at 10% for 5 years ≈ ₹16,998 EMI.",
    sections: [
      {
        h2: "Car loan vs personal loan EMI",
        paragraphs: [
          "Car loans are secured against the vehicle and often priced lower than unsecured personal loans. Enter on-road price and down payment to size the financed amount.",
        ],
      },
    ],
    faqs: [
      {
        q: "Should I use ex-showroom or on-road price?",
        a: "Use the amount you actually finance—usually on-road minus down payment and any dealer subvention.",
      },
      {
        q: "Does this include insurance?",
        a: "No. Insurance and RTO charges are separate unless rolled into the loan amount you enter.",
      },
    ],
    related: [
      { href: "/emi-calculator/", label: "EMI calculator" },
      { href: "/personal-loan-calculator/", label: "Personal loan EMI" },
      { href: "/home-loan-calculator/", label: "Home loan EMI" },
      { href: "/bike-loan-calculator/", label: "Bike loan EMI" },
      { href: "/no-cost-emi-calculator/", label: "No-cost EMI true cost" },
    ],
  },
  "attendance-calculator.html": {
    metaTitle: "Bunk Calculator & Attendance Calculator — 75% Rule India",
    metaDescription:
      "Free bunk calculator for college: see attendance %, how many classes you can bunk, or how many you must attend to hit 75% (or any rule).",
    keywords:
      "bunk calculator, attendance calculator, 75 attendance calculator, how many classes can i bunk, attendance percentage calculator india, college bunk calculator",
    sitemapPriority: "0.9",
    directAnswer:
      "Attendance % = attended ÷ held × 100. To reach required rate r, extra classes x ≈ (r×held − attended) ÷ (1 − r), rounded up. Example: 28/40 at 75% needs 8 more classes.",
    sections: [
      {
        h2: "Safe bunks vs catch-up",
        paragraphs: [
          "If you are already above 75%, the tool estimates how many future classes you can miss while staying above the bar. If you are below, it estimates consecutive classes to attend.",
        ],
      },
    ],
    faqs: [
      {
        q: "Is 75% mandatory everywhere?",
        a: "Many Indian colleges follow ~75% with limited medical condonation. Always check your handbook.",
      },
      {
        q: "Do labs count separately?",
        a: "If your college tracks theory and labs apart, run the calculator twice.",
      },
    ],
    related: [
      { href: "/cgpa-calculator/", label: "CGPA calculator" },
      { href: "/percentage-calculator/", label: "Percentage calculator" },
      { href: "/gpa-calculator/", label: "GPA calculator" },
      { href: "/student/", label: "Student hub" },
    ],
  },
};
