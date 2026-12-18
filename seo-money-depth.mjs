/**
 * In-depth guide content for the India money pages people search for most.
 *
 * Each entry is merged into the page's existing SEO entry by build-site.mjs: `meta` replaces
 * title/description/direct answer, `sections` are appended after the existing sections and
 * `faqs` go before the existing FAQs. Every worked number below comes from the same formula
 * the page's calculator uses (EMI, SIP, quarterly FD, yearly PPF, window.IndiaTax), so the
 * text and the tool agree. Rates that change (EPF, PPF) name the period they were set for.
 */
import {
  INDIA_INCOME_TAX_FY,
  NEW_REGIME_SLAB_SUMMARY,
  OLD_REGIME_SLAB_SUMMARY,
} from "./india-tax-fy.mjs";

const FY = INDIA_INCOME_TAX_FY.fyLabel;

export const moneyPageDepth = {
  "epf-calculator.html": {
    meta: {
      metaTitle: "EPF Calculator — PF Contribution, EPS Split & Retirement Corpus",
      metaDescription:
        "Free EPF calculator: monthly employee and employer PF, the EPS pension share, and your EPF corpus at retirement with salary hikes and 8.25% interest.",
      directAnswer:
        "Each month 12% of your basic pay plus DA goes to EPF from your salary, and your employer adds another 12%: 8.33% of wages up to ₹25,000 (about ₹2,083) goes to the Employee Pension Scheme and the rest to your EPF account.",
    },
    sections: [
      {
        h2: "How your EPF contribution is split",
        paragraphs: [
          "Both you and your employer contribute 12% of your <strong>basic wages</strong> (basic pay plus dearness allowance). Your 12% goes entirely to your EPF account. Your employer's 12% is split: 8.33% of wages up to the ₹25,000 ceiling goes to the Employee Pension Scheme (EPS), about ₹2,083 a month at most, and the remainder goes to your EPF account. That is why the employer's EPF credit on your passbook is smaller than yours.",
          "<strong>New ceiling:</strong> the EPF wage ceiling rose from ₹15,000 to ₹25,000 a month with effect from 17 September 2026. Before that date the EPS share was capped at ₹1,250, so passbook entries for earlier months show the old split. If you joined EPF after 1 September 2014 with wages above the ceiling, you may not be an EPS member; then your employer's full 12% goes to EPF (tick that option in the calculator).",
          "Employers also pay 0.5% for EDLI life cover and 0.5% administration charges. Those are not credited to you.",
        ],
        table: {
          headers: ["Monthly basic + DA", "Your 12%", "Employer to EPS", "Employer to EPF", "Total into your EPF"],
          rows: [
            ["₹15,000", "₹1,800", "₹1,250", "₹550", "₹2,350"],
            ["₹25,000", "₹3,000", "₹2,083", "₹917", "₹3,917"],
            ["₹30,000", "₹3,600", "₹2,083", "₹1,517", "₹5,117"],
            ["₹50,000", "₹6,000", "₹2,083", "₹3,917", "₹9,917"],
          ],
        },
      },
      {
        h2: "EPF corpus example",
        paragraphs: [
          "With basic pay of ₹30,000 and no salary increases, ₹5,117 a month goes into your EPF. At 8.25% a year that grows to about <strong>₹9.6 lakh in 10 years</strong>, <strong>₹31.3 lakh in 20 years</strong> and <strong>₹51.0 lakh in 25 years</strong>, of which only ₹15.4 lakh is contributions. Add yearly salary increases in the calculator above and the corpus grows much faster, because each raise lifts every later contribution.",
          "Some employers calculate both shares on the wage ceiling instead of your full basic, which now gives ₹3,000 each on the ₹25,000 ceiling. Your payslip shows which rule your employer follows; enter ₹25,000 as basic to model it.",
        ],
      },
      {
        h2: "EPF interest rate and tax rules",
        list: [
          "<strong>Interest rate:</strong> 8.25% a year for FY 2024–25, as declared by EPFO's Central Board of Trustees. The rate is set every year, usually after the year starts, so use the calculator's rate field to test other values.",
          "<strong>Deduction:</strong> your own contribution counts toward the ₹1.5 lakh 80C limit in the old regime. The new regime gives no deduction for it.",
          "<strong>Taxable interest:</strong> interest on your contributions above ₹2.5 lakh a year (₹5 lakh if your employer does not contribute) is taxable every year.",
          "<strong>Employer cap:</strong> employer contributions to EPF, NPS and superannuation above ₹7.5 lakh a year in total are taxable as a perquisite.",
          "<strong>Withdrawals:</strong> tax-free after five years of continuous service (service with previous employers counts if you transferred the balance). Earlier withdrawals are taxable, with 10% TDS when the amount is ₹50,000 or more.",
        ],
      },
      {
        h2: "Withdrawing and transferring EPF",
        paragraphs: [
          "The full balance is payable when you retire at 58. Before that, EPFO allows partial withdrawals for needs such as buying or building a house, medical treatment, education and marriage, and settlement after a period of unemployment. The service-length and amount rules are revised from time to time, so check the current rules on the EPFO member portal before you apply.",
          "When you change jobs, transfer the old balance to your new employer's account through your UAN instead of withdrawing it. That keeps your service continuous for the five-year tax rule and keeps the money compounding.",
        ],
      },
    ],
    faqs: [
      { q: "Is EPF calculated on basic or gross salary?", a: "On basic wages: basic pay plus dearness allowance. Allowances paid uniformly to all employees can also count as basic wages. HRA, overtime and bonuses do not." },
      { q: "Why is my employer's EPF share less than mine?", a: "Because 8.33% of the employer's 12% (up to about ₹2,083 a month on the ₹25,000 wage ceiling) goes to the Employee Pension Scheme, not to your EPF account." },
      { q: "What is the new EPF wage ceiling?", a: "₹25,000 a month from 17 September 2026, up from ₹15,000. Employees earning up to ₹25,000 must now be covered by EPF, and the EPS share is calculated on wages up to ₹25,000." },
      { q: "Can I contribute more than 12%?", a: "Yes, through the Voluntary Provident Fund (VPF), up to 100% of basic plus DA. It earns the same interest. Your employer does not have to match it, and the ₹2.5 lakh taxable-interest limit includes VPF." },
      { q: "What is the EPF interest rate for FY 2026–27?", a: "EPFO announces each year's rate during or after that year. The latest declared rate is used as the default here; change it in the calculator when a new rate is notified." },
    ],
  },

  "ppf-calculator.html": {
    meta: {
      metaTitle: "PPF Calculator — 15-Year Maturity, Interest & Extension",
      metaDescription:
        "Free PPF calculator at 7.1%: maturity for 15, 20 or 25 years, interest earned, deposit limits, withdrawal and loan rules, and tax-free returns explained.",
      directAnswer:
        "PPF earns 7.1% a year, compounded yearly, on deposits of ₹500 to ₹1.5 lakh per financial year for 15 years. Depositing ₹1.5 lakh every year grows to about ₹40.7 lakh, of which ₹18.2 lakh is tax-free interest.",
    },
    sections: [
      {
        h2: "PPF maturity table at 7.1%",
        paragraphs: [
          "Deposits made at the start of each year (before 5 April), compounded yearly, which is how the calculator works:",
        ],
        table: {
          headers: ["Yearly deposit", "15 years", "20 years", "25 years"],
          rows: [
            ["₹50,000", "≈ ₹13.6 lakh (₹7.5 lakh deposited)", "≈ ₹22.2 lakh", "≈ ₹34.4 lakh"],
            ["₹1,00,000", "≈ ₹27.1 lakh (₹15 lakh deposited)", "≈ ₹44.4 lakh", "≈ ₹68.7 lakh"],
            ["₹1,50,000", "≈ ₹40.7 lakh (₹22.5 lakh deposited)", "≈ ₹66.6 lakh", "≈ ₹1.03 crore"],
          ],
        },
      },
      {
        h2: "PPF rules that change your maturity",
        list: [
          "<strong>Deposit limits:</strong> at least ₹500 and at most ₹1.5 lakh per financial year, across your own account and any account you open for a minor. Excess deposits earn no interest.",
          "<strong>Timing:</strong> interest is worked out monthly on the lowest balance between the 5th and the end of the month and credited on 31 March. Deposit by 5 April (or by the 5th of each month) to earn interest on that money for the whole period.",
          "<strong>Term:</strong> 15 full financial years after the year you open the account. After that you can extend in blocks of five years, with or without new deposits.",
          "<strong>Partial withdrawal:</strong> once a year from the 7th financial year, up to 50% of the balance at the end of the 4th preceding year or the preceding year, whichever is lower.",
          "<strong>Loan:</strong> from the 3rd to the 6th financial year, up to 25% of the balance at the end of the second preceding year.",
          "<strong>Premature closure:</strong> allowed after five years only for reasons such as serious illness, higher education or a change of residency, with 1% less interest.",
        ],
      },
      {
        h2: "Tax treatment: why 7.1% beats a higher FD rate",
        paragraphs: [
          "PPF is exempt at all three stages: deposits count toward the ₹1.5 lakh 80C deduction in the old regime, and both the interest and the maturity amount are tax-free in either regime.",
          "To match 7.1% tax-free, a fully taxable FD would need about <strong>10.3%</strong> if you are in the 30% slab (31.2% with cess), or about <strong>9%</strong> in the 20% slab. That is why PPF stays attractive under the new regime even without the 80C deduction.",
        ],
      },
    ],
    faqs: [
      { q: "What is the current PPF interest rate?", a: "7.1% a year. The government notifies small-savings rates every quarter, and PPF has stayed at 7.1% for several years. Check India Post or your bank for the current quarter." },
      { q: "What happens if I miss the ₹500 minimum in a year?", a: "The account becomes discontinued. You can revive it by paying ₹500 for each missed year plus a ₹50 penalty per year." },
      { q: "Is PPF worth it in the new tax regime?", a: "You lose the 80C deduction, but the interest and maturity stay tax-free, so the post-tax return is still 7.1% with no risk to capital." },
      { q: "Can I extend PPF after 15 years?", a: "Yes, in five-year blocks, as many times as you like. Apply within a year of maturity to keep depositing; otherwise the account continues without new deposits and still earns interest." },
    ],
  },

  "fd-calculator.html": {
    meta: {
      metaTitle: "FD Calculator — Fixed Deposit Maturity, Interest & TDS",
      metaDescription:
        "Free FD calculator with quarterly compounding: maturity value, interest earned, effective yield, tax and TDS on FD interest, and Form 15G/15H rules.",
      directAnswer:
        "With quarterly compounding, FD maturity = P × (1 + r/4)^(4 × years). ₹2 lakh at 7% for 3 years grows to about ₹2,46,288, which is ₹46,288 of interest.",
    },
    sections: [
      {
        h2: "FD maturity formula and example",
        paragraphs: [
          "Most Indian banks compound cumulative FDs every quarter. With deposit P, annual rate r and tenure in years, maturity = <strong>P × (1 + r ÷ 4)<sup>4 × years</sup></strong>. Quarterly compounding makes a 7% FD earn an effective <strong>7.19% a year</strong>.",
        ],
        table: {
          headers: ["Tenure", "Maturity on ₹2 lakh at 7%", "Interest earned"],
          rows: [
            ["1 year", "≈ ₹2,14,372", "≈ ₹14,372"],
            ["2 years", "≈ ₹2,29,776", "≈ ₹29,776"],
            ["3 years", "≈ ₹2,46,288", "≈ ₹46,288"],
            ["5 years", "≈ ₹2,82,956", "≈ ₹82,956"],
          ],
        },
      },
      {
        h2: "Tax and TDS on FD interest",
        list: [
          "<strong>Tax:</strong> FD interest is added to your income and taxed at your slab rate every year it accrues, even on a cumulative FD that pays out only at maturity.",
          "<strong>TDS:</strong> banks deduct 10% when your interest from that bank in a financial year exceeds ₹50,000, or ₹1 lakh if you are 60 or older. Without a PAN the rate is 20%.",
          "<strong>Form 15G / 15H:</strong> if your total income is below the taxable limit, submit Form 15G (under 60) or Form 15H (60 and above) at the start of the year to stop TDS.",
          "<strong>TDS is not the final tax:</strong> in the 20% or 30% slab you pay the difference when you file your return.",
        ],
        paragraphs: [
          "Example: the ₹46,288 earned over 3 years above, taxed at 30% plus cess, leaves about ₹31,850 after tax: a post-tax return of about 5% a year on a 7% FD.",
        ],
      },
      {
        h2: "Choosing a fixed deposit",
        list: [
          "Senior citizens usually get 0.25% to 0.50% extra.",
          "A 5-year tax-saver FD qualifies for the 80C deduction in the old regime, but cannot be broken early.",
          "Breaking a regular FD early usually costs 0.5% to 1% of the rate for the period it actually ran.",
          "DICGC insures deposits up to ₹5 lakh per depositor per bank (principal and interest together), including small finance banks.",
          "Splitting money across FDs of different tenures (a ladder) keeps some cash maturing each year and spreads rate risk.",
        ],
      },
    ],
    faqs: [
      { q: "Cumulative or non-cumulative FD: which earns more?", a: "Cumulative, because interest is reinvested and compounds. A non-cumulative FD pays interest out monthly or quarterly, so you earn simple interest on the principal." },
      { q: "Is FD interest taxable if I do not withdraw it?", a: "Yes. Interest is taxable in the year it accrues, whether or not it is paid out." },
      { q: "How do I avoid TDS on my FD?", a: "Keep interest per bank under the threshold, or submit Form 15G or 15H if your total income is below the taxable limit. Otherwise claim TDS as a credit when you file your return." },
      { q: "Is an FD better than PPF or a debt fund?", a: "An FD offers flexibility and fixed tenure; PPF is tax-free but locked for 15 years; debt fund gains are taxed at slab rate like FD interest. Compare post-tax returns for your slab." },
    ],
  },

  "step-up-sip-calculator.html": {
    meta: {
      metaDescription:
        "Free step-up SIP calculator: see how raising your SIP by 5–15% every year grows your corpus versus a flat SIP, with invested amount and estimated value.",
      directAnswer:
        "A step-up SIP raises your monthly investment by a fixed percentage every year. ₹5,000 a month stepped up by 10% a year for 15 years at 12% grows to about ₹43.4 lakh, compared with ₹25.2 lakh for a flat ₹5,000 SIP.",
    },
    sections: [
      {
        h2: "How the step-up SIP is calculated",
        paragraphs: [
          "The calculator invests your monthly amount at the start of each month and compounds it at the expected annual return divided by 12. After every 12 instalments it raises the monthly amount by your step-up percentage. This matches how fund houses run a SIP top-up.",
        ],
      },
      {
        h2: "Step-up rate comparison: ₹5,000 SIP, 12%, 15 years",
        table: {
          headers: ["Yearly step-up", "Total invested", "Estimated value"],
          rows: [
            ["0% (flat SIP)", "₹9.0 lakh", "≈ ₹25.2 lakh"],
            ["5%", "≈ ₹12.9 lakh", "≈ ₹32.7 lakh"],
            ["10%", "≈ ₹19.1 lakh", "≈ ₹43.4 lakh"],
            ["15%", "≈ ₹28.5 lakh", "≈ ₹59.2 lakh"],
          ],
        },
        paragraphs: [
          "Over 20 years the gap widens: a flat ₹5,000 SIP reaches about ₹50 lakh, while a 10% step-up reaches about <strong>₹99.4 lakh</strong>. You invest more (₹34.4 lakh instead of ₹12 lakh), but each raise also compounds for the remaining years.",
        ],
      },
      {
        h2: "Setting up a step-up SIP",
        list: [
          "Most fund houses and platforms offer a top-up option when you register the SIP, as a fixed amount or a percentage, usually once a year.",
          "Match the step-up to your expected salary increase, so your savings rate stays the same as your income grows.",
          "Set an upper limit if the platform allows it, so the instalment does not outgrow your budget in later years.",
          "If you already have a SIP, you can usually add a top-up only by registering a new mandate.",
        ],
      },
    ],
    faqs: [
      { q: "Is the return in this calculator guaranteed?", a: "No. Mutual fund returns vary year to year. The expected return is an assumption; try 10%, 12% and 14% to see a range." },
      { q: "Step-up SIP or a yearly lump sum?", a: "Both add money over time. A step-up automates the increase and keeps you investing every month; a yearly lump sum depends on remembering to do it and on market timing." },
      { q: "How is a step-up SIP taxed?", a: "The same as any SIP: each instalment is a separate purchase with its own holding period. For equity funds, gains on units held over 12 months are taxed at 12.5% above ₹1.25 lakh a year." },
    ],
  },

  "personal-loan-calculator.html": {
    meta: {
      metaTitle: "Personal Loan EMI Calculator — EMI, Interest & Fees",
      metaDescription:
        "Free personal loan EMI calculator: monthly EMI, total interest by tenure and rate, processing fees, prepayment rules and how lenders set your rate.",
      directAnswer:
        "₹5 lakh at 14% for 36 months costs about ₹17,089 a month and ₹1.15 lakh in total interest. A shorter tenure raises the EMI but cuts the interest you pay.",
    },
    sections: [
      {
        h2: "EMI by tenure: ₹5 lakh at 14%",
        paragraphs: [
          "Personal loans use the standard reducing-balance EMI formula, the same as the calculator above.",
        ],
        table: {
          headers: ["Tenure", "Monthly EMI", "Total interest"],
          rows: [
            ["12 months", "≈ ₹44,894", "≈ ₹38,700"],
            ["24 months", "≈ ₹24,006", "≈ ₹76,200"],
            ["36 months", "≈ ₹17,089", "≈ ₹1,15,200"],
            ["48 months", "≈ ₹13,663", "≈ ₹1,55,800"],
            ["60 months", "≈ ₹11,634", "≈ ₹1,98,000"],
          ],
        },
      },
      {
        h2: "How much the interest rate matters",
        paragraphs: [
          "On ₹5 lakh over 36 months, total interest is about ₹89,300 at 11%, ₹1,15,200 at 14% and ₹1,50,700 at 18%. A good credit score and a stable employer often decide which end of that range you get.",
        ],
        list: [
          "<strong>Credit score:</strong> 750 or above usually gets the best offers.",
          "<strong>Income and employer:</strong> lenders price salaried borrowers at listed companies and government employers lower.",
          "<strong>Existing EMIs:</strong> most lenders want all EMIs, including the new one, under roughly 40–50% of your monthly income.",
        ],
      },
      {
        h2: "Costs beyond the EMI",
        list: [
          "<strong>Processing fee:</strong> usually 0.5% to 3% of the loan, plus 18% GST, deducted from the amount paid out. A 2% fee on ₹5 lakh is ₹10,000 + ₹1,800 GST, so you receive ₹4,88,200.",
          "<strong>Key Fact Statement:</strong> RBI requires lenders to give you a KFS with the annual percentage rate (APR), which includes fees. Compare APRs, not headline rates.",
          "<strong>Prepayment:</strong> RBI bars prepayment charges on floating-rate loans taken by individuals for non-business use. Most personal loans are fixed-rate, where foreclosure charges of a few percent of the outstanding amount can apply; check the loan agreement.",
          "<strong>Add-ons:</strong> loan insurance and other bundled products are optional. Ask for them to be removed if you do not want them.",
        ],
      },
    ],
    faqs: [
      { q: "Is personal loan interest tax-deductible?", a: "Usually not. If the money is used to buy, build or repair a house, the interest may be claimed against house property income in the old regime; if it is used in a business, it can be a business expense. Keep proof of how the money was used." },
      { q: "Does checking my rate affect my credit score?", a: "Pre-approved offers and soft checks do not. A formal application triggers a hard enquiry; several in a short time can lower your score." },
      { q: "Should I choose a longer tenure for a lower EMI?", a: "Only if you need the lower EMI. A 60-month loan costs about ₹83,000 more interest than a 36-month loan on ₹5 lakh at 14%." },
    ],
  },

  "ctc-to-in-hand-calculator.html": {
    meta: {
      metaTitle: `CTC to In-Hand Salary Calculator — FY ${FY} (New Regime)`,
      metaDescription:
        "Free CTC to in-hand calculator: monthly take-home pay after employer PF, your PF and income tax in the new regime, with salary tables from ₹6 lakh to ₹25 lakh.",
      directAnswer:
        "In-hand salary is your CTC minus the employer-paid parts (employer PF, gratuity, insurance) minus your own PF, professional tax and income tax. On ₹12 lakh CTC with basic at 40%, that is about ₹90,400 a month in the new regime, before professional tax.",
    },
    sections: [
      {
        h2: "What is inside your CTC",
        list: [
          "<strong>Basic salary:</strong> usually 40–50% of CTC. PF, gratuity and HRA are all worked out from it.",
          "<strong>HRA and special allowance:</strong> paid in cash every month. HRA is tax-exempt only in the old regime.",
          "<strong>Employer PF:</strong> 12% of basic. It is part of CTC but goes to your EPF account, not your bank.",
          "<strong>Gratuity:</strong> often shown as 4.81% of basic. It is paid only when you leave after five years of service.",
          "<strong>Variable pay, bonus, insurance and perks:</strong> paid later, conditionally or in kind, so they do not reach your monthly take-home.",
        ],
      },
      {
        h2: "Worked example: ₹12 lakh CTC",
        paragraphs: [
          `Basic is ₹4,80,000 (40%). Employer PF of ₹57,600 is removed first, leaving gross salary of ₹11,42,400. In the new regime for FY ${FY}, taxable income is ₹11,42,400 − ₹75,000 standard deduction = ₹10,67,400. That is under ₹12 lakh, so the 87A rebate makes the tax nil. Your own PF of ₹57,600 is deducted, leaving ₹10,84,800 a year: about <strong>₹90,400 a month</strong>. Professional tax (₹200 a month in many states) comes off that.`,
        ],
      },
      {
        h2: "In-hand salary by CTC (new regime)",
        paragraphs: [
          "Basic at 40% of CTC, PF at 12% of full basic from both sides, no gratuity or variable pay in CTC, no professional tax:",
        ],
        table: {
          headers: ["Annual CTC", "Employee PF a year", "Income tax a year", "In-hand a month"],
          rows: [
            ["₹6 lakh", "₹28,800", "₹0", "≈ ₹45,200"],
            ["₹8 lakh", "₹38,400", "₹0", "≈ ₹60,300"],
            ["₹12 lakh", "₹57,600", "₹0", "≈ ₹90,400"],
            ["₹18 lakh", "₹86,400", "≈ ₹1,32,800", "≈ ₹1,24,500"],
            ["₹25 lakh", "₹1,20,000", "≈ ₹2,87,300", "≈ ₹1,64,400"],
          ],
        },
      },
      {
        h2: "Ways to raise your take-home pay",
        list: [
          "<strong>Employer NPS:</strong> employer contributions up to 14% of basic are deductible in the new regime and cut your tax. Ask HR if a salary restructure is possible.",
          "<strong>PF on the wage ceiling:</strong> some employers allow PF on the ₹25,000 wage ceiling instead of full basic, which raises cash pay but lowers your retirement savings.",
          '<strong>Old regime:</strong> if you pay high rent and use the full 80C limit, the old regime may still save tax. Compare with the <a href="/old-vs-new-tax-regime-calculator/">old vs new regime calculator</a>.',
          "<strong>Reimbursements:</strong> phone, internet and fuel reimbursements against bills are not taxed as salary when your employer's policy allows them.",
        ],
      },
    ],
    faqs: [
      { q: "Is gratuity part of my monthly in-hand salary?", a: "No. Gratuity is paid as a lump sum when you leave after at least five years of service, so it is part of CTC but never in your monthly pay." },
      { q: "Why is my first payslip lower than this estimate?", a: "Employers deduct TDS evenly across the remaining months, may deduct professional tax and insurance, and may calculate PF or basic differently. Use your offer letter's salary breakup for exact numbers." },
      { q: "Which tax regime does this calculator use?", a: `The new regime for FY ${FY}, which is the default. Use the income tax calculator or the old vs new regime calculator if you plan to claim HRA and 80C.` },
    ],
  },

  "old-vs-new-tax-regime-calculator.html": {
    meta: {
      directAnswer: `For FY ${FY} the new regime charges no tax up to ₹12 lakh of taxable income, which is ₹12.75 lakh of salary after the ₹75,000 standard deduction. The old regime only saves tax when your deductions are large: about ₹5.4 lakh or more beyond the standard deduction on a ₹15 lakh salary.`,
    },
    sections: [
      {
        h2: `Tax slabs for FY ${FY}`,
        table: {
          headers: ["", "New regime (default)", "Old regime"],
          rows: [
            ["Slabs", NEW_REGIME_SLAB_SUMMARY, OLD_REGIME_SLAB_SUMMARY],
            ["Standard deduction (salary)", "₹75,000", "₹50,000"],
            ["87A rebate", "Tax nil up to ₹12 lakh taxable income", "Tax nil up to ₹5 lakh taxable income"],
            ["Cess", "4%", "4%"],
          ],
        },
      },
      {
        h2: "Tax at common salaries",
        paragraphs: [
          "Total tax including cess, for salary income only. The old-regime columns add deductions step by step: ₹1.5 lakh under 80C; then ₹50,000 NPS under 80CCD(1B) and ₹25,000 health insurance under 80D; then ₹2 lakh home-loan interest.",
        ],
        table: {
          headers: ["Salary", "New regime", "Old: 80C only", "Old: + NPS + 80D", "Old: + home loan"],
          rows: [
            ["₹10 lakh", "₹0", "≈ ₹75,400", "≈ ₹59,800", "≈ ₹18,200"],
            ["₹12.75 lakh", "₹0", "≈ ₹1,40,400", "≈ ₹1,17,000", "≈ ₹75,400"],
            ["₹15 lakh", "≈ ₹97,500", "≈ ₹2,10,600", "≈ ₹1,87,200", "≈ ₹1,24,800"],
            ["₹20 lakh", "≈ ₹1,92,400", "≈ ₹3,66,600", "≈ ₹3,43,200", "≈ ₹2,80,800"],
            ["₹30 lakh", "≈ ₹4,75,800", "≈ ₹6,78,600", "≈ ₹6,55,200", "≈ ₹5,92,800"],
          ],
        },
      },
      {
        h2: "Break-even: how much you must deduct for the old regime to win",
        paragraphs: [
          'Total old-regime deductions and exemptions needed (80C, 80CCD(1B), 80D, HRA, home-loan interest and so on), on top of the ₹50,000 standard deduction, before the old regime costs less:',
        ],
        table: {
          headers: ["Salary", "Deductions needed"],
          rows: [
            ["₹10 lakh", "≈ ₹4.5 lakh"],
            ["₹12 lakh", "≈ ₹6.5 lakh"],
            ["₹15 lakh", "≈ ₹5.4 lakh"],
            ["₹20 lakh", "≈ ₹7.1 lakh"],
            ["₹25 lakh and above", "≈ ₹8 lakh"],
          ],
        },
        list: [
          "Most salaried people without a large HRA claim and a home loan pay less in the new regime.",
          'The break-even is highest just below ₹12.75 lakh, because the new regime is tax-free there. See the <a href="/guides/india-new-vs-old-regime-breakeven/">break-even guide</a> for more salary levels.',
        ],
      },
      {
        h2: "What each regime allows",
        list: [
          "<strong>Both regimes:</strong> standard deduction on salary, employer NPS contribution (14% of basic in the new regime, 10% in the old), and the 87A rebate.",
          "<strong>Old regime only:</strong> HRA, LTA, 80C (₹1.5 lakh: EPF, PPF, ELSS, life insurance, tuition fees, home-loan principal), 80CCD(1B) NPS (₹50,000), 80D health insurance, home-loan interest on a self-occupied house (₹2 lakh), education-loan interest (80E) and donations (80G).",
          '<strong>Marginal relief:</strong> in the new regime, if taxable income is a little over ₹12 lakh, tax cannot exceed the income above ₹12 lakh. See <a href="/guides/india-87a-marginal-relief/">87A marginal relief</a>.',
          "<strong>Special-rate income:</strong> the 87A rebate does not apply to capital gains taxed at special rates, such as equity STCG and LTCG.",
        ],
      },
      {
        h2: "Switching between regimes",
        paragraphs: [
          "The new regime is the default. Salaried people without business income can choose either regime every year when filing the return, even if they told their employer something else for TDS. If you have business or professional income, you can opt out of the new regime and return to it only once.",
        ],
      },
    ],
    faqs: [
      { q: "Can I claim HRA in the new regime?", a: "No. HRA exemption, 80C, 80D and home-loan interest on a self-occupied house are available only in the old regime." },
      { q: "Is salary up to ₹12.75 lakh really tax-free?", a: "In the new regime, yes for salary income: ₹12.75 lakh minus the ₹75,000 standard deduction is ₹12 lakh of taxable income, and the 87A rebate cancels tax up to that level. Special-rate capital gains are taxed separately." },
      { q: "Can I switch regimes every year?", a: "Yes, if you have no business income. Choose when you file your return; you can tell your employer a different choice at the start of the year for TDS." },
      { q: "Does this calculator include surcharge?", a: "No. Surcharge applies only above ₹50 lakh of income. Special-rate income and surcharge are not modelled." },
    ],
  },

  "home-loan-calculator.html": {
    sections: [
      {
        h2: `Home loan tax benefits in FY ${FY}`,
        list: [
          "<strong>Interest, self-occupied house (old regime):</strong> up to ₹2 lakh a year. Construction must finish within five years of the end of the year you took the loan; otherwise the limit is ₹30,000. Interest paid before construction finishes is claimed in five equal parts from the year of completion.",
          "<strong>Principal (old regime):</strong> repayments count toward the ₹1.5 lakh 80C limit, as do stamp duty and registration in the year you pay them.",
          "<strong>Let-out house:</strong> interest is deductible from rent in both regimes. In the new regime, a loss from house property cannot be set off against salary or carried forward.",
          "<strong>New regime, self-occupied house:</strong> no deduction for interest or principal.",
          "<strong>Joint loans:</strong> each co-owner who is also a co-borrower can claim their own limits.",
        ],
        paragraphs: [
          "Example: ₹50 lakh at 8.5% for 20 years has an EMI of about ₹43,391. In the first year you pay about ₹4.21 lakh of interest and ₹99,500 of principal, so in the old regime you can claim ₹2 lakh of interest and the ₹99,500 within your 80C limit.",
        ],
      },
      {
        h2: "Prepaying a home loan",
        list: [
          "RBI does not allow prepayment or foreclosure charges on floating-rate home loans taken by individuals.",
          "Early EMIs are mostly interest, so prepayments in the first years save the most.",
          'Choose a shorter tenure (same EMI) to save the most interest, or a lower EMI to ease cash flow. Compare both with the <a href="/home-loan-prepayment-calculator/">home loan prepayment calculator</a>.',
          "Floating rates follow the lender's benchmark, often the RBI repo rate. When it changes, lenders usually extend the tenure instead of changing the EMI; ask yours to keep the tenure fixed.",
        ],
      },
      {
        h2: "How much you can borrow",
        paragraphs: [
          "RBI caps the loan-to-value ratio: up to 90% of the property value for loans up to ₹30 lakh, 80% for ₹30–75 lakh and 75% above ₹75 lakh. Lenders also cap total EMIs at roughly 50–60% of your net monthly income, so a higher income or a co-borrower raises your eligibility.",
        ],
      },
    ],
    faqs: [
      { q: "Does the EMI include the tax benefit?", a: "No. The EMI is what you pay the bank. Tax savings reduce your tax separately and only apply in the old regime for a self-occupied house." },
      { q: "Can I claim home loan interest in the new regime?", a: "Only for a let-out property, against its rental income. There is no deduction for a self-occupied house in the new regime." },
    ],
  },

  "sip-calculator.html": {
    sections: [
      {
        h2: "How SIP returns are taxed",
        list: [
          "<strong>Equity funds held over 12 months:</strong> long-term capital gains are tax-free up to ₹1.25 lakh a year in total; above that they are taxed at 12.5%.",
          "<strong>Equity funds held 12 months or less:</strong> short-term gains are taxed at 20%.",
          "<strong>Each instalment counts separately:</strong> every SIP instalment has its own purchase date, and units are redeemed first-in, first-out. A SIP started 13 months ago has only its first instalment past the 12-month mark.",
          "<strong>Debt funds bought on or after 1 April 2023:</strong> gains are added to your income and taxed at your slab rate, however long you hold them.",
          "<strong>ELSS:</strong> each instalment is locked in for three years and counts toward the 80C limit in the old regime.",
        ],
        paragraphs: [
          "Example: redeeming equity fund units with ₹3 lakh of long-term gains in one year means ₹1.75 lakh is taxable at 12.5%, about ₹22,750 including cess. Selling some gains each year to use the ₹1.25 lakh allowance can lower the tax over time.",
        ],
      },
    ],
    faqs: [
      { q: "Do I pay tax on SIP gains if I do not sell?", a: "No. Capital gains tax is due only when you redeem units. Dividends, if your plan pays them, are taxed in the year you receive them." },
    ],
  },
};

/**
 * Merge depth content into an existing page SEO entry: new meta wins, existing sections stay
 * first, and substantive FAQs come before the existing (often generic) ones.
 */
export function withMoneyDepth(base, depth) {
  if (!depth) return base;
  const seenQ = new Set((depth.faqs || []).map((f) => f.q));
  return {
    ...(base || {}),
    ...(depth.meta || {}),
    sections: [...(base?.sections || []), ...(depth.sections || [])],
    faqs: [...(depth.faqs || []), ...(base?.faqs || []).filter((f) => !seenQ.has(f.q))],
  };
}
