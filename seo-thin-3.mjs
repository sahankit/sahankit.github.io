/**
 * In-depth guides for thin pages, group 3. Same shape as seo-demand-depth.mjs.
 * Tables use the same formulas and constants as the tools. Keep every string under 470
 * characters: longer blocks are skipped by the translator.
 */
import { createHash, createHmac } from "node:crypto";

const f = (n, d = 0) => n.toLocaleString("en-US", { minimumFractionDigits: d, maximumFractionDigits: d });
const usd = (n) => `$${f(n)}`;
const payoff = (bal, apr, pay) => {
  const r = apr / 1200;
  let m = 0, interest = 0;
  while (bal > 0.01 && m < 2000) {
    const i = bal * r;
    interest += i;
    bal = bal + i - (typeof pay === "function" ? pay(bal, i) : pay);
    m++;
  }
  return { m, interest };
};
const cc = (p) => payoff(3000, 22.99, p);
const ccMin = cc((b, i) => Math.max(25, b * 0.01 + i));
const debt = (p) => payoff(5000, 18, p);
// Two debts, fixed total budget; the target debt gets everything above the other's minimum.
const twoDebts = (order) => {
  const d = { A: { b: 1500, r: 10, min: 50 }, B: { b: 5000, r: 22, min: 120 } };
  let m = 0, interest = 0;
  while (d.A.b > 0.01 || d.B.b > 0.01) {
    let left = 400;
    for (const x of Object.values(d)) { const i = (x.b * x.r) / 1200; interest += i; x.b += i; }
    for (const x of Object.values(d)) { const p = Math.min(x.b, x.min); x.b -= p; left -= p; }
    for (const k of order) { const p = Math.min(d[k].b, left); d[k].b -= p; left -= p; }
    m++;
  }
  return { m, interest };
};
const avalanche = twoDebts(["B", "A"]), snowball = twoDebts(["A", "B"]);
const km = (a1, o1, a2, o2) => {
  const rad = (d) => (d * Math.PI) / 180;
  const x = Math.sin(rad(a2 - a1) / 2) ** 2 + Math.cos(rad(a1)) * Math.cos(rad(a2)) * Math.sin(rad(o2 - o1) / 2) ** 2;
  return 2 * 6371 * Math.asin(Math.min(1, Math.sqrt(x)));
};
const dms = (d, m, s) => (d + m / 60 + s / 3600).toFixed(6);
const sha1 = (s) => createHash("sha1").update(s).digest("hex");
const hmac = (k, m) => createHmac("sha256", k).update(m).digest("hex");
const lev = (a, b) => {
  const dp = Array.from({ length: a.length + 1 }, (_, i) => [i, ...Array(b.length).fill(0)]);
  for (let j = 0; j <= b.length; j++) dp[0][j] = j;
  for (let i = 1; i <= a.length; i++) for (let j = 1; j <= b.length; j++) dp[i][j] = Math.min(dp[i - 1][j] + 1, dp[i][j - 1] + 1, dp[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
  return dp[a.length][b.length];
};
const factors = (n) => {
  const out = [];
  for (let d = 2; d * d <= n; d += d === 2 ? 1 : 2) while (n % d === 0) { out.push(d); n /= d; }
  if (n > 1) out.push(n);
  return out;
};
const clock = (min) => {
  const t = ((min % 1440) + 1440) % 1440, h = Math.floor(t / 60);
  return `${h % 12 || 12}:${String(t % 60).padStart(2, "0")} ${h < 12 ? "AM" : "PM"}`;
};
const mask = (p) => [0, 8, 16, 24].map((o) => 256 - 2 ** (8 - Math.min(8, Math.max(0, p - o)))).join(".");
const dayAfter = (n) => new Date(Date.UTC(2027, 0, 1 + n)).toLocaleDateString("en-US", { month: "long", day: "numeric", timeZone: "UTC" });
const leet = (s) => s.replace(/[aeiostl]/gi, (c) => ({ a: "4", e: "3", i: "1", o: "0", s: "5", t: "7", l: "1" })[c.toLowerCase()]);
const dlTime = (gb, mbps) => {
  const s = Math.round((gb * 1000) / (mbps / 8));
  const h = Math.floor(Math.round(s / 60) / 60), m = h ? Math.round(s / 60) % 60 : Math.floor(s / 60);
  return h ? `${h} h ${m} min` : m ? `${m} min ${s % 60} s` : `${s} s`;
};

export const thinPageDepth3 = {
  "calorie-deficit-calculator.html": {
    meta: { directAnswer: "Daily target = maintenance calories − (weekly loss in lb × 500). With 2,200 kcal maintenance and a goal of 1 lb a week, that is about 1,700 kcal a day." },
    sections: [
      {
        h2: "Deficit and target at 2,200 kcal maintenance",
        paragraphs: ["The calculator treats 1 lb of body weight as 3,500 kcal. Spread over seven days, each pound per week needs a cut of 500 kcal a day."],
        table: { headers: ["Weekly loss", "Daily deficit", "Daily target"], rows: [0.25, 0.5, 0.75, 1, 1.5, 2].map((lb) => { const c = Math.round((lb * 3500) / 7); return [`${lb} lb (${f(lb * 0.45359237, 2)} kg)`, `${f(c)} kcal`, `${f(2200 - c)} kcal`]; }) },
      },
      {
        h2: "Why real weight loss is slower than the estimate",
        paragraphs: [
          "The 3,500 kcal rule is a fixed average. A lighter body burns fewer calories, so the same food intake gives a smaller deficit after some weeks. Recalculate your maintenance after every 5 to 10 lb of change.",
          "Daily weight also moves with water, salt and food in the gut. Compare weekly averages, not single days. If the average has not moved in three or four weeks, your true maintenance is probably lower than the number you entered.",
        ],
      },
      {
        h2: "When the target is too low",
        paragraphs: ["The tool shows a warning instead of a target below 1,200 kcal a day. It is hard to get enough protein, vitamins and minerals below that level. Many men and active people need a higher minimum. Choose a slower loss, or add activity so that part of the deficit comes from exercise."],
      },
    ],
    faqs: [
      { q: "How many calories should I cut to lose 1 kg a week?", a: "About 1,100 kcal a day by this rule, because 1 kg is 2.2 lb. That is a large cut for most people. A loss of 0.25 to 0.5 kg a week is easier to keep." },
      { q: "Who should not use this calculator?", a: "Anyone under 18, pregnant or breastfeeding, or with diabetes, an eating disorder or another medical condition should ask a doctor or dietitian first." },
    ],
  },
  "churn-rate-calculator.html": {
    meta: { directAnswer: "Churn rate = customers lost ÷ customers at the start × 100. Losing 50 of 1,000 customers is 5% churn." },
    sections: [
      {
        h2: "What monthly churn means over a year",
        paragraphs: ["Monthly churn compounds. Each month's loss applies to the customers who are left, so 5% a month is not 60% a year."],
        table: { headers: ["Monthly churn", "Customers lost in 12 months", "Average customer lifetime"], rows: [1, 2, 3, 5, 7, 10].map((c) => [`${c}%`, `${f(100 * (1 - (1 - c / 100) ** 12), 1)}%`, `${f(100 / c, 1)} months`]) },
      },
      {
        h2: "Count the right customers",
        list: [
          "<strong>Start:</strong> paying customers on the first day of the period.",
          "<strong>Lost:</strong> customers from that same group who cancelled or did not renew by the last day.",
          "<strong>Leave out:</strong> customers who joined during the period, even if they also left during it. Including them makes the result hard to compare.",
          "<strong>Leave out:</strong> free trials that never paid. Track those as trial conversion.",
        ],
      },
      {
        h2: "Customer churn and revenue churn",
        paragraphs: [
          "This calculator counts customers, so a small account and a large account weigh the same. For revenue churn, enter recurring revenue lost and recurring revenue at the start instead. The formula is identical.",
          "The two can point in different directions. Losing 50 customers on a $10 plan costs $500 a month. Losing 5 customers on a $500 plan costs $2,500.",
        ],
      },
    ],
    faqs: [
      { q: "How do I get retention from churn?", a: "Subtract churn from 100%. A churn rate of 5% means a retention rate of 95% for the same period." },
      { q: "Can I compare monthly churn with annual churn?", a: "Not directly. Convert first: annual churn = 1 − (1 − monthly churn)^12, with churn written as a decimal." },
    ],
  },
  "credit-card-payoff-calculator.html": {
    meta: { directAnswer: `A $3,000 card balance at 22.99% APR takes about ${cc(150).m} months to clear at $150 a month and costs about ${usd(cc(150).interest)} in interest.` },
    sections: [
      {
        h2: "How the payment changes the cost of a $3,000 balance",
        table: { headers: ["Monthly payment", "Months to clear", "Interest at 22.99%"], rows: [75, 100, 150, 200, 300].map((p) => [usd(p), String(cc(p).m), usd(cc(p).interest)]) },
        paragraphs: ["The last payment is usually smaller than the others. The month count includes it."],
      },
      {
        h2: "The cost of paying only the minimum",
        paragraphs: [
          "Interest in the first month is $3,000 × 22.99% ÷ 12, or about $57.48. Any payment at or below that never reduces the balance, so the tool shows an error.",
          `A card minimum also falls as the balance falls. Take a common design: 1% of the balance plus interest, with a $25 floor. On this card it would take about ${ccMin.m} months and ${usd(ccMin.interest)} in interest. Paying a fixed amount avoids that slow ending. Your card's own rule is in the card agreement.`,
        ],
      },
      {
        h2: "Why your statement may not match exactly",
        list: [
          "Most cards charge interest daily on the average daily balance. The calculator uses one monthly step.",
          "New purchases are not included. If you keep using the card, the balance falls more slowly.",
          "Cash advances and late payments can carry a higher rate or a fee.",
          "Balance transfer offers often charge a fee of a few percent. Add the fee to the balance before you compare.",
        ],
      },
    ],
    faqs: [
      { q: "Does an extra one-off payment help?", a: "Yes. It lowers the balance on which all later interest is charged. To see the effect, subtract the extra amount from the balance and calculate again." },
      { q: "What APR should I enter for a card with two rates?", a: "Run each balance separately with its own APR. A single average rate hides which balance costs you more." },
    ],
  },
  "cron-next-run-calculator.html": {
    meta: { directAnswer: "The expression 0 9 * * 1-5 runs at 09:00 from Monday to Friday, in the time zone of the server. On a UTC server that is 2:30 PM in India." },
    sections: [
      {
        h2: "How to read the three times on each line",
        paragraphs: [
          "Each line answers three separate questions. The IST time is the next run if the server clock is set to India time. The UTC time is the next run if the server uses UTC. The local time uses the zone of your own device.",
          "For the default expression all three show 09:00, but they are different moments. 09:00 IST is 03:30 UTC. Find out which zone your scheduler uses, then read only that time.",
        ],
      },
      {
        h2: "Common schedules",
        table: {
          headers: ["Expression", "Runs"],
          rows: [
            ["*/15 * * * *", "Every 15 minutes, at :00, :15, :30 and :45"],
            ["0 * * * *", "At the start of every hour"],
            ["30 2 * * *", "Every day at 02:30"],
            ["0 9 * * 1-5", "Monday to Friday at 09:00"],
            ["0 0 1 * *", "Midnight on the first day of each month"],
            ["0 0 * * 0", "Midnight every Sunday"],
            ["0 6 1 1,4,7,10 *", "06:00 on the first day of each quarter"],
          ],
        },
      },
      {
        h2: "Mistakes that a run list reveals",
        list: [
          "<strong>Day of month and day of week together:</strong> 0 0 13 * 5 runs on every Friday and also on every 13th. It does not mean Friday the 13th only.",
          "<strong>Uneven steps:</strong> */40 in the minute field runs at :00 and :40, then again at :00. The gaps are 40 and 20 minutes.",
          "<strong>Missing dates:</strong> a job on day 31 skips every month with fewer than 31 days.",
          "<strong>Daylight saving:</strong> in zones that change clocks, a job between 01:00 and 03:00 can be skipped or can run twice. India and UTC have no clock change.",
        ],
      },
    ],
    faqs: [
      { q: "Which time zone does cron use?", a: "Classic Linux cron uses the system time zone. Many cloud schedulers and hosted CI services use UTC by default. Check the documentation of your scheduler." },
      { q: "How do I run a job at 9:00 IST on a UTC server?", a: "Subtract 5 hours 30 minutes. 09:00 IST is 03:30 UTC, so use 30 3 * * * for a daily job." },
    ],
  },
  "debt-payoff-calculator.html": {
    meta: { directAnswer: `A $5,000 debt at 18% APR with $200 a month is paid off in about ${debt(200).m} months, with about ${usd(debt(200).interest)} in interest.` },
    sections: [
      {
        h2: "Payment options for a $5,000 debt at 18%",
        table: { headers: ["Monthly payment", "Months", "Total interest", "Total paid"], rows: [100, 150, 200, 250, 300, 500].map((p) => { const d = debt(p); return [usd(p), String(d.m), usd(d.interest), usd(5000 + d.interest)]; }) },
        paragraphs: ["The first extra dollars matter most. Going from $100 to $150 saves far more interest than going from $300 to $500."],
      },
      {
        h2: "Several debts: which one to pay first",
        paragraphs: [
          "The calculator handles one debt at a time. With more than one, pay the minimum on each and send all spare money to one target debt.",
          `Example: $1,500 at 10% (minimum $50) and $5,000 at 22% (minimum $120), with $400 a month in total. Paying the 22% debt first takes ${avalanche.m} months and costs ${usd(avalanche.interest)} in interest. Paying the smaller debt first takes ${snowball.m} months and costs ${usd(snowball.interest)}.`,
        ],
        list: [
          "<strong>Highest rate first (avalanche):</strong> lowest total interest.",
          "<strong>Smallest balance first (snowball):</strong> one bill disappears sooner, which some people find easier to continue.",
        ],
      },
      {
        h2: "Debts this estimate fits less well",
        paragraphs: ["The method assumes a fixed rate, a fixed payment and no new borrowing. Some personal loans use a flat rate or charge a fee for early payment. Student loans can have several rates in one account. For those, use the payoff figure from the lender."],
      },
    ],
    faqs: [
      { q: "What if my payment is too low?", a: "If the payment is not more than one month of interest, the debt never shrinks. For $5,000 at 18%, one month of interest is $75, so you must pay more than that." },
      { q: "Should I save or pay debt first?", a: "Many people keep a small emergency fund and then pay high-rate debt. Clearing a debt at 18% saves you 18% a year in interest on that money." },
    ],
  },
  "dms-to-decimal.html": {
    meta: { directAnswer: "Decimal degrees = degrees + minutes ÷ 60 + seconds ÷ 3,600. For example, 28° 36′ 50″ N is 28.613889°." },
    sections: [
      {
        h2: "Worked example",
        list: ["Degrees: 28", "Minutes: 36 ÷ 60 = 0.6", "Seconds: 50 ÷ 3,600 = 0.013889", "Sum: 28.613889. It stays positive because the point is north."],
      },
      {
        h2: "Well-known coordinates in both formats",
        table: {
          headers: ["Place", "Degrees, minutes, seconds", "Decimal"],
          rows: [
            ["Eiffel Tower, latitude", "48° 51′ 30″ N", dms(48, 51, 30)],
            ["Eiffel Tower, longitude", "2° 17′ 40″ E", dms(2, 17, 40)],
            ["Sydney Opera House, latitude", "33° 51′ 25″ S", `-${dms(33, 51, 25)}`],
            ["Statue of Liberty, longitude", "74° 02′ 40″ W", `-${dms(74, 2, 40)}`],
          ],
        },
      },
      {
        h2: "South and west are negative",
        paragraphs: [
          "Decimal coordinates have no letter, so the sign carries the direction. Choose S / W for a southern latitude or a western longitude. Forgetting the sign puts the point in the wrong half of the world.",
          "Convert latitude and longitude one at a time. In a pair, latitude normally comes first. Latitude never goes above 90 and longitude never goes above 180.",
        ],
      },
      {
        h2: "How many decimals to keep",
        paragraphs: ["One second of latitude is about 31 metres on the ground. The tool gives six decimals, and the sixth is about 11 cm. If your seconds are whole numbers, four or five decimals already carry all the real detail."],
      },
    ],
    faqs: [
      { q: "How do I convert degrees and decimal minutes, such as 28° 36.833′?", a: "Enter 28 for degrees, 36.833 for minutes and 0 for seconds. The result is 28.613883°." },
      { q: "Why does the tool reject 75 minutes?", a: "Minutes and seconds run from 0 to just below 60. A value of 60 or more means one unit was carried wrongly or typed in the wrong box." },
    ],
  },
  "email-validator.html": {
    meta: { directAnswer: "A valid address has a local part, one @ sign and a domain with a dot, such as name@example.com. This check covers the format only, not whether the inbox exists." },
    sections: [
      {
        h2: "What passes and what fails",
        table: {
          headers: ["Address", "Result", "Reason"],
          rows: [
            ["name@example.com", "Valid", "Standard form"],
            ["first.last+news@example.co.uk", "Valid", "Dots and plus signs are allowed before the @"],
            ["name@example", "Invalid", "No dot in the domain"],
            ["name@@example.com", "Invalid", "Two @ signs"],
            ["na me@example.com", "Invalid", "Space inside the address"],
            ["name@-example.com", "Invalid", "A domain label cannot start with a hyphen"],
            ["name@example..com", "Invalid", "Empty domain label"],
          ],
        },
      },
      {
        h2: "What a format check cannot tell you",
        paragraphs: [
          "The tool does not contact any mail server. An address can look perfect and still bounce, because the domain has no mail service, the mailbox was closed or the name was typed wrongly.",
          "The usual way to prove that an address works is to send a message with a confirmation link. For a sign-up form, use the format check to catch typing errors and the link to confirm ownership.",
        ],
      },
      {
        h2: "Gaps in the pattern",
        list: [
          "Two dots in a row before the @ pass this check, although mail standards do not allow them without quotes.",
          "Total length is not checked. In practice an address can have up to 254 characters, with up to 64 before the @.",
          "Addresses with non-Latin letters fail, although some mail systems accept them.",
          "Misspelled domains such as gmial.com pass, because the format is correct.",
        ],
      },
    ],
    faqs: [
      { q: "Are email addresses case-sensitive?", a: "The domain is not. The part before the @ can be in theory, but large providers treat upper and lower case as the same. Lower case is the safe choice." },
      { q: "Is name+shop@example.com a real address?", a: "It is valid. Several providers, including Gmail, deliver it to name@example.com. People use the extra word to filter mail." },
    ],
  },
  "extract-phone-numbers.html": {
    meta: { directAnswer: "The tool finds phone-like digit groups in pasted text, such as +91 98765 43210 or (555) 123-4567, and lists each one once, exactly as written." },
    sections: [
      {
        h2: "Formats it finds",
        table: {
          headers: ["Format", "Example", "Found"],
          rows: [
            ["India mobile, two groups of five", "+91 98765 43210", "Yes"],
            ["Ten digits, no spaces", "9876543210", "Yes"],
            ["US with brackets", "(555) 123-4567", "Yes"],
            ["UK landline", "+44 20 7946 0958", "Yes"],
            ["Toll-free", "1800 123 4567", "Yes"],
            ["Local US number, no area code", "555-0123", "No, too few digits"],
            ["French pairs", "+33 1 23 45 67 89", "No, the groups are too short"],
          ],
        },
      },
      {
        h2: "Clean the list before you use it",
        paragraphs: [
          "The pattern looks at digits, not meaning. An order number, a tracking number or part of a long bank or card number can match. Read the list once and delete what is not a phone number.",
          "Repeats are removed only when the text is identical. 98765-43210 and 9876543210 stay as two lines. To merge them, remove spaces, dots, brackets and hyphens in a spreadsheet, then remove duplicates again.",
        ],
      },
      {
        h2: "Prepare numbers for a CRM or messaging tool",
        list: [
          "Most systems want the international form: a plus sign, the country code, then the number with no spaces. Example: +919876543210.",
          "Remove a leading 0 used for domestic calls before you add the country code. Italy is an exception for landlines.",
          "Keep the column as text in a spreadsheet. A number format can drop the plus sign or leading zeros.",
        ],
      },
    ],
    faqs: [
      { q: "Does it check that a number is active?", a: "No. It only finds text that looks like a phone number. It does not call, message or look up the number." },
      { q: "May I message the numbers I extract?", a: "Only if the law and the person allow it. Many countries require consent before marketing calls or messages, and some keep do-not-call lists." },
    ],
  },
  "google-maps-link.html": {
    meta: { directAnswer: "For a point, use https://www.google.com/maps?q=28.6129,77.2295. For a name or address, use https://www.google.com/maps/search/?api=1&query= followed by the encoded text." },
    sections: [
      {
        h2: "Address or coordinates?",
        table: {
          headers: ["Use", "Best when", "Watch out for"],
          rows: [
            ["Place or address", "The business or street is listed on the map", "Common names can match several places, so add the city"],
            ["Latitude and longitude", "A farm, gate, trailhead or new building has no address", "Swapped or rounded numbers move the pin"],
          ],
        },
        paragraphs: ["If you fill in both, the tool uses the coordinates and ignores the text. Clear the latitude and longitude boxes to make an address link."],
      },
      {
        h2: "Get coordinates that land on the right door",
        list: [
          "On a computer, right-click the spot in Google Maps. The first line of the menu shows latitude and longitude.",
          "On a phone, press and hold the spot to drop a pin. The coordinates appear in the search box or the place details.",
          "Keep at least five decimals. Five decimals is about 1 metre, but three decimals can be more than 50 metres off.",
          "Latitude goes first. India Gate in Delhi is 28.6129, 77.2295. The reverse order points to a different part of the world.",
        ],
      },
      {
        h2: "Where the link opens",
        paragraphs: [
          "On most phones with the Google Maps app, the link opens the app. Otherwise it opens in the browser. No API key or account is needed for this kind of link.",
          "The link shows a place. It does not start directions, and it does not share your live location. Open it once in a private window before you print it on an invitation or a sign.",
        ],
      },
    ],
    faqs: [
      { q: "Can I put this link in a QR code?", a: "Yes. A maps link is an ordinary web address. Coordinate links are short, so the QR code stays simple and easy to scan." },
      { q: "Why does the address contain %20 or %2C?", a: "Spaces and commas must be encoded in a web address. %20 is a space and %2C is a comma. The map reads them correctly." },
    ],
  },
  "haversine-distance.html": {
    meta: { directAnswer: `The haversine formula gives the shortest distance over the Earth's surface between two coordinates. Delhi to Mumbai is about ${f(km(28.6139, 77.209, 19.076, 72.8777))} km in a straight line.` },
    sections: [
      {
        h2: "Straight-line distances between cities",
        table: {
          headers: ["From", "To", "Kilometers", "Miles"],
          rows: [
            ["Delhi", "Mumbai", 28.6139, 77.209, 19.076, 72.8777],
            ["London", "New York", 51.5074, -0.1278, 40.7128, -74.006],
            ["Singapore", "Sydney", 1.3521, 103.8198, -33.8688, 151.2093],
            ["Paris", "Berlin", 48.8566, 2.3522, 52.52, 13.405],
          ].map(([a, b, ...c]) => [a, b, f(km(...c)), f(km(...c) * 0.621371)]),
        },
      },
      {
        h2: "The formula",
        list: [
          "a = sin²(Δlat ÷ 2) + cos(lat1) × cos(lat2) × sin²(Δlon ÷ 2)",
          "distance = 2 × R × arcsin(√a)",
          "R is the mean radius of the Earth. This page uses 6,371 km.",
        ],
        paragraphs: ["Angles must be in radians. Code that passes degrees straight to sin and cos is the most common cause of wrong results."],
      },
      {
        h2: "How accurate it is",
        paragraphs: [
          "The formula treats the Earth as a perfect sphere. The real Earth is slightly flat at the poles, so the error can reach about 0.5%. On a 1,000 km line that is up to 5 km. For survey work, use an ellipsoid method such as Vincenty.",
          "Road distance is always longer than this figure, often by 20% to 40%, because roads bend. Use it for flight estimates, radius searches and sorting places by distance, not for travel time.",
        ],
      },
    ],
    faqs: [
      { q: "How long is one degree in kilometers?", a: `One degree of latitude is about ${f(km(0, 0, 1, 0), 1)} km everywhere. One degree of longitude is the same length at the equator, but only ${f(km(60, 0, 60, 1), 1)} km at 60° north.` },
      { q: "Do I enter west and south as negative numbers?", a: "Yes. New York is 40.7128, -74.006. If you leave out the minus sign, the point moves to the other side of the world." },
    ],
  },
  "hmac-sha256-generator.html": {
    meta: { directAnswer: "HMAC-SHA256 mixes a secret key with a message and returns 64 hex characters. Only someone with the same key can produce or check the same value." },
    sections: [
      {
        h2: "Test values to check your own code",
        paragraphs: ["Enter the key and message here and in your program. The results must match exactly."],
        table: {
          headers: ["Key", "Message", "HMAC-SHA256 (hex)"],
          rows: [["Jefe", "what do ya want for nothing?"], ["key", "The quick brown fox jumps over the lazy dog"], ["secret", "hello"]].map(([k, m]) => [k, m, hmac(k, m)]),
        },
      },
      {
        h2: "Why a webhook signature does not match",
        list: [
          "<strong>The body changed:</strong> sign the raw request body, before any JSON parsing. A single extra space changes the whole result.",
          "<strong>Extra line break:</strong> a new line at the end of a pasted message is part of the message.",
          "<strong>Key format:</strong> this tool reads the key as plain text. If the service gives a hex or Base64 key that must be decoded first, the value here will differ.",
          "<strong>Output format:</strong> some services send Base64 instead of hex, or add a prefix such as sha256=.",
          "<strong>Timestamp:</strong> some services sign the time and the body together. Read their format rules.",
        ],
      },
      {
        h2: "HMAC and a plain hash",
        paragraphs: [
          "A plain SHA-256 hash has no secret. Anyone who changes a file can also compute a new hash for it. An HMAC proves that the sender knew the key, so it shows both that the message is unchanged and who could have made it.",
          "HMAC does not hide the message. In your own server code, compare signatures with a constant-time function, not with a normal string comparison.",
        ],
      },
    ],
    faqs: [
      { q: "How long should the key be?", a: "Use at least 32 random bytes, the same size as the SHA-256 output. Short or guessable keys can be found by trying many values." },
      { q: "Can I get the message back from an HMAC?", a: "No. It is a one-way value. You can only compute it again from the same key and message, then compare." },
    ],
  },
  "hours-calculator.html": {
    meta: { directAnswer: "Add the minutes first, then carry every 60 minutes as 1 hour. 2:30 + 1:45 = 4 hours 15 minutes, or 4.25 decimal hours." },
    sections: [
      {
        h2: "Minutes as decimal hours",
        paragraphs: ["Payroll and invoice software usually needs decimal hours. Divide the minutes by 60. 4 h 15 min is 4.25 hours, not 4.15."],
        table: { headers: ["Minutes", "Decimal hours"], rows: [5, 6, 10, 12, 15, 20, 30, 36, 45, 50].map((m) => [String(m), (m / 60).toFixed(2)]) },
      },
      {
        h2: "Two ways to type a time",
        list: [
          "<strong>With a colon:</strong> 1:30 means 1 hour 30 minutes.",
          "<strong>Without a colon:</strong> 1.5 means one and a half hours, which is also 1 hour 30 minutes.",
          "<strong>Take care:</strong> 1.30 is 1.3 hours, or 1 hour 18 minutes. Use a colon for minutes.",
          "<strong>Minutes only:</strong> type 0:45 for 45 minutes. A plain 45 is read as 45 hours.",
        ],
      },
      {
        h2: "Work out pay from the total",
        paragraphs: [
          "Multiply the decimal hours by the hourly rate. At $18 an hour, 4.25 hours is $76.50.",
          "The tool adds durations. It does not subtract a start time from an end time. If you worked from 9:10 to 13:25, first find the difference, 4:15, and enter that. Remove unpaid breaks before you add the day to the total.",
          "The decimal figure is rounded to two places. For a long timesheet, add all the times first and convert once at the end.",
        ],
      },
    ],
    faqs: [
      { q: "How do I add more than three times?", a: "Add the first three, then type the total into the first box and enter the next two. Totals above 24 hours are shown as hours, not as days." },
      { q: "What is 0.1 of an hour?", a: "6 minutes. Lawyers and consultants often bill in steps of 0.1 hour, so 20 minutes of work is billed as 0.4 hours when rounded up." },
    ],
  },
  "hsn-code-validator.html": {
    meta: { directAnswer: "An HSN code in India has 2, 4, 6 or 8 digits. For example, 8517 is the heading for phones and 85171300 is the 8-digit tariff item for smartphones." },
    sections: [
      {
        h2: "What each pair of digits means",
        table: {
          headers: ["Digits", "Level", "Example"],
          rows: [["2", "Chapter", "85: electrical machinery and equipment"], ["4", "Heading", "8517: telephones and network devices"], ["6", "Sub-heading", "851713: smartphones"], ["8", "Tariff item", "85171300: smartphones"]],
        },
        paragraphs: ["The first six digits follow the international Harmonized System. India adds the last two. Odd lengths such as 5 or 7 digits are not used, so the tool rejects them. A missing leading zero is a common cause: live animals are chapter 01, not 1."],
      },
      {
        h2: "How many digits to print on a GST invoice",
        list: [
          "<strong>Turnover up to ₹5 crore in the previous year:</strong> at least 4 digits on invoices to registered buyers.",
          "<strong>Turnover above ₹5 crore:</strong> at least 6 digits.",
          "<strong>Imports and exports:</strong> customs documents use all 8 digits.",
        ],
        paragraphs: ["These limits come from a 2020 notification that applies from April 2021. Check the GST portal for later changes. GSTR-1 has its own HSN summary table, so use the same code on the invoice and in the return."],
      },
      {
        h2: "Limit of a format check",
        paragraphs: ["The tool counts digits. It does not look in the official tariff, so 99999999 also passes. Search the code on the GST portal to confirm that it exists and that its description matches your product."],
      },
    ],
    faqs: [
      { q: "Can a service have an HSN code?", a: "Services use SAC codes. They have 6 digits and start with 99. Use the SAC validator for those." },
      { q: "What happens if I use the wrong HSN?", a: "The buyer may be charged the wrong tax rate. You may have to pay the difference with interest or penalty, so check the description before you print invoices." },
    ],
  },
  "hsn-gst-rate-finder.html": {
    meta: { directAnswer: "Since 22 September 2025 most goods in India are taxed at 0%, 5%, 18% or 40% GST. Phones (HSN 8517) are 18%, medicines (3004) are mostly 5% and soft drinks (2202) are 40%." },
    sections: [
      {
        h2: "Rates that changed in September 2025",
        table: {
          headers: ["Goods", "HSN", "Old rate", "New rate"],
          rows: [
            ["Most medicines", "3004", "12%", "5%"],
            ["Toilet soap bars", "3401", "18%", "5%"],
            ["Car and truck tyres", "4011", "28%", "18%"],
            ["Air conditioners", "8415", "28%", "18%"],
            ["Small cars", "8703", "28% plus cess", "18%"],
            ["Larger cars and SUVs", "8703", "28% plus cess", "40%"],
            ["Auto parts", "8708", "28% for most", "18%"],
          ],
        },
        paragraphs: ["The 12% and 28% slabs ended for most goods on that date. An old price list or invoice may still show them."],
      },
      {
        h2: "One HSN code can have two rates",
        list: [
          "<strong>Clothes and footwear:</strong> 5% up to ₹2,500 per piece or pair, and 18% above that.",
          "<strong>Rice:</strong> 0% when sold loose and 5% when pre-packed and labelled.",
          "<strong>Heading 1905:</strong> bread is 0%, while biscuits and cakes are 5%.",
          "<strong>Heading 2202:</strong> aerated and sweetened drinks are 40%, but still fruit juice drinks and milk drinks are 5%.",
          "<strong>Furniture:</strong> 18%, but furniture made wholly of bamboo, cane or rattan is 5%.",
        ],
      },
      {
        h2: "Use the list as a first check",
        paragraphs: ["This is a short list of common codes, not the full tariff. If your product is missing, use a broader word or the first four digits. Rates change by notification, so confirm the rate on the CBIC or GST portal before you issue an invoice or quote a price."],
      },
    ],
    faqs: [
      { q: "Is GST split into CGST and SGST?", a: "Yes, for a sale inside one state. An 18% rate is 9% CGST and 9% SGST. A sale to another state has 18% IGST. The total is the same." },
      { q: "Which rate applies to an old stock item sold today?", a: "Normally the rate on the date of supply, not the date you bought the stock. Ask a tax professional about sales near a change date." },
    ],
  },
  "image-dimensions-analyzer.html": {
    meta: { directAnswer: "Choose an image to see its width × height in pixels, simplified aspect ratio, megapixels, file type and size. A 1920 × 1080 image is 16:9 and about 2.07 megapixels." },
    sections: [
      {
        h2: "Common sizes and what the tool reports",
        table: {
          headers: ["Pixels", "Ratio", "Megapixels", "Typical use"],
          rows: [[1080, 1080, "Square social post"], [1080, 1920, "Vertical story or short video"], [1200, 630, "Link preview image"], [1920, 1080, "Full HD screen"], [3840, 2160, "4K screen"], [4000, 3000, "12 MP phone photo"]].map(([w, h, u]) => { let a = w, b = h; while (b) [a, b] = [b, a % b]; return [`${w} × ${h}`, `${w / a}:${h / a}`, (w * h / 1e6).toFixed(2), u]; }) },
      },
      {
        h2: "Why the ratio can look strange",
        paragraphs: [
          "The ratio is reduced exactly. A crop of 1919 × 1080 shows 1919:1080, although it looks like 16:9. If you see large numbers, the image is a pixel or two away from a standard shape. Crop it to the exact size before you upload it to a site with a fixed frame.",
          "Phone photos can be stored sideways with a rotation tag. Current browsers apply the tag, so the numbers here match what you see on screen.",
        ],
      },
      {
        h2: "Is the image large enough to print?",
        paragraphs: ["Divide the pixels by 300 to get the print size in inches at high quality. A 4000 × 3000 photo prints at about 13.3 × 10 inches. For a large poster seen from a distance, 150 pixels per inch is often enough, which doubles both sides."],
      },
    ],
    faqs: [
      { q: "Does the DPI value of a file matter on screen?", a: "No. Screens use pixels only. DPI is a note for printers and does not change the number of pixels, so this tool does not show it." },
      { q: "Why does my HEIC photo not open?", a: "Many browsers cannot read HEIC, the default iPhone format. Export the photo as JPG first, or set the phone camera to its most compatible format." },
    ],
  },
  "instagram-caption-counter.html": {
    meta: { directAnswer: "An Instagram caption can have up to 2,200 characters, including spaces, hashtags and emoji. A bio can have up to 150." },
    sections: [
      {
        h2: "Instagram text limits",
        table: { headers: ["Field", "Limit"], rows: [["Caption", "2,200 characters"], ["Bio", "150 characters"], ["Username", "30 characters"], ["Hashtags per post", "5, announced in December 2025 (30 before that)"]] },
        paragraphs: ["The Remaining box always counts down from 2,200. For a bio, look at the number of characters used and stop at 150."],
      },
      {
        h2: "Only the first line or two is visible",
        paragraphs: [
          "In the feed, a long caption is cut after roughly 125 characters and the rest sits behind a More link. The exact point depends on the screen and on line breaks.",
          "Put the main fact first: the price, the date, the place or the question. Mentions, credits and hashtags can go at the end.",
        ],
      },
      {
        h2: "Why the count can differ slightly",
        list: [
          "Most emoji count as 2 here. Emoji with a skin tone or joined people count as more.",
          "Each line break counts as 1 character.",
          "Text copied from another app can bring invisible spaces. If the number looks too high, delete the spaces at the ends of lines.",
          "Leave a margin of about 20 characters when you are close to the limit.",
        ],
      },
    ],
    faqs: [
      { q: "Do hashtags count toward the 2,200 characters?", a: "Yes. The # sign and every letter count, and so do the spaces between hashtags." },
      { q: "Can I edit a caption after posting?", a: "Yes. Open the post menu and choose Edit. The same 2,200-character limit applies to the edited text." },
    ],
  },
  "json-minifier.html": {
    meta: { directAnswer: "Minifying JSON removes the spaces and line breaks between values. The data stays the same: { \"hello\": \"world\" } becomes {\"hello\":\"world\"}." },
    sections: [
      {
        h2: "What changes and what stays",
        table: {
          headers: ["Item", "After minifying"],
          rows: [
            ["Spaces and line breaks between values", "Removed"],
            ["Spaces inside quoted strings", "Kept"],
            ["Order of normal keys", "Kept"],
            ["Keys that are whole numbers, such as \"2\"", "Moved to the front, in number order"],
            ["The number 1.0", "Written as 1"],
            ["The same key used twice", "Only the last value is kept"],
          ],
        },
      },
      {
        h2: "Take care with very long numbers",
        paragraphs: [
          `The tool reads the JSON and writes it again with JavaScript. Whole numbers above 9,007,199,254,740,991 lose their last digits. For example, 12345678901234567890 becomes ${JSON.stringify(JSON.parse("12345678901234567890"))}.`,
          "Long database IDs and some social media IDs are this large. Store them as strings, in double quotes, and they stay exact.",
        ],
      },
      {
        h2: "When minifying is worth it",
        paragraphs: [
          "It helps most with files that have deep indentation and short values. It is useful for environment variables, URL parameters, log lines and database fields that need one line.",
          "For web responses, gzip or Brotli compression removes most of the repeated spaces already. Minifying first still helps, but the extra saving is small. Keep a formatted copy in your source code, because minified JSON is hard to review.",
        ],
      },
    ],
    faqs: [
      { q: "Why do I get an error message?", a: "The input is not strict JSON. Common causes are a comma after the last item, single quotes, comments and keys without quotes. The message usually gives the position of the problem." },
      { q: "Is minified JSON encrypted or hidden?", a: "No. It is the same readable text without spaces. Anyone can format it again." },
    ],
  },
  "jwt-expiry-checker.html": {
    meta: { directAnswer: "A JWT expires at the time in its exp claim, written as seconds since 1 January 1970 UTC. The tool decodes exp and iat and shows how many seconds are left." },
    sections: [
      {
        h2: "Time claims in a token",
        table: {
          headers: ["Claim", "Meaning", "Note"],
          rows: [
            ["exp", "Expiry time", "The token must be rejected at or after this time"],
            ["iat", "Issued at", "Shows the age of the token"],
            ["nbf", "Not before", "The token is not valid earlier than this time. See it in the payload text"],
          ],
        },
        paragraphs: ["Example: exp 1700003600 with iat 1700000000 is a lifetime of 3,600 seconds, or one hour. Dates on this page use the time zone of your device."],
      },
      {
        h2: "The token looks valid but the API returns 401",
        list: [
          "<strong>Clock difference:</strong> the server clock may be ahead of yours. Many libraries allow a small tolerance, but not all.",
          "<strong>Milliseconds:</strong> if exp has 13 digits, it was written in milliseconds by mistake. The date will show a year far in the future.",
          "<strong>Wrong audience or issuer:</strong> compare the aud and iss values in the payload with what the API expects.",
          "<strong>Revoked session:</strong> a server can refuse a token before exp, for example after a password change.",
        ],
      },
      {
        h2: "Decoding is not verifying",
        paragraphs: [
          "The payload is only Base64URL text, so anyone can read or write it. This page does not check the signature. A server must verify the signature before it trusts any claim.",
          "The token is decoded in your browser. Treat a live token like a password all the same, and avoid pasting it into chats or tickets.",
        ],
      },
    ],
    faqs: [
      { q: "What if there is no exp claim?", a: "The token has no expiry of its own. It stays valid until the signing key changes or the server blocks it. Most systems should set exp." },
      { q: "How long should an access token last?", a: "Common choices are 5 to 60 minutes, together with a longer refresh token. A shorter life limits the damage if a token leaks." },
    ],
  },
  "leap-year-checker.html": {
    meta: { directAnswer: "2028 is the next leap year after 2024. A leap year has 366 days because February has 29 days instead of 28." },
    sections: [
      {
        h2: "Test cases for the rule",
        table: {
          headers: ["Year", "÷ 4", "÷ 100", "÷ 400", "Result"],
          rows: [1900, 2000, 2023, 2024, 2100, 2400].map((y) => [String(y), ...[4, 100, 400].map((d) => (y % d ? "No" : "Yes")), (y % 4 === 0 && y % 100 !== 0) || y % 400 === 0 ? "Leap year" : "Not a leap year"]),
        },
        paragraphs: ["1900 and 2100 are the years that simple code gets wrong. A test that only divides by 4 marks both as leap years."],
      },
      {
        h2: "Leap years from 2024 to 2064",
        paragraphs: [`${Array.from({ length: 11 }, (_, i) => 2024 + 4 * i).join(", ")}. The sequence is broken in 2100, so there are eight years between 2096 and 2104.`],
      },
      {
        h2: "Why the extra day exists",
        paragraphs: [
          "The Earth takes about 365.2422 days to go around the Sun. A calendar of 365 days would fall behind the seasons by almost one day every four years.",
          "The Gregorian rule gives 97 leap years in every 400 years. That is an average of 365.2425 days, so the error is only about one day in 3,000 years.",
        ],
      },
      {
        h2: "Old dates",
        paragraphs: ["The tool uses the Gregorian rule for every year. That calendar began in 1582, and some countries adopted it much later. Before then, the Julian calendar treated every fourth year as a leap year, so 1500 had a 29 February in Europe."],
      },
    ],
    faqs: [
      { q: "When is a 29 February birthday celebrated in other years?", a: "People choose 28 February or 1 March. For legal age, the date depends on the law of the country." },
      { q: "How many weeks are in a leap year?", a: "52 weeks and 2 days. A normal year has 52 weeks and 1 day, which is why dates move forward by one weekday, or by two after a leap day." },
    ],
  },
  "leetspeak-converter.html": {
    meta: { directAnswer: `Leetspeak replaces letters with digits that look similar. In this tool "Hello" becomes "${leet("Hello")}" and "leet" becomes "${leet("leet")}".` },
    sections: [
      {
        h2: "The seven substitutions",
        table: { headers: ["Letter", "Digit", "Why"], rows: [["A", "4", "The shape of a capital A"], ["E", "3", "A mirrored capital E"], ["I", "1", "A single vertical line"], ["L", "1", "A single vertical line"], ["O", "0", "The same round shape"], ["S", "5", "A similar curve"], ["T", "7", "The top bar and stem"]] },
        paragraphs: ["Capital and small letters give the same digit. All other letters, spaces and punctuation stay as they are."],
      },
      {
        h2: "Examples",
        list: ["elite", "password", "noob", "Social Test"].map((w) => `${w} → ${leet(w)}`),
        paragraphs: ["I and L both become 1, so the change cannot always be reversed. The text 1337 could come from leet or from ieet. Keep the original if you need it."],
      },
      {
        h2: "Do not use it to make a password stronger",
        paragraphs: [
          `Password-guessing programs try these swaps automatically. ${leet("password")} is almost as weak as password. A long random password or several random words is much safer.`,
          "Leetspeak is fine for a game name, a team name or a puzzle. It is harder to read for people who use a screen reader, because the software speaks the digits. Avoid it in headings, links and contact details.",
        ],
      },
    ],
    faqs: [
      { q: "What does 1337 mean?", a: "It is the word leet written in digits. Leet is short for elite, and it was used by early online computer groups to describe skilled users." },
      { q: "Are there more advanced forms?", a: "Yes. Some styles use symbols, such as @ for A, $ for S or |-| for H. This tool uses only the basic digits, so the result works in most username fields." },
    ],
  },
  "levenshtein-distance.html": {
    meta: { directAnswer: `Levenshtein distance is the smallest number of single-character insertions, deletions and substitutions that turn one string into another. For "kitten" and "sitting" it is ${lev("kitten", "sitting")}.` },
    sections: [
      {
        h2: "From kitten to sitting in 3 edits",
        list: ["kitten → sitten: replace k with s", "sitten → sittin: replace e with i", "sittin → sitting: add g"],
      },
      {
        h2: "More examples with a similarity score",
        paragraphs: ["Distance alone is hard to compare between short and long words. A common score is 1 − distance ÷ length of the longer string."],
        table: {
          headers: ["First", "Second", "Distance", "Similarity"],
          rows: [["kitten", "sitting"], ["color", "colour"], ["flaw", "lawn"], ["form", "from"], ["Paris", "paris"], ["book", "book"]].map(([a, b]) => [a, b, String(lev(a, b)), `${f(100 * (1 - lev(a, b) / Math.max(a.length, b.length)))}%`]),
        },
      },
      {
        h2: "Prepare text before you compare",
        list: [
          "Case matters. Paris and paris are 1 edit apart. Convert both to lower case if case is not important.",
          "Spaces and punctuation count as characters. Remove extra spaces first.",
          "Two swapped letters cost 2, as in form and from. The Damerau version of the method counts a swap as 1.",
          "Word order has a large effect. For names such as Ana Silva and Silva Ana, sort the words first.",
        ],
      },
    ],
    faqs: [
      { q: "What distance counts as a match?", a: "It depends on the length. For words of 5 to 8 letters, 1 or 2 edits is a common limit for typing errors. For very short codes, even 1 edit can mean a different item." },
      { q: "How slow is it for long texts?", a: "The work grows with length A × length B. Two texts of 1,000 characters need about one million steps, which is fast. Whole documents need a different method, such as a line-based diff." },
    ],
  },
  "linkedin-character-counter.html": {
    meta: { directAnswer: "A LinkedIn post can have up to 3,000 characters, including spaces, links, hashtags and line breaks. That is roughly 450 to 500 English words." },
    sections: [
      {
        h2: "Limits for other LinkedIn fields",
        table: { headers: ["Field", "Characters"], rows: [["Post", "3,000"], ["Comment", "1,250"], ["Profile headline", "220"], ["About section", "2,600"]] },
        paragraphs: ["The Remaining box uses the 3,000 limit for posts. For the other fields, compare the Characters box with this table. LinkedIn can change limits, so check the field itself before you finish a long text."],
      },
      {
        h2: "Write for the See more cut",
        paragraphs: [
          "The feed shows only the first few lines, about 200 characters on many screens. The reader must tap to open the rest. Line breaks use up that space quickly, so three very short lines may be all that is visible.",
          "Say in the first sentence who the post is for and what they will learn. Do not spend it on a greeting or a row of hashtags.",
        ],
      },
      {
        h2: "Formatting that costs characters",
        list: [
          "A blank line between paragraphs counts as 2 characters. It also makes a long post much easier to read on a phone.",
          "Most emoji count as 2 here, and some count as more.",
          "Bold text from Unicode generators counts double in this tool. Many screen readers cannot read it properly.",
          "A full web address counts at its full length in this counter.",
        ],
      },
    ],
    faqs: [
      { q: "What if my text is longer than 3,000 characters?", a: "Cut examples first, or move the detail to a LinkedIn article, a document post or the first comment. An article has a far higher limit." },
      { q: "Does a mention count?", a: "Yes. The visible name counts as text. Pasting a draft with names here gives a close estimate, but the final count in LinkedIn can differ by a few characters." },
    ],
  },
  "mbps-to-mbs.html": {
    meta: { directAnswer: "Divide Mbps by 8 to get MB/s. A 100 Mbps connection can download at most 12.5 MB per second." },
    sections: [
      {
        h2: "Internet plan speeds in MB/s",
        table: { headers: ["Plan", "MB/s", "Time for 1 GB", "Time for a 50 GB game"], rows: [10, 25, 50, 100, 200, 300, 500, 1000].map((v) => [`${v} Mbps`, (v / 8).toFixed(3), dlTime(1, v), dlTime(50, v)]) },
        paragraphs: ["Times assume the full speed all the way through, with 1 GB = 1,000 MB."],
      },
      {
        h2: "Two units that look almost the same",
        paragraphs: [
          "The small b means bits and the capital B means bytes. One byte is 8 bits. Internet providers advertise megabits (Mbps) because the number is larger. Browsers, game launchers and file managers usually show megabytes (MB/s).",
          "So a download at 12 MB/s on a 100 Mbps plan is normal. It is almost the full speed of the line.",
        ],
      },
      {
        h2: "When the download is much slower than the result",
        list: [
          "Expect to lose about 5% to 10% to network overhead even on a good cable connection.",
          "Wi-Fi is often the slowest part. Test again with a cable before you call the provider.",
          "The server that sends the file may limit each download.",
          "Other devices share the same line, including phones that back up photos.",
          "An old router or cable may stop at 100 Mbps even on a faster plan.",
        ],
      },
    ],
    faqs: [
      { q: "How do I convert MB/s back to Mbps?", a: "Multiply by 8. A download at 40 MB/s uses 320 Mbps." },
      { q: "What is MiB/s?", a: "A mebibyte is 1,048,576 bytes, about 4.9% more than a megabyte. 100 Mbps is 12.5 MB/s or about 11.92 MiB/s. Some programs show MiB but label it MB." },
    ],
  },
  "netmask-to-cidr.html": {
    meta: { directAnswer: "The CIDR prefix is the number of 1 bits in the subnet mask. 255.255.255.0 has 24, so it is written as /24." },
    sections: [
      {
        h2: "Subnet mask to prefix table",
        table: { headers: ["Subnet mask", "Prefix", "Addresses", "Usable hosts"], rows: [8, 16, 20, 22, 23, 24, 25, 26, 27, 28, 29, 30].map((p) => [mask(p), `/${p}`, f(2 ** (32 - p)), f(2 ** (32 - p) - 2)]) },
        paragraphs: ["Usable hosts leave out the network address and the broadcast address. On a /31 point-to-point link both addresses can be used, and a /32 is a single address."],
      },
      {
        h2: "Convert by hand",
        paragraphs: [
          "Each 255 is 8 bits. Only nine values can appear in a mask: 0, 128, 192, 224, 240, 248, 252, 254 and 255. They stand for 0 to 8 bits in that order.",
          "Example: 255.255.240.0 is 8 + 8 + 4 + 0 = 20, so the prefix is /20.",
        ],
      },
      {
        h2: "Why a mask is rejected",
        list: [
          "<strong>Not a valid netmask:</strong> the 1 bits must all come first. 255.0.255.0 has a gap, so it has no prefix.",
          "<strong>Wildcard mask:</strong> 0.0.0.255 is the reverse form used in Cisco access lists. Subtract each number from 255 to get the normal mask, 255.255.255.0.",
          "<strong>Invalid mask:</strong> there must be four whole numbers from 0 to 255, separated by dots.",
        ],
      },
    ],
    faqs: [
      { q: "Is /23 bigger or smaller than /24?", a: "Bigger. A smaller prefix number leaves more bits for hosts. A /23 has 512 addresses, twice as many as a /24." },
      { q: "Does this work for IPv6?", a: "IPv6 does not use dotted masks. It is always written with a prefix, such as /64, so there is nothing to convert." },
    ],
  },
  "nps-calculator.html": {
    meta: { directAnswer: "NPS = % promoters − % detractors. With 60 promoters, 25 passives and 15 detractors, NPS is 45. The score runs from −100 to +100." },
    sections: [
      {
        h2: "Different answers, same score",
        table: {
          headers: ["Promoters", "Passives", "Detractors", "NPS"],
          rows: [[60, 25, 15], [45, 55, 0], [70, 5, 25], [30, 40, 30], [20, 30, 50]].map(([p, a, d]) => { const t = p + a + d; return [p, a, d, Math.round((100 * p) / t - (100 * d) / t)].map(String); }),
        },
        paragraphs: ["The first three groups all score 45, but they need different action. The third has many unhappy customers. Always report the three percentages next to the score."],
      },
      {
        h2: "Group the answers correctly",
        list: [
          "The question asks how likely a person is to recommend you, from 0 to 10.",
          "<strong>9 or 10:</strong> promoter.",
          "<strong>7 or 8:</strong> passive. They do not add or subtract, but they count in the total.",
          "<strong>0 to 6:</strong> detractor. A 6 is a detractor, which surprises many teams.",
          "Enter the number of people in each group, not the scores.",
        ],
      },
      {
        h2: "Small surveys move a lot",
        paragraphs: [
          "With 20 answers, one person who changes from promoter to detractor moves the score by 10 points. With 400 answers, the same change moves it by half a point. Do not react to a small monthly change from a small sample.",
          "Compare your score with your own past results, asked the same way at the same time. Scores differ widely between industries and countries, so a general target is less useful.",
        ],
      },
    ],
    faqs: [
      { q: "Is NPS a percentage?", a: "No. It is the difference between two percentages, so it is written as a plain number, such as 45, without a % sign." },
      { q: "What does a negative NPS mean?", a: "There are more detractors than promoters. Read the comments from people who scored 0 to 6 first, because they usually name a few repeated problems." },
    ],
  },
  "ovulation-calculator.html": {
    meta: { directAnswer: "Ovulation usually happens about 14 days before the next period. With a 28-day cycle, that is about 14 days after the first day of the last period." },
    sections: [
      {
        h2: "Estimated dates for a period that starts on January 1",
        table: { headers: ["Cycle length", "Estimated ovulation", "Fertile window"], rows: [21, 24, 26, 28, 30, 32, 35].map((c) => [`${c} days`, dayAfter(c - 14), `${dayAfter(c - 19)} to ${dayAfter(c - 13)}`]) },
        paragraphs: ["The window starts 5 days before the estimated ovulation day and ends 1 day after it."],
      },
      {
        h2: "Why the window begins before ovulation",
        paragraphs: [
          "Sperm can live for up to about 5 days in the body, while an egg can be fertilized for only about 12 to 24 hours. The days just before ovulation are therefore the most fertile ones.",
          "The time between ovulation and the next period is fairly steady for most people, although it varies. The time before ovulation changes much more. That is why the tool counts back from the next period.",
        ],
      },
      {
        h2: "When a calendar estimate is weak",
        list: [
          "Your cycle length changes by more than a few days from month to month.",
          "You recently stopped hormonal birth control, gave birth or are breastfeeding.",
          "You have a condition that affects cycles, such as PCOS or a thyroid problem.",
          "Stress, illness, travel or a large weight change can move ovulation in any single month.",
        ],
        paragraphs: ["Ovulation test strips, body temperature and cervical mucus give more direct signs than a calendar."],
      },
    ],
    faqs: [
      { q: "Can I use this to avoid pregnancy?", a: "No. The estimate can be wrong by several days, so it is not a method of birth control. Ask a clinician about reliable options." },
      { q: "When should I see a doctor about trying to conceive?", a: "Common advice is after 12 months of trying, or after 6 months if the woman is 35 or older. Go sooner if cycles are very irregular or absent." },
    ],
  },
  "payback-period.html": {
    meta: { directAnswer: "Payback period = initial investment ÷ annual cash inflow. An investment of 100,000 that returns 25,000 a year pays back in 4 years." },
    sections: [
      {
        h2: "Payback on an investment of 100,000",
        table: { headers: ["Annual inflow", "Payback in years", "In years and months"], rows: [10000, 15000, 20000, 25000, 30000, 40000, 50000].map((c) => { const mo = Math.round((100000 / c) * 12); return [f(c), (100000 / c).toFixed(2), `${Math.floor(mo / 12)} y ${mo % 12} m`]; }) },
      },
      {
        h2: "Use net cash, not sales",
        paragraphs: [
          "The inflow should be the extra cash left each year after running costs. For a machine, take the savings or extra income and subtract power, repairs, staff and tax. Do not subtract depreciation, because it is not a cash payment.",
          "Example: solar panels cost 100,000. They cut the electricity bill by 28,000 a year and need 3,000 a year in cleaning and service. The inflow is 25,000, so payback is 4 years.",
        ],
      },
      {
        h2: "If cash flow is different each year",
        paragraphs: ["This tool divides by one equal yearly amount. For uneven years, add the inflows one year at a time until the total reaches the investment. With 20,000, 30,000, 40,000 and 40,000, the total after three years is 90,000. The last 10,000 is a quarter of year four, so payback is 3.25 years."],
      },
      {
        h2: "What the number leaves out",
        list: [
          "Money received after the payback date. A project that ends in year 5 can look equal to one that runs for 20 years.",
          "The time value of money. Later cash is worth less than cash today. Net present value (NPV) or discounted payback covers this.",
          "Risk. A short payback lowers the time your money is exposed, but it is not proof of profit.",
        ],
      },
    ],
    faqs: [
      { q: "What is a good payback period?", a: "It should be clearly shorter than the useful life of the asset. A 4-year payback is strong for equipment that lasts 15 years and poor for a laptop that lasts 5." },
      { q: "Is payback the same as ROI?", a: "No. Payback tells you when the money comes back. ROI tells you how much you gain in total compared with the cost." },
    ],
  },
  "pdf-info-viewer.html": {
    meta: { directAnswer: "Choose a PDF to see its page count, file size, and the title and author saved inside the file. These fields can differ from the file name." },
    sections: [
      {
        h2: "What each field tells you",
        table: {
          headers: ["Field", "Source", "What to know"],
          rows: [
            ["Pages", "Counted from the file", "May differ from printed page numbers when a cover or preface is not numbered"],
            ["Size", "The file on your device", "Shown in KB, where 1 KB is 1,024 bytes"],
            ["Title", "Document properties", "Some browsers show it on the tab instead of the file name"],
            ["Author", "Document properties", "Often the user name of the computer that made the file"],
          ],
        },
        paragraphs: ["A dash means the field is empty. That is normal for scans and for files made by some web tools."],
      },
      {
        h2: "Check a file before you send it",
        paragraphs: [
          "A resume made from an old template can carry another person's name as author. A quotation can show the title of a different client. The reader can see both in the document properties.",
          "To correct them, open the original in Word, Google Docs or LibreOffice, change the title and author, and export the PDF again. This page only reads the fields. It does not change or remove them.",
        ],
      },
      {
        h2: "Limits",
        list: [
          "Other data, such as the creation date, keywords and the program used, is not shown.",
          "Password-protected files may fail to open, or may show unreadable text in the title and author fields.",
          "The author field is not proof of who wrote a document. Anyone can edit it.",
        ],
      },
    ],
    faqs: [
      { q: "Why is my PDF so large?", a: "Size depends on the images far more than on the page count. A ten-page scan can be larger than a 300-page text book. Reduce the image quality to shrink it." },
      { q: "Can people see my name in a PDF I share?", a: "Yes, if the program saved it as the author. Check it here, then clear the field in the original document and export again." },
    ],
  },
  "pdf-page-counter.html": {
    meta: { directAnswer: "Choose a PDF and press Count pages to get the exact number of pages. Blank pages, covers and inserted pages are all counted." },
    sections: [
      {
        h2: "From page count to sheets of paper",
        table: { headers: ["PDF pages", "One-sided", "Two-sided", "Two-sided, 2 pages per side, or booklet"], rows: [10, 25, 48, 75, 120, 250].map((p) => [String(p), ...[1, 2, 4].map((d) => `${Math.ceil(p / d)} sheets`)]) },
        paragraphs: ["A booklet has 4 pages on each folded sheet. If the page count is not a multiple of 4, blank pages are added at the end. A 25-page file needs 7 sheets and has 3 blank pages."],
      },
      {
        h2: "Why the number differs from the last page number",
        list: [
          "The cover, contents and preface may have no number or Roman numerals.",
          "Appendices can start again at 1 or use numbers such as A-1.",
          "A scan of a book often puts two book pages on one PDF page, so the count is about half.",
          "Slides printed as handouts can hold several slides on one page.",
        ],
      },
      {
        h2: "If the file cannot be read",
        paragraphs: [
          "The message Could not read PDF usually means that the file is password-protected or damaged. Bank statements and official ID downloads are often protected. Open the file in a PDF reader with its password, print it to a new PDF, and count that copy.",
          "Translators and typists normally charge by word, not by page. For a quote, count the words as well.",
        ],
      },
    ],
    faqs: [
      { q: "Can I count several files at once?", a: "No, the tool reads one file at a time. For a group of files, merge them first and count the result, or add the separate numbers." },
      { q: "Do blank pages count?", a: "Yes. The tool counts page objects, not content. Remove blank pages before you send a file to a print shop that charges per page." },
    ],
  },
  "pem-certificate-viewer.html": {
    meta: { directAnswer: "Paste a certificate that starts with -----BEGIN CERTIFICATE----- to see its subject, issuer, validity dates and serial number. The viewer reads certificates with RSA keys." },
    sections: [
      {
        h2: "How to read the output",
        table: {
          headers: ["Line", "Meaning"],
          rows: [
            ["Subject", "Who the certificate is for. CN is the common name, O the organization and C the country"],
            ["Issuer", "The certificate authority that signed it. If it equals the subject, the certificate is self-signed"],
            ["Valid from / Valid to", "The period of use, shown in the time zone of your device"],
            ["Serial", "The number the authority uses to identify or revoke it, in hexadecimal"],
          ],
        },
      },
      {
        h2: "Which text to paste",
        paragraphs: ["A PEM file is Base64 text between a BEGIN line and an END line. Include both lines. If the file holds a chain, the tool reads the first certificate only. That is normally the server certificate, followed by the intermediate ones. Paste each block separately to check them all."],
        list: [
          "<strong>BEGIN CERTIFICATE:</strong> safe to share, because it is public.",
          "<strong>BEGIN PRIVATE KEY:</strong> secret. Never paste it into any website. This tool cannot read it.",
          "<strong>BEGIN CERTIFICATE REQUEST:</strong> a CSR, not yet a certificate.",
        ],
      },
      {
        h2: "Limits to know about",
        paragraphs: [
          "Certificates with elliptic curve (ECDSA) keys give the error OID is not RSA. Many modern sites use them. For those, run openssl x509 -in cert.pem -noout -text on your computer.",
          "The tool does not list alternative names (SAN), and it does not check trust or revocation. Browsers match the site name against the SAN list, not the CN, so check that list too when a name error appears.",
        ],
      },
    ],
    faqs: [
      { q: "How do I convert a .der or .cer file to PEM?", a: "If the file is binary, run openssl x509 -inform der -in cert.cer -out cert.pem. If you can already read the BEGIN line in a text editor, it is PEM and needs no change." },
      { q: "How early should I renew a certificate?", a: "Automate it and renew when about one third of the life is left. For a 90-day certificate, that is 30 days before the end date." },
    ],
  },
  "prime-factorization.html": {
    meta: { directAnswer: "Prime factorization writes a number as a product of primes. For example, 360 = 2 × 2 × 2 × 3 × 3 × 5, or 2³ × 3² × 5." },
    sections: [
      {
        h2: "Factorizations of common numbers",
        table: { headers: ["Number", "Prime factors"], rows: [12, 36, 48, 60, 72, 84, 97, 100, 144, 1001, 1024].map((n) => { const x = factors(n); return [f(n), x.length > 1 ? x.join(" × ") : `${n} (prime)`]; }) },
      },
      {
        h2: "Factor 360 by hand",
        list: ["360 ÷ 2 = 180", "180 ÷ 2 = 90", "90 ÷ 2 = 45", "45 is odd, so try 3: 45 ÷ 3 = 15", "15 ÷ 3 = 5", "5 is prime, so stop"],
        paragraphs: ["You only need to test primes up to the square root of what is left. If none of them divides it, the rest is prime. For 97, testing 2, 3, 5 and 7 is enough, because 11 × 11 is 121."],
      },
      {
        h2: "What the factors are used for",
        paragraphs: [
          "<strong>Greatest common factor:</strong> multiply the primes that both numbers share. 48 and 60 share 2 × 2 × 3, so the result is 12.",
          "<strong>Least common multiple:</strong> take each prime at its highest power. For 48 and 60 that is 2⁴ × 3 × 5 = 240.",
          "<strong>Number of divisors:</strong> add 1 to each power and multiply. 360 is 2³ × 3² × 5¹, so it has 4 × 3 × 2 = 24 divisors.",
        ],
      },
    ],
    faqs: [
      { q: "Is 1 a prime number?", a: "No. A prime has exactly two divisors, 1 and itself. If 1 were prime, every number would have many different factorizations." },
      { q: "What is the largest number I can enter?", a: "9,007,199,254,740,991, which is 2⁵³ − 1. Above that, the browser cannot store every whole number exactly, so the answer could be wrong." },
    ],
  },
  "rent-affordability.html": {
    meta: { directAnswer: "Maximum rent = monthly gross income × 30%. On a monthly income of 80,000, that is 24,000. The rule works in any currency." },
    sections: [
      {
        h2: "Rent limit by income and percentage",
        table: { headers: ["Monthly gross income", "25%", "30%", "35%"], rows: [2500, 4000, 6000, 30000, 50000, 80000, 120000].map((i) => [f(i), ...[25, 30, 35].map((p) => f((i * p) / 100))]) },
      },
      {
        h2: "Include more than the rent",
        paragraphs: ["The 30% guideline is normally used for total housing cost. Subtract these items from the result to find the rent you can pay."],
        list: ["Electricity, gas, water and internet", "Maintenance or society charges", "Renter's insurance and parking", "Broker fee and moving cost, spread over 12 months"],
      },
      {
        h2: "When 30% is the wrong number",
        paragraphs: [
          "Gross income is before tax. If tax and other deductions take 25% of your pay, a rent of 30% of gross is really 40% of the money you receive. Enter your take-home pay for a stricter limit.",
          "Loan payments also matter. With high EMIs or student loans, try 20% to 25%. In very expensive cities many people pay more than 30%. Then lower another cost, such as a car, to keep some savings each month.",
          "On irregular income, use the average of your three lowest months, not your best one.",
        ],
      },
    ],
    faqs: [
      { q: "What is the 40 times rent rule?", a: "Some US landlords ask for a yearly income of at least 40 times the monthly rent. That is the same as 30% of gross income. A rent of $2,000 needs $80,000 a year." },
      { q: "How does it work with roommates?", a: "Use only your own income to find your share. Remember that in many leases each person can be made to pay the full rent if another person stops paying." },
    ],
  },
  "sac-code-validator.html": {
    meta: { directAnswer: "A SAC (Services Accounting Code) has 6 digits and always starts with 99. For example, 998314 is IT design and development services." },
    sections: [
      {
        h2: "SAC codes that small businesses often need",
        table: {
          headers: ["SAC", "Service"],
          rows: [
            ["998314", "IT design and development"],
            ["998313", "IT consulting and support"],
            ["998311", "Management consulting"],
            ["998222", "Accounting and bookkeeping"],
            ["998361", "Advertising"],
            ["996331", "Restaurants, cafes and similar places"],
            ["997212", "Renting of non-residential property"],
            ["996511", "Road transport of goods"],
            ["999293", "Commercial training and coaching"],
          ],
        },
        paragraphs: ["Read the full official description before you choose. Two close codes can have different conditions."],
      },
      {
        h2: "How the six digits are built",
        paragraphs: ["Take 998314. The first two digits, 99, mean services. 9983 is the heading for other professional, technical and business services. 99831 narrows it to consulting and IT services, and the last digit gives the exact service."],
      },
      {
        h2: "What a pass does and does not mean",
        list: [
          "The code has 6 digits and starts with 99, so it can be a SAC.",
          "The tool does not check that the code is in the official list. 990000 also passes.",
          "It does not give the tax rate. Many services are taxed at 18%, but some have other rates or are exempt.",
          "Goods use HSN codes, which start with 01 to 97.",
        ],
      },
    ],
    faqs: [
      { q: "Which code do I use when I sell goods and services together?", a: "If one item is clearly the main supply, its code and rate usually apply to the whole. If the items are separate, list each on its own line. Ask a GST professional about mixed supplies." },
      { q: "Does a freelancer need a SAC?", a: "If you are registered under GST, your tax invoice needs the code for your service. If you are not registered, you do not issue a GST invoice." },
    ],
  },
  "schema-markup-generator.html": {
    meta: { directAnswer: "JSON-LD schema is a block of data in a script tag of type application/ld+json. It tells search engines what a page is about, but it does not guarantee a rich result." },
    sections: [
      {
        h2: "What Google does with each type",
        table: {
          headers: ["Type", "Rich result in Google", "Use it for"],
          rows: [
            ["Article", "Can help with the headline, image and date", "News, blog posts and guides"],
            ["SoftwareApplication", "Possible, but it also needs a rating or a review", "Apps and web tools"],
            ["FAQPage", "No longer shown since May 2026", "A real question and answer page; other systems can still read it"],
            ["HowTo", "No longer shown since 2023", "Step-by-step pages; other systems can still read it"],
          ],
        },
        paragraphs: ["A message that the required fields are present means the markup is complete for this tool. It does not mean that the page will get a special result."],
      },
      {
        h2: "Edit the output before you publish",
        list: [
          "<strong>Script tag:</strong> the tool gives only the JSON. Put it inside a script tag of type application/ld+json, in the head or the body.",
          "<strong>Currency:</strong> SoftwareApplication prices are written with INR. Change priceCurrency if you sell in another currency.",
          "<strong>Article:</strong> add image, dateModified and publisher by hand. Google recommends an image and dates.",
          "<strong>Ratings:</strong> add aggregateRating only if real users gave those ratings and the page shows them.",
        ],
      },
      {
        h2: "Rules that prevent a penalty",
        paragraphs: [
          "Every fact in the markup must also be visible on the page. Hidden questions, invented reviews and wrong prices break Google's guidelines and can lead to a manual action.",
          "After you publish, run the live address in the Rich Results Test or the Schema.org validator. Check again after a redesign, because templates often lose the script.",
        ],
      },
    ],
    faqs: [
      { q: "Should I remove old FAQ markup?", a: "There is no need. Google ignores markup that it does not use. Keep it if the questions are visible on the page and the answers are still correct." },
      { q: "Can one page have two schema types?", a: "Yes. Use two script blocks, or one block with a list of items. Each must describe something that is really on that page." },
    ],
  },
  "semver-compare.html": {
    meta: { directAnswer: "Versions are compared number by number from left to right. 1.10.0 is greater than 1.9.0 because 10 is greater than 9. They are not decimal numbers." },
    sections: [
      {
        h2: "Order in practice",
        table: {
          headers: ["A", "B", "Greater", "Reason"],
          rows: [
            ["1.10.0", "1.9.0", "A", "10 is more than 9 in the minor position"],
            ["2.0.0", "1.99.99", "A", "The major number is compared first"],
            ["1.0.0-alpha", "1.0.0", "B", "A pre-release comes before the final release"],
            ["1.0.0-beta.2", "1.0.0-beta.11", "B", "Numbers in the label are compared as numbers"],
            ["1.0.0-rc.1", "1.0.0-beta.11", "A", "Text is compared in alphabetical order"],
            ["1.0.0+5", "1.0.0+9", "Equal", "Build data after the plus sign is ignored"],
          ],
        },
      },
      {
        h2: "What a change in each number promises",
        list: [
          "<strong>Major:</strong> something may break. Read the release notes before you update.",
          "<strong>Minor:</strong> new features, and old code should still work.",
          "<strong>Patch:</strong> bug fixes only.",
          "<strong>0.x versions:</strong> the project is not stable yet, so any release may break something.",
        ],
      },
      {
        h2: "Mistakes in scripts",
        paragraphs: [
          "Sorting versions as text puts 1.10.0 before 1.9.0. Use a semver library, or sort -V on Linux, for simple versions.",
          "The tool needs three numbers. It accepts a leading v, as in v1.4.2, but not 1.4 or a range such as ^1.4.2. A caret range means the version or any later one with the same major number. A tilde range allows only patch updates.",
        ],
      },
    ],
    faqs: [
      { q: "Is 1.0.0 equal to 1.0.0+build7?", a: "Yes, for ordering. Build data has no effect on which version is newer." },
      { q: "Do date versions such as 2026.4.1 work?", a: "Yes, if they have three numbers. They sort correctly, but the parts are dates, so they say nothing about breaking changes." },
    ],
  },
  "serp-snippet-preview.html": {
    meta: { directAnswer: "Aim for a title of about 50 to 60 characters and a description of about 120 to 160. Google cuts by width in pixels, not by a fixed number of characters." },
    sections: [
      {
        h2: "Practical length targets",
        table: {
          headers: ["Element", "Target", "What happens beyond it"],
          rows: [
            ["Title", "50 to 60 characters", "The end is replaced by an ellipsis, or Google shortens the title"],
            ["Description on desktop", "Up to about 155 characters", "The end is cut"],
            ["Description on mobile", "Up to about 120 characters", "It is often cut earlier than on desktop"],
            ["Display URL", "Short, readable words", "Long paths are shortened"],
          ],
        },
        paragraphs: ["Wide letters such as W and M use more space than i and l. A title in capitals is cut sooner than the same title in small letters."],
      },
      {
        h2: "What this preview shows",
        paragraphs: [
          "The preview shows your full text and counts characters. It does not cut long text, so use the counts to judge the length. Colors and layout are close to a Google result, but the real page changes with the device and the search.",
          "Put the main topic in the first 40 characters of the title and the brand at the end. If something is cut, it should be the brand.",
        ],
      },
      {
        h2: "Why Google shows a different text",
        list: [
          "Google often builds the description from the page itself when that matches the search better.",
          "It may rewrite a title that is very long, repeats words or does not match the main heading.",
          "A new title appears only after Google visits the page again. This can take days or weeks.",
          "Many pages with the same description give Google a reason to choose its own text.",
        ],
      },
    ],
    faqs: [
      { q: "Does the meta description affect ranking?", a: "Not directly. It affects whether people click. Write one clear sentence about what the page gives, with a number or fact if you have one." },
      { q: "What if I leave the description empty?", a: "Google picks text from the page. That is acceptable for very large sites, but important pages should have their own description." },
    ],
  },
  "sha1-hash.html": {
    meta: { directAnswer: `SHA-1 turns any text into 40 hex characters (160 bits). The SHA-1 of "hello" is ${sha1("hello")}. It is no longer safe for security use.` },
    sections: [
      {
        h2: "Small changes give a completely different hash",
        table: { headers: ["Input", "SHA-1"], rows: [["hello", "hello"], ["Hello", "Hello"], ["hello followed by a line break", "hello\n"], ["Empty text", ""]].map(([l, s]) => [l, sha1(s)]) },
        paragraphs: ["The third row explains many mismatches. The command echo hello | shasum adds a line break. Use printf hello | shasum to get the same result as this page."],
      },
      {
        h2: "Where SHA-1 is still acceptable",
        list: [
          "<strong>Acceptable:</strong> finding accidental file damage, cache keys, and matching an old checksum from a supplier.",
          "<strong>Not acceptable:</strong> digital signatures, certificates, or proof that nobody changed a file on purpose.",
          "<strong>Never for passwords:</strong> it is much too fast. Use Argon2, scrypt or bcrypt.",
        ],
      },
      {
        h2: "Why it was replaced",
        paragraphs: [
          "In 2017 researchers published two different PDF files with the same SHA-1 hash. Someone who can create such a pair can get one file approved and then swap in the other. Browsers had already begun to reject SHA-1 certificates.",
          "SHA-256 is the usual replacement. The US standards body NIST plans to end all use of SHA-1 by the end of 2030.",
        ],
      },
    ],
    faqs: [
      { q: "Can a SHA-1 hash be decrypted?", a: "No, a hash is not encryption. However, short or common words can be found by hashing many guesses and comparing the results." },
      { q: "Why is a Git object ID different from the SHA-1 of my file?", a: "Git adds a short header with the type and size before it hashes the content. The same file therefore gives another value here." },
    ],
  },
  "sleep-calculator.html": {
    meta: { directAnswer: "To wake at 7:00 AM after five 90-minute sleep cycles, go to bed at about 11:15 PM. That gives 7.5 hours of sleep and 15 minutes to fall asleep." },
    sections: [
      {
        h2: "Bedtimes for common wake-up times",
        table: { headers: ["Wake up", "6 cycles (9 h)", "5 cycles (7.5 h)", "4 cycles (6 h)"], rows: [330, 360, 390, 420, 450, 480].map((t) => [clock(t), ...[6, 5, 4].map((c) => clock(t - c * 90 - 15))]) },
        paragraphs: ["All times include 15 minutes to fall asleep. If you need longer, go to bed earlier by the difference."],
      },
      {
        h2: "How exact are sleep cycles?",
        paragraphs: [
          "90 minutes is an average. Real cycles last roughly 70 to 120 minutes, and they change during the night and from person to person. The tool cannot know when your cycle ends.",
          "Use the times as a plan, not as a precise target. If you feel tired at a suggested time, try 15 or 30 minutes earlier for a week and compare.",
        ],
      },
      {
        h2: "Total sleep comes first",
        list: [
          "<strong>Adults:</strong> at least 7 hours a night.",
          "<strong>Teenagers, 13 to 18:</strong> 8 to 10 hours.",
          "<strong>Children, 6 to 12:</strong> 9 to 12 hours.",
        ],
        paragraphs: ["The 3 and 4 cycle options give only 4.5 and 6 hours. They are for a rare short night. Do not cut sleep only to finish on a full cycle."],
      },
    ],
    faqs: [
      { q: "Is 6 hours better than 7 hours because it is a full cycle?", a: "No. For most adults, 7 hours is better. Any benefit from waking between cycles is small compared with an extra hour of sleep." },
      { q: "What if I sleep enough but still feel tired?", a: "Keep the same wake-up time every day for two weeks. If you still feel tired, snore loudly or stop breathing in sleep, speak to a doctor." },
    ],
  },
  "sql-string-escape.html": {
    meta: { directAnswer: "In SQL, write a single quote inside a string as two single quotes. O'Brien becomes 'O''Brien'. This is the standard form and works in all major databases." },
    sections: [
      {
        h2: "Before and after",
        table: { headers: ["Text", "Escaped", "Inside a query"], rows: ["O'Brien's data", "It's 5 o'clock", "No quotes here"].map((t) => { const e = t.replace(/'/g, "''"); return [t, e, `WHERE note = '${e}'`]; }) },
        paragraphs: ["The tool doubles the quotes in the text. It does not add the outer quotes, so type one before and one after the result. Do not use a double quote character in place of two single quotes."],
      },
      {
        h2: "Characters this tool does not change",
        list: [
          "<strong>Backslash:</strong> MySQL and MariaDB treat it as an escape character by default. Write two backslashes there. PostgreSQL and SQL Server treat it as normal text.",
          "<strong>% and _:</strong> these are wildcards in LIKE. Use an ESCAPE clause to search for them as text.",
          "<strong>Names of tables and columns:</strong> these need double quotes, backticks or square brackets, depending on the database.",
        ],
      },
      {
        h2: "Do not build application queries this way",
        paragraphs: [
          "Escaping by hand is fine for one query that you run yourself, a seed file or a data fix. It is not safe protection for a website or an app. One forgotten value opens the door to SQL injection.",
          "In code, use parameterized queries. The database receives the command and the value separately, so quotes in the value have no special meaning. Do not escape a value that you pass as a parameter, or the doubled quotes will be stored.",
        ],
      },
    ],
    faqs: [
      { q: "Why does my table now contain two quotes?", a: "The text was escaped twice, or it was escaped and then passed as a parameter. Use only one method." },
      { q: "What about curly quotes from Word?", a: "A curly apostrophe is a different character and does not end a SQL string. It needs no escape, but a search for O'Brien with a straight quote will not find it." },
    ],
  },
  "square-footage-calculator.html": {
    meta: { directAnswer: "Square feet = length in feet × width in feet. A 12 × 10 ft room is 120 square feet, or about 11.15 square meters." },
    sections: [
      {
        h2: "Common room sizes",
        table: { headers: ["Room (ft)", "Square feet", "Square meters", "Flooring with 10% extra"], rows: [[8, 10], [10, 10], [12, 10], [12, 12], [14, 16], [20, 20]].map(([a, b]) => [`${a} × ${b}`, f(a * b), f(a * b * 0.092903, 2), `${f(a * b * 1.1, 1)} sq ft`]) },
      },
      {
        h2: "Rooms that are not a rectangle",
        list: [
          "<strong>L-shape:</strong> split it into two rectangles, calculate each and add them. A 12 × 10 part and a 6 × 4 part make 144 sq ft.",
          "<strong>Triangle:</strong> calculate length × width and take half.",
          "<strong>Closet or bay:</strong> add it as its own small rectangle.",
          "<strong>Inches:</strong> divide by 12 first. 10 ft 6 in is 10.5 ft, not 10.6.",
        ],
      },
      {
        h2: "Order enough material",
        paragraphs: [
          "Add about 10% for cuts and mistakes with straight flooring or tile, and about 15% for diagonal patterns. Then round up to full boxes. Buy one spare box if the design may be discontinued.",
          "For paint you need wall area, not floor area. Add the length and width, double the sum and multiply by the wall height. A 12 × 10 ft room with 8 ft walls has 352 sq ft of wall before you subtract doors and windows.",
        ],
      },
    ],
    faqs: [
      { q: "How do I convert square feet to square yards?", a: "Divide by 9. A 120 sq ft room is 13.3 square yards, the unit often used for carpet in the US." },
      { q: "Is this the same as the area in a property listing?", a: "Not always. Listings may include walls, balconies or shared space. In India, compare carpet area with carpet area, because built-up and super built-up figures are larger." },
    ],
  },
  "svg-to-png-converter.html": {
    meta: { directAnswer: "PNG size = SVG width and height × scale. A 24 × 24 icon at scale 2 becomes a 48 × 48 PNG, and at scale 8 it becomes 192 × 192." },
    sections: [
      {
        h2: "Output size by scale",
        table: { headers: ["SVG size", "Scale 1", "Scale 2", "Scale 4", "Scale 8"], rows: [16, 24, 64, 128, 512].map((n) => [`${n} × ${n}`, ...[1, 2, 4, 8].map((s) => `${n * s} × ${n * s}`)]) },
        paragraphs: ["The largest scale is 8. To get a 1024-pixel file from a 24-pixel icon, open the SVG in a text editor and change width and height to 1024. The shapes stay sharp, because SVG stores lines and curves, not pixels."],
      },
      {
        h2: "If the size is not what you expect",
        paragraphs: ["Many exported icons have a viewBox but no width or height. The browser then chooses a default size, often 300 or 150 pixels on a side. Add width and height to the svg tag to control the result."],
      },
      {
        h2: "Missing parts in the PNG",
        list: [
          "<strong>Fonts:</strong> text uses only fonts on your device. Convert text to paths in your drawing program for the same look everywhere.",
          "<strong>Linked images:</strong> files loaded from another address are blocked. Embed them in the SVG first.",
          "<strong>Page styles:</strong> an icon copied from a website may take its color from the site. On its own it can turn black.",
          "<strong>Background:</strong> it stays transparent. White shapes seem to disappear on a white page, but they are in the file.",
        ],
      },
    ],
    faqs: [
      { q: "When is PNG better than SVG?", a: "Use PNG for app stores, email, office documents and social media, where SVG is often not accepted. Keep SVG for logos and icons on a website." },
      { q: "Can I turn the PNG back into an SVG?", a: "Not directly. A PNG has pixels only. Tracing software can guess the shapes, but the result needs cleaning, so keep the original SVG." },
    ],
  },
  "team-generator.html": {
    meta: { directAnswer: "Enter one name per line and choose the number of teams. The names are shuffled at random and dealt out in turn, so team sizes never differ by more than one person." },
    sections: [
      {
        h2: "Team sizes for common groups",
        table: {
          headers: ["People", "2 teams", "3 teams", "4 teams", "5 teams"],
          rows: [6, 10, 13, 20, 25, 30].map((n) => [String(n), ...[2, 3, 4, 5].map((t) => { const lo = Math.floor(n / t), ex = n % t; return ex ? `${ex} of ${lo + 1}, ${t - ex} of ${lo}` : `${t} of ${lo}`; })]),
        },
        paragraphs: ["To get teams of a certain size, divide the number of people by that size. For 25 people in groups of about 4, choose 6 teams. One team will have 5 people."],
      },
      {
        h2: "Random does not mean balanced",
        paragraphs: [
          "The tool knows only names, not skill, age or friendships. A random draw can put the three strongest players together. That is normal and not a fault.",
          "For even sides, run the tool in rounds. First draw only the strong players into teams, then the average players, then the beginners. Join team 1 from each round, team 2 from each round, and so on.",
        ],
      },
      {
        h2: "Make the draw fair for everyone",
        list: [
          "Agree before the draw that the first result counts. Drawing again until someone is happy is not random.",
          "Show the screen while you press the button.",
          "Check the list first. A name typed twice gets two places, and two people with the same first name need a last initial.",
          "Copy the result at once. It is not saved, and the next click replaces it.",
        ],
      },
    ],
    faqs: [
      { q: "How do I keep two people apart?", a: "The tool has no such rule. Draw the others first, then place the two people in different teams by hand." },
      { q: "Can I use it to choose pairs?", a: "Yes. Set the number of teams to half the number of people. For 12 people choose 6 teams, and each team has 2 names." },
    ],
  },
  "telegram-link.html": {
    meta: { directAnswer: "A Telegram link is https://t.me/ followed by the username, for example https://t.me/durov. Add ?text= and an encoded message to fill in the first message." },
    sections: [
      {
        h2: "Types of t.me links",
        table: {
          headers: ["Link", "Opens"],
          rows: [
            ["t.me/username", "A person, a bot, or a public group or channel"],
            ["t.me/username?text=Hello", "A chat with the message ready in the input box"],
            ["t.me/channel/123", "One post in a public channel"],
            ["t.me/+code", "A private group or channel, with an invite code"],
          ],
        },
        paragraphs: ["This tool makes the first two types. Copy post links and private invite links from the Telegram app."],
      },
      {
        h2: "The username, not the display name",
        paragraphs: [
          "The username is the unique name that starts with @. You can find or set it in Telegram under Settings. It normally has 5 to 32 characters: letters, digits and underscores. Capital letters make no difference.",
          "A display name such as Anna Smith does not work in a link. If you have no username, nobody can reach you with this kind of link.",
        ],
      },
      {
        h2: "Before you print or share the link",
        list: [
          "Test it from a second account. A link to a wrong name still opens a page, but it shows no profile.",
          "The visitor must press Send. The link only prepares the message.",
          "Old versions of the app may open the chat and ignore the message text.",
          "If you change your username, every old link stops working. Another person can later take the free name.",
        ],
      },
    ],
    faqs: [
      { q: "Does the link show my phone number?", a: "No. The link contains only the username. Whether people can see your number depends on the phone number setting under Privacy and Security." },
      { q: "Does it work for people without Telegram?", a: "They see a web page with a button to open or download Telegram. They need an account before they can write to you." },
    ],
  },
  "twitter-character-counter.html": {
    meta: { directAnswer: "A standard X (Twitter) post can have 280 characters. A link counts as 23, an emoji counts as 2, and Chinese, Japanese and Korean characters count as 2 each." },
    sections: [
      {
        h2: "How X counts characters",
        table: {
          headers: ["Text", "Counts as"],
          rows: [
            ["English and other Latin letters, digits, spaces, line breaks", "1 each"],
            ["Cyrillic, Greek, Arabic, Hebrew and Hindi letters", "1 each"],
            ["Chinese, Japanese and Korean characters", "2 each"],
            ["One emoji, also with a skin tone or a family group", "2"],
            ["Any link", "23, whatever its length"],
            ["Hashtag or mention", "Every character, with the # or @ sign"],
          ],
        },
        paragraphs: ["The counter on this page follows these rules. That is why the number can differ from the count in a word processor. A post in Japanese fits 140 characters."],
      },
      {
        h2: "Plan a post with a link",
        paragraphs: [
          "One link uses 23 characters, plus 1 for the space before it. That leaves 256 characters for your text. A URL shortener saves no space.",
          "Write the address with http:// or https:// at the start here. X also turns a plain address such as example.com into a link, but this counter then counts each letter.",
        ],
      },
      {
        h2: "If the post is too long",
        list: [
          "Remove filler words at the start, such as I think that.",
          "Move the source or the hashtags to a reply.",
          "Split the text into a thread. End each post at a complete sentence, so it still makes sense when it is shared alone.",
          "Photos and videos added in the app do not use characters.",
        ],
      },
    ],
    faqs: [
      { q: "Can paid accounts write longer posts?", a: "Yes. X Premium allows much longer posts, but the timeline shows only the start with a Show more link. The first 280 characters still matter most." },
      { q: "Do mentions in a reply count?", a: "Names that X adds automatically at the start of a reply do not count. Mentions that you type yourself do." },
    ],
  },
  "twitter-intent.html": {
    meta: { directAnswer: "An X (Twitter) intent link opens the post window with your text already written: https://twitter.com/intent/tweet?text=Your+text. The visitor still has to press Post." },
    sections: [
      {
        h2: "Parameters you can use",
        table: {
          headers: ["Parameter", "Purpose", "Example"],
          rows: [
            ["text", "The words of the post", "text=Check+out+this+tool"],
            ["url", "The page to share", "url=https%3A%2F%2Fexample.com%2F"],
            ["hashtags", "Tags without #, separated by commas", "hashtags=design,tools"],
            ["via", "An account name without @", "via=example"],
          ],
        },
        paragraphs: ["This tool puts your link at the end of the text parameter. If you leave the text empty, it uses url instead. You can add hashtags or via by hand with an & sign."],
      },
      {
        h2: "Where these links are useful",
        list: [
          "A click-to-share quote inside an article",
          "A share button that needs no script and no tracking code",
          "An email or a PDF where readers share a report",
          "An event page with the official hashtag already written",
        ],
        paragraphs: ["In HTML, use the link in a normal a tag. If you add more parameters, join them with an & sign."],
      },
      {
        h2: "Leave room in the 280 characters",
        paragraphs: [
          "Every link counts as 23 characters. With one link and one space, 256 characters are left. Aim for less than 200, so that people can add their own words.",
          "Write the text from the reader's side. A sentence that the reader would say is shared more easily than a company slogan. Open the link once before you publish it, to check accents, quotes and line breaks.",
        ],
      },
    ],
    faqs: [
      { q: "Does twitter.com still work after the change to X?", a: "Yes. The twitter.com intent address opens the post window on X. Existing links on your site do not need to be changed." },
      { q: "Can the link attach an image?", a: "No. An image cannot be passed in the link. However, X can show a preview card with a picture if the shared page has card or Open Graph tags." },
    ],
  },
  "webp-to-png-converter.html": {
    meta: { directAnswer: "Converting WebP to PNG keeps the same width, height and transparency. The PNG is usually larger, often several times larger for photos." },
    sections: [
      {
        h2: "WebP, PNG or JPG?",
        table: {
          headers: ["Format", "Best for", "Transparency", "Typical photo size"],
          rows: [
            ["WebP", "Images on websites", "Yes", "Small"],
            ["PNG", "Screenshots, logos and editing", "Yes", "Large"],
            ["JPG", "Photos for email, forms and print", "No", "Medium"],
          ],
        },
        paragraphs: ["Choose PNG when a program does not accept WebP, or when you want to edit and save the picture several times. For a photo that you only need to upload to a form, JPG is smaller."],
      },
      {
        h2: "What happens to quality",
        paragraphs: [
          "PNG is lossless, so the conversion adds no new damage. It also cannot bring back detail. If the WebP was strongly compressed, its blocks and soft edges are copied into the PNG.",
          "The larger file does not mean better quality. It only stores the same pixels in a less compact way.",
        ],
      },
      {
        h2: "Things that are not kept",
        list: [
          "<strong>Animation:</strong> an animated WebP becomes one still image.",
          "<strong>Photo details:</strong> camera data, location and copyright notes are removed. This is good for privacy, but keep the original if you need them.",
          "<strong>Size:</strong> the tool does not resize. If a form has a size limit in KB, compress the picture after conversion.",
        ],
      },
    ],
    faqs: [
      { q: "Can I just rename .webp to .png?", a: "No. The data inside is still WebP. Some programs open it anyway, but others report a damaged file." },
      { q: "Why do websites give me WebP files?", a: "WebP is smaller at similar quality, so pages load faster. When you save a picture, you get the format that the site sent." },
    ],
  },
};
