/** Guides for short tool pages that had no worked examples. Date figures are calculated here. */

/** Weekdays (Monday to Friday) in a month; month is 1 to 12. */
function weekdays(year, month) {
  const days = new Date(Date.UTC(year, month, 0)).getUTCDate();
  let n = 0;
  for (let d = 1; d <= days; d++) {
    const w = new Date(Date.UTC(year, month - 1, d)).getUTCDay();
    if (w !== 0 && w !== 6) n++;
  }
  return [days, n];
}
const YEAR = 2027;
const MONTHS = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
const monthRows = MONTHS.map((m, i) => [m, ...weekdays(YEAR, i + 1).map(String)]);
const yearTotal = MONTHS.reduce((n, _, i) => n + weekdays(YEAR, i + 1)[1], 0);

export const thinPageDepth11 = {
  "eu-vat-calculator.html": {
    sections: [
      {
        h2: "Which country's VAT do you charge?",
        paragraphs: ["Pick a country to add its standard VAT rate to a net price. For a sale to another EU country, first check in the table whose rate applies."],
        table: {
          headers: ["Sale", "Rate to use"],
          rows: [
            ["Customer buys in your shop", "Your own country"],
            ["Goods sent to a private customer in another EU country", "The customer's country, once you pass the small-seller limit"],
            ["App, e-book or online course for a private customer", "The customer's country, once you pass the same limit"],
            ["Sale to a business with a valid VAT number in another EU country", "Usually no VAT on the invoice. The buyer accounts for it"],
            ["Goods sent outside the EU", "Usually 0%, with proof of export"],
          ],
        },
      },
      {
        h2: "The €10,000 limit",
        paragraphs: [
          "The limit is €10,000 a year for all your sales to private customers in other EU countries together, not for each country. Below it, you may charge the VAT of your own country. Above it, you charge the customer's rate. You can report everything in one return through the One Stop Shop and avoid registering in each country.",
          "For example, a seller in Germany sends a €100 lamp to a private customer in Finland. Below the limit the price is €119. Above it, the price is €125.50.",
        ],
      },
      {
        h2: "Standard rates of the countries not in the list",
        table: {
          headers: ["Rate", "Countries"],
          rows: [
            ["17% to 19%", "Luxembourg 17%, Malta 18%, Cyprus 19%"],
            ["20% to 21%", "Bulgaria 20%, Czechia 21%, Latvia 21%, Lithuania 21%"],
            ["22% to 24%", "Slovenia 22%, Slovakia 23%, Estonia 24%, Greece 24%"],
            ["25%", "Croatia, Denmark"],
          ],
        },
        paragraphs: ['To use one of these rates, type it into the <a href="/vat-calculator/">VAT calculator</a>. It also shows the reduced rates for food, books and hotels.'],
      },
    ],
    faqs: [
      { q: "Does the United Kingdom use EU VAT rules?", a: "No. Great Britain has its own VAT with a standard rate of 20%. Goods sent from the EU to Great Britain are exports. Northern Ireland still follows EU rules for goods." },
      { q: "Can I use the standard rate for food or books?", a: "Often not. Most countries have a lower rate for food, books, medicine or hotels. Check the national list before you set a price." },
    ],
  },
  "lta-calculator.html": {
    sections: [
      {
        h2: "First check your tax regime",
        paragraphs: [
          "LTA is tax-free up to the real cost of your travel in India, but only in the old tax regime. If you use the new regime, which is the default, the full LTA is taxed as salary and travel bills do not help.",
        ],
      },
      {
        h2: "What counts as travel cost",
        table: {
          headers: ["Counts", "Does not count"],
          rows: [
            ["Train, bus or air fare, up to the limits below", "Hotel and food"],
            ["Travel inside India", "Any part of a trip abroad"],
            ["Fare by the shortest route to the farthest place", "Taxi rides and sightseeing at the place"],
            ["You, spouse, children, and dependent parents, brothers and sisters", "Friends and other relatives"],
          ],
        },
        paragraphs: ["You must be on leave from work and travel yourself. A trip that only your family makes does not qualify. For children born after 1 October 1998, only two children count, with an exception for twins after the first child."],
      },
      {
        h2: "How much fare is allowed",
        list: [
          "<strong>By air:</strong> the fare for the class that your employer's travel policy gives you.",
          "<strong>By train, or by road where a train runs:</strong> up to the first-class AC train fare.",
          "<strong>No train on the route:</strong> the first-class or deluxe bus fare.",
          "<strong>No public transport at all:</strong> ₹30 for each kilometre, unless the state has its own rate.",
        ],
        paragraphs: ["These limits are in rule 278 of the Income-tax Rules, 2026. They always use the shortest route."],
      },
      {
        h2: "Worked example",
        paragraphs: [
          "You receive LTA of ₹40,000. The family trip costs ₹62,000, of which ₹28,000 is train fare. Type ₹28,000 as the travel cost, not ₹62,000. The exemption is ₹28,000 and the other ₹12,000 is taxed. In the 20% slab, the exemption saves ₹5,824 with cess.",
        ],
      },
      {
        h2: "The block of four years",
        paragraphs: [
          "Blocks are fixed calendar years and do not start with your job. The present one is 2026 to 2029, and it allows two journeys. If you made no claim in a block, you can carry one journey into the first year of the next one. For the block 2022 to 2025 that year is 2026, so the last day to travel is 31 December 2026.",
          "If husband and wife both receive LTA, they cannot both claim the same trip, but each can claim a different one.",
        ],
      },
    ],
    faqs: [
      { q: "What if I do not travel?", a: "The employer can still pay the LTA, but it is taxed like normal salary. You do not need bills in this case." },
      { q: "Which proof should I keep?", a: "Tickets, boarding passes and your approved leave dates. The employer checks them before it gives the exemption, and the tax office can ask for them later." },
    ],
  },
  "business-days-calculator.html": {
    sections: [
      {
        h2: `Weekdays in each month of ${YEAR}`,
        table: { headers: ["Month", "Calendar days", "Monday to Friday"], rows: monthRows },
        paragraphs: [`Pick two dates to count the days from Monday to Friday between them. The table has the count for each month of ${YEAR}. The whole year has ${yearTotal} weekdays before public holidays.`],
      },
      {
        h2: "Does the first day count?",
        paragraphs: [
          "This tool counts both the start date and the end date. From Monday to Friday of one week it gives 5. Many contracts do not count the day on which something is sent. For “within 5 business days” of a letter sent on Monday, start with Tuesday, and the last day is the next Monday.",
        ],
      },
      {
        h2: "The same count in a spreadsheet",
        paragraphs: [
          "Excel and Google Sheets have a function for this: <code>=NETWORKDAYS(A1,B1)</code>. It also counts both dates. Put your holidays in a range and add it as the third part, for example <code>=NETWORKDAYS(A1,B1,D1:D12)</code>. For a weekend on Friday and Saturday, use NETWORKDAYS.INTL with the weekend code 7.",
        ],
      },
    ],
    faqs: [
      { q: "Is Saturday a business day?", a: "Not in this tool. Some banks, courts and shops work on Saturdays, so check the rule of the office you deal with and add those days yourself." },
      { q: "How do I find a date that is 10 business days ahead?", a: "Ten business days are two full weeks when there is no holiday. Go to the same weekday two weeks later. Add one more day for each public holiday in between." },
    ],
  },
  "age-difference-calculator.html": {
    sections: [
      {
        h2: "Worked examples",
        table: {
          headers: ["First date", "Second date", "Difference"],
          rows: [
            ["12 March 1990", "5 August 1993", "3 years, 4 months, 24 days"],
            ["1 January 2000", "1 January 2010", "10 years"],
            ["31 January 2027", "1 March 2027", "1 month, 1 day"],
          ],
        },
        paragraphs: ["Pick two dates of birth, or any two dates, to see the gap in years, months and days.", "The last example shows why months are not exact. February has no day 31, so another calculator can give a slightly different number of days. The total number of days is always the same."],
      },
      {
        h2: "Why the difference seems to change during the year",
        paragraphs: [
          "Two people born in March 1990 and August 1993 are 3 or 4 years apart, depending on the month in which you ask. In May 2027 the older one is already 37 and the younger one is still 33, so the ages differ by 4. In September it is 37 and 34, so they differ by 3. The dates of birth, and the real gap, never change.",
        ],
      },
      {
        h2: "Other uses",
        list: [
          "The gap between two children, for school years or shared clothes.",
          "How long you have been married, or in a job.",
          "The age of a person on an old photo or document. Use the date of birth and the date of the document.",
        ],
        paragraphs: ['For your age today, the <a href="/age-calculator/">age calculator</a> is quicker, because it needs only one date.'],
      },
    ],
    faqs: [
      { q: "How are leap years handled?", a: "The tool uses the real calendar, so 29 February is counted in leap years. This affects the total number of days and not the number of full years." },
    ],
  },
};
