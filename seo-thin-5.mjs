/**
 * In-depth guide content for thin pages, group 5.
 * Same shape as seo-money-depth.mjs. Titles are left alone so the translated copies keep
 * their translated titles. Tables use the same formulas and constants as the tools.
 */
const f = (n, d = 1) => n.toLocaleString("en-US", { minimumFractionDigits: d, maximumFractionDigits: d });
const usd = (n, d = 0) => `$${f(n, d)}`;
const cToF = (c) => (c * 9) / 5 + 32;
const small = (n) => n.toLocaleString("en-US", n < 0.001 ? { maximumSignificantDigits: 4 } : { maximumFractionDigits: 6 });
const loanFor = (pmt, rate, years) => {
  const r = rate / 1200, n = years * 12;
  return r ? (pmt * (Math.pow(1 + r, n) - 1)) / (r * Math.pow(1 + r, n)) : pmt * n;
};
const robinson = (cm, male) => { const over = Math.max(0, cm / 2.54 - 60); return male ? 52 + 1.9 * over : 49 + 1.7 * over; };
const nest = (bal, mo, years, rate) => { let v = bal; for (let i = 0; i < years * 12; i++) v = (v + mo) * (1 + rate / 1200); return v; };
const pace = (km, min) => { const t = Math.round((min / km) * 60); return `${Math.floor(t / 60)}:${String(t % 60).padStart(2, "0")}`; };
const clock = (sec) => { const s = Math.round(sec), h = Math.floor(s / 3600), m = Math.floor((s % 3600) / 60); return h ? `${h}:${String(m).padStart(2, "0")}:${String(s % 60).padStart(2, "0")}` : `${m}:${String(s % 60).padStart(2, "0")}`; };
const tiles = (sqft, l, w, waste) => Math.ceil(((sqft * 144) / (l * w)) * (1 + waste / 100) - 1e-9);
const cdf = (z) => { // normal CDF by Simpson's rule
  const n = 2000, h = z / n; let s = 0;
  for (let i = 0; i <= n; i++) s += (i === 0 || i === n ? 1 : i % 2 ? 4 : 2) * Math.exp(-((i * h) ** 2) / 2);
  return 0.5 + (s * h) / 3 / Math.sqrt(2 * Math.PI);
};
const weekdays = (y, m) => { let n = 0; for (const d = new Date(Date.UTC(y, m, 1)); d.getUTCMonth() === m; d.setUTCDate(d.getUTCDate() + 1)) if (d.getUTCDay() % 6) n++; return n; };
const utf8 = (c) => [...new TextEncoder().encode(c)].map((b) => b.toString(16).padStart(2, "0")).join(" ");
const cp = (c) => `U+${c.codePointAt(0).toString(16).toUpperCase().padStart(4, "0")}`;
const cubicYards = (l, w, inch) => (l * w * inch) / 12 / 27;
const tons = (l, w, inch) => ((l * w * inch) / 12) * 0.05;

export const thinPageDepth5 = {
  "bytes-converter.html": {
    meta: { directAnswer: "1 MB is 1,024 KB and 1 GB is 1,024 MB in the binary system this converter uses. So 1,048,576 bytes is exactly 1 MB." },
    sections: [
      {
        h2: "Binary sizes in bytes",
        table: { headers: ["Unit", "Bytes (this converter)", "Bytes (decimal system)"], rows: [["1 KB", 1], ["1 MB", 2], ["1 GB", 3], ["1 TB", 4]].map(([u, p]) => [u, f(1024 ** p, 0), f(1000 ** p, 0)]) },
        paragraphs: ["Each binary step multiplies by 1,024, which is 2 to the power of 10. The strict names for these units are KiB, MiB, GiB and TiB, but many programs simply write KB, MB, GB and TB."],
      },
      {
        h2: "Why a 1 TB drive shows less space",
        paragraphs: [
          `Drive makers use the decimal system, so a 1 TB drive holds 1,000,000,000,000 bytes. Windows divides that by 1,024 three times and shows about ${f(1e12 / 1024 ** 3, 0)} GB. No space is missing. The two systems count differently.`,
          `The gap grows with size: about ${f((1.024 - 1) * 100)}% for KB, ${f((1.024 ** 2 - 1) * 100)}% for MB, ${f((1.024 ** 3 - 1) * 100)}% for GB and ${f((1.024 ** 4 - 1) * 100)}% for TB. Current versions of macOS show file sizes in decimal units, so the same file can show a different number there.`,
        ],
      },
      {
        h2: "Bytes are not bits",
        paragraphs: ["Internet speed is sold in megabits per second (Mbps), with a small b. One byte is 8 bits, so a 100 Mbps line moves at most 12.5 million bytes each second. This converter handles bytes only. Divide a bit value by 8 before you enter it."],
      },
    ],
    faqs: [
      { q: "How many MB are in a GB?", a: "1,024 MB in the binary system and 1,000 MB in the decimal system. Memory (RAM) is always sized in binary units." },
      { q: "What is 500 MB in GB?", a: `${small(500 / 1024)} GB with 1,024-based units, or 0.5 GB with decimal units.` },
    ],
  },
  "canonical-tag-generator.html": {
    meta: { directAnswer: "A canonical tag is one link element in the page head with rel=canonical and the preferred address in href. It tells search engines which URL is the main version of a page." },
    sections: [
      {
        h2: "When you need one",
        table: {
          headers: ["Situation", "What the canonical should point to"],
          rows: [
            ["Links with tracking parameters", "The clean URL without parameters"],
            ["Product list sorted or filtered by color or price", "Usually the unfiltered list page"],
            ["Printer version of an article", "The normal article"],
            ["Article republished on another site", "The original, if the other site agrees to add the tag"],
            ["A normal page with no copies", "Its own URL"],
          ],
        },
      },
      {
        h2: "Rules for a tag that works",
        paragraphs: ["A finished tag looks like this: &lt;link rel=\"canonical\" href=\"https://example.com/page/\" />."],
        list: [
          "Place it inside the head section. Search engines ignore a canonical in the body.",
          "Use the full address with https and the domain, not a relative path.",
          "Use one canonical tag per page. Two different tags can cause both to be ignored.",
          "Point to a page that loads with status 200 and is not blocked or marked noindex.",
          "Copy the exact form you use in your links and sitemap, including www and the final slash.",
        ],
      },
      {
        h2: "Canonical tag or redirect?",
        paragraphs: [
          "Use a 301 redirect when visitors should no longer see the old URL. Use a canonical tag when both URLs must stay open, for example a page with campaign parameters.",
          "Google treats the tag as a strong hint, not an order. If the pages are very different, or your internal links point to another URL, it may choose a different version. The URL Inspection report in Search Console shows which canonical Google selected.",
        ],
      },
    ],
    faqs: [
      { q: "Should a page have a canonical tag to itself?", a: "It is not required, but it is good practice. It protects the page when someone links to it with extra parameters." },
      { q: "Can page 2 of a list point to page 1?", a: "Usually it should not. Page 2 shows different items, so each page in the series should have its own canonical URL." },
    ],
  },
  "carbon-footprint-calculator.html": {
    meta: { directAnswer: "Monthly driving CO₂ = distance in km × kg of CO₂ per km. At 800 km a month and 0.12 kg per km, a car emits about 96 kg a month, or 1,152 kg a year." },
    sections: [
      {
        h2: "Find the right figure for your car",
        paragraphs: ["The default of 0.12 kg per km suits an efficient small gasoline car. Burning one liter of gasoline releases about 2.3 kg of CO₂, and one liter of diesel about 2.7 kg. Multiply by liters used per km to get your own factor."],
        table: {
          headers: ["Fuel use", "Gasoline, kg CO₂ per km", "Diesel, kg CO₂ per km"],
          rows: [4, 5, 6, 8, 10, 12].map((l) => [`${l} L/100 km (${f(100 / l)} km/L)`, f((l * 2.3) / 100, 3), f((l * 2.7) / 100, 3)]),
        },
      },
      {
        h2: "Example with a larger car",
        paragraphs: [`A gasoline SUV that uses 10 liters per 100 km has a factor of 0.230. Over the same 800 km it emits ${f(800 * 0.23, 0)} kg a month. That is almost twice the default result, so the car's fuel use matters as much as the distance.`],
      },
      {
        h2: "What the estimate leaves out",
        list: [
          "<strong>Fuel production:</strong> drilling, refining and transport add to the total.",
          "<strong>Making the car:</strong> the factor covers driving only.",
          "<strong>Passengers:</strong> divide the result by the number of people in the car for a per-person figure.",
          "<strong>Other sources:</strong> home energy, flights and food are not part of this tool.",
        ],
      },
    ],
    faqs: [
      { q: "What factor should I use for an electric car?", a: "Multiply the energy used per km by the CO₂ per kWh of your local electricity. For example, 0.16 kWh per km at 0.5 kg per kWh gives 0.08 kg per km." },
      { q: "Can I enter miles?", a: "Convert first. Multiply miles by 1.609 to get kilometers. For example, 500 miles is about 805 km." },
    ],
  },
  "celsius-to-fahrenheit.html": {
    meta: { directAnswer: "°F = °C × 9 ÷ 5 + 32. Normal body temperature of 37 °C is 98.6 °F, and 100 °C is 212 °F." },
    sections: [
      {
        h2: "Celsius to Fahrenheit chart",
        table: {
          headers: ["Celsius", "Fahrenheit", "What it is"],
          rows: [[-40, "Both scales are equal"], [-18, "Typical home freezer"], [0, "Water freezes"], [4, "Refrigerator"], [20, "Mild room"], [25, "Warm day"], [37, "Average body temperature"], [38, "Common threshold for fever"], [100, "Water boils at sea level"], [180, "Moderate oven"], [200, "Hot oven"], [220, "Very hot oven"]].map(([c, t]) => [`${c} °C`, `${f(cToF(c), Number.isInteger(cToF(c)) ? 0 : 1)} °F`, t].map((x) => x.replace(/^-/, "−"))),
        },
      },
      {
        h2: "A quick way to do it in your head",
        paragraphs: [
          "Double the Celsius value and add 30. For 25 °C this gives 80 °F, and the exact answer is 77 °F. The shortcut is close for weather, but the error grows at higher temperatures. At 200 °C it gives 430 °F instead of 392 °F.",
          "To go the other way, subtract 32, then multiply by 5 and divide by 9. A temperature of 86 °F is (86 − 32) × 5 ÷ 9 = 30 °C.",
        ],
      },
      {
        h2: "Converting a temperature difference",
        paragraphs: ["Do not add 32 when you convert a change in temperature. A rise of 10 °C is a rise of 18 °F, because one Celsius degree is 1.8 Fahrenheit degrees. The 32 only corrects for the different zero points of the two scales."],
      },
    ],
    faqs: [
      { q: "What is 180 °C in Fahrenheit for baking?", a: "It is 356 °F. Recipes usually round this to 350 °F, and most ovens vary by more than that difference." },
      { q: "At what temperature are Celsius and Fahrenheit the same?", a: "At −40 degrees. It is the only point where both scales show the same number." },
    ],
  },
  "days-until-calculator.html": {
    meta: { directAnswer: "The calculator counts midnights between today and the target date. Tomorrow is 1 day away, a week from today is 7 days, and past dates are shown as days since." },
    sections: [
      {
        h2: "How the count works",
        paragraphs: [
          "Today is day zero and the target date is included. If today is the 1st and the event is on the 15th, the answer is 14 days. If you also want to count today, add 1.",
          "The time of day has no effect. The result is the same in the morning and in the evening, and it changes at midnight on your own device. Leap days and clock changes are handled by the calendar in your browser.",
        ],
      },
      {
        h2: "Days in weeks and months",
        table: { headers: ["Days", "Weeks and days", "Average months"], rows: [30, 45, 60, 90, 100, 180, 365].map((d) => [String(d), `${Math.floor(d / 7)} weeks${d % 7 ? ` ${d % 7} day${d % 7 > 1 ? "s" : ""}` : ""}`, f(d / 30.4375)]) },
        paragraphs: ["Average months use 30.44 days. A deadline of three months is not always 90 days: from 1 January to 1 April is 90 days in a normal year, and from 1 July to 1 October is 92 days."],
      },
      {
        h2: "Good uses for a day count",
        list: [
          "<strong>Notice periods:</strong> check if the contract says calendar days or working days. This tool counts calendar days.",
          "<strong>Visas and passports:</strong> many rules use a number of days, and some count the first day too.",
          "<strong>Exams and events:</strong> divide the days by the number of topics to plan your study time.",
          "<strong>Returns:</strong> enter the purchase date to see how many days have passed.",
        ],
      },
    ],
    faqs: [
      { q: "Does the result include the end date?", a: "Yes. The end date is counted and today is not. This is the usual way to say how many days are left." },
      { q: "Why does another site show one day more?", a: "It probably counts both today and the target date. Check which method your deadline uses." },
    ],
  },
  "e-way-bill-format-checker.html": {
    meta: { directAnswer: "An e-way bill number (EBN) has exactly 12 digits, with no letters. This tool checks the format only. It cannot tell you if the bill is active, expired or cancelled." },
    sections: [
      {
        h2: "Do not mix up these GST numbers",
        table: {
          headers: ["Number", "Length", "Characters"],
          rows: [["E-way bill number (EBN)", "12", "Digits only"], ["GSTIN", "15", "Letters and digits"], ["Transporter ID (TRANSIN)", "15", "Letters and digits"], ["E-invoice reference (IRN)", "64", "Letters and digits"]],
        },
        paragraphs: ["Spaces are removed before the check, because printed bills often show the number in groups of four. The box accepts 12 characters, so type the number without spaces if a pasted value is cut short."],
      },
      {
        h2: "What a valid e-way bill needs",
        list: [
          "<strong>When it is required:</strong> generally for moving goods worth more than ₹50,000. Some states set other limits for movement inside the state.",
          "<strong>Part A:</strong> the GSTIN of both parties, the document number and date, the value and the HSN code.",
          "<strong>Part B:</strong> the vehicle number or transport document. For most road trips the bill is not valid until this is filled in.",
          "<strong>Validity:</strong> one day for every 200 km or part of it for normal cargo, and one day for every 20 km for over-dimensional cargo.",
        ],
      },
      {
        h2: "How to check the real status",
        paragraphs: [
          "Use the official e-way bill portal and enter the number with the date, the generator's GSTIN and the document number. The details should match the invoice and the vehicle.",
          "A bill can be cancelled within 24 hours if the goods did not move. Limits and time rules change, so confirm them on the portal before you ship.",
        ],
      },
    ],
    faqs: [
      { q: "Can a wrong number pass this check?", a: "Yes. Any 12 digits pass. The check catches missing digits, extra letters and copy mistakes, not false numbers." },
      { q: "How long is a bill for a 450 km trip valid?", a: "Three days for normal cargo: 450 ÷ 200 is 2.25, and any part counts as a full day." },
    ],
  },
  "english-number-to-words.html": {
    meta: { directAnswer: "1,234 in words is one thousand two hundred thirty-four. The converter handles negative numbers, decimals and whole numbers of up to 18 digits." },
    sections: [
      {
        h2: "Examples from the converter",
        table: {
          headers: ["Number", "In words"],
          rows: [["0", "zero"], ["21", "twenty-one"], ["110", "one hundred ten"], ["12.50", "twelve point five zero"], ["−5", "minus five"], ["1,000,000", "one million"], ["1,000,000,000", "one billion"], ["2,500,000,000", "two billion five hundred million"]],
        },
        paragraphs: ["Type the number without commas. Each group of three digits gets its own name: thousand, million, billion, trillion and quadrillion. A billion here is 1,000 million, which is the modern meaning in both American and British English."],
      },
      {
        h2: "American and British style",
        paragraphs: [
          "The result follows American style, with no \"and\" after hundred. In British and Indian English, people write \"one hundred and ten\". Both are correct, so follow the style your bank or school expects.",
          "Compound numbers from twenty-one to ninety-nine take a hyphen. Round tens such as thirty and words such as \"two hundred\" do not.",
        ],
      },
      {
        h2: "Writing an amount on a cheque",
        paragraphs: [
          "Convert only the whole number and write the cents as a fraction of 100. For $1,234.50, write \"One thousand two hundred thirty-four and 50/100\". Do not write \"point five zero\" on a cheque.",
          "Start at the left edge and draw a line through the empty space, so nobody can add words. If the words and the figures differ, banks normally follow the words.",
        ],
      },
    ],
    faqs: [
      { q: "Does it use lakh and crore?", a: "No. It uses the international system, so 100,000 is \"one hundred thousand\", not \"one lakh\"." },
      { q: "How are decimals read?", a: "Digit by digit after the word \"point\". For example, 3.14 is \"three point one four\", not \"three point fourteen\"." },
    ],
  },
  "exchange-rate.html": {
    meta: { directAnswer: "Converted amount = amount × rate, where the rate is how many units of currency B you get for 1 unit of A. At a rate of 83.25, 100 units of A is 8,325 units of B." },
    sections: [
      {
        h2: "Which way round is the rate?",
        paragraphs: [
          "The rate must say how much of the second currency you get for one unit of the first. If 1 dollar buys 83.25 rupees, enter 83.25 to convert dollars to rupees.",
          `To convert rupees to dollars, use the inverse: 1 ÷ 83.25 = ${f(1 / 83.25, 6)}. So 5,000 rupees is about ${f(5000 / 83.25, 2)} dollars. Keep at least six decimal places for small inverse rates, because rounding too early changes large amounts.`,
        ],
      },
      {
        h2: "What the bank margin costs you",
        paragraphs: ["The rate you see in a search is the mid-market rate. Banks, cards and exchange counters usually give a lower one and keep the difference. This table shows 1,000 units converted at 83.25 with different margins."],
        table: { headers: ["Margin", "Your rate", "You receive", "Cost of the margin"], rows: [0, 1, 2, 3, 5].map((m) => { const r = 83.25 * (1 - m / 100); return [`${m}%`, f(r, 4), f(1000 * r, 2), f(83250 - 1000 * r, 2)]; }) },
      },
      {
        h2: "Compare two offers fairly",
        list: [
          "Use the final amount received, not the advertised rate or fee.",
          "Subtract any fixed fee from the amount before you convert.",
          "Refuse \"pay in your home currency\" at card terminals if you want your own bank's rate. The shop's rate is often worse.",
          "Check the time of the quote. Rates move during the day.",
        ],
      },
    ],
    faqs: [
      { q: "Does this page load live rates?", a: "No. You enter the rate yourself. That lets you use the exact rate from your bank, invoice or receipt." },
      { q: "Can I use a past rate for an expense report?", a: "Yes. Enter the rate for the date your employer or tax office asks for, and keep a note of its source." },
    ],
  },
  "facebook-character-counter.html": {
    meta: { directAnswer: "A Facebook post can hold up to 63,206 characters. Long posts are shortened in the feed with a \"See more\" link, so put the main point in the first one or two lines." },
    sections: [
      {
        h2: "Facebook text lengths",
        table: {
          headers: ["Text", "Length", "Type of limit"],
          rows: [["Post", "63,206 characters", "Maximum"], ["Comment", "8,000 characters", "Maximum, as commonly reported"], ["Ad primary text", "About 125 characters", "Recommended, longer text may be shortened"], ["Short post in this tool", "250 characters or fewer", "Writing guide, not a Facebook rule"]],
        },
        paragraphs: ["Facebook can change these limits and does not show the same amount of text on every screen. For ads, check the preview in Ads Manager before you publish."],
      },
      {
        h2: "What the counter counts",
        paragraphs: [
          "Spaces, line breaks, punctuation, hashtags and links all count. Most emoji count as 2 characters, and some, such as family or flag emoji, count as more. The number can therefore be a little higher than the characters you see.",
          "The second box shows \"Short\" up to 250 characters and \"Long\" above that. A long post is not an error.",
        ],
      },
      {
        h2: "Editing a long post",
        list: [
          "<strong>First line:</strong> state the news, offer or question before any background.",
          "<strong>Line breaks:</strong> split the text into short paragraphs, because most people read on a phone.",
          "<strong>Links:</strong> once the link preview appears, you can often delete the long address from the text.",
          "<strong>Hashtags:</strong> one or two relevant tags are enough. Long lists use up space and are hard to read.",
        ],
      },
    ],
    faqs: [
      { q: "Is there a best length for a Facebook post?", a: "No single length works for every page. Test short and long versions with your own audience and compare the reach and clicks in your page insights." },
      { q: "Does a link count toward the limit?", a: "Yes, every character of the address counts if it stays in the text." },
    ],
  },
  "gas-mileage-calculator.html": {
    meta: { directAnswer: "MPG = miles driven ÷ gallons used. Driving 300 miles on 10 gallons is 30 MPG." },
    sections: [
      {
        h2: "Measure it with two fill-ups",
        paragraphs: [
          "Fill the tank until the pump clicks off and reset the trip meter. Drive as normal until the tank is at least half empty. Fill up again at the same setting. The gallons on the second receipt are the gallons you used, and the trip meter gives the miles.",
          "One tank can be misleading, because pumps stop at slightly different levels. Add the miles and gallons of three or four tanks for a better average.",
        ],
      },
      {
        h2: "Yearly fuel use by MPG",
        paragraphs: ["This table assumes 12,000 miles a year. Multiply the gallons by your local price to get the cost."],
        table: { headers: ["MPG", "Gallons a year", "Gallons per 100 miles", "Liters per 100 km"], rows: [15, 20, 25, 30, 40, 50].map((m) => [String(m), f(12000 / m, 0), f(100 / m, 2), f(235.215 / m, 1)]) },
      },
      {
        h2: "Why a few MPG matter more in a thirsty car",
        paragraphs: ["Look at the gallons column. Going from 15 to 20 MPG saves 200 gallons a year. Going from 40 to 50 MPG saves only 60 gallons. For this reason, compare cars by gallons per 100 miles, which is also printed on new car labels in the US."],
      },
    ],
    faqs: [
      { q: "Can I average the MPG of several trips?", a: "Add up all the miles and all the gallons, then divide. A simple average of the MPG numbers is wrong when the trips differ in length." },
      { q: "Are US and UK MPG the same?", a: "No. The UK gallon is about 20% larger. A car that does 30 US MPG does about 36 UK MPG." },
    ],
  },
  "gravel-calculator.html": {
    meta: { directAnswer: `Cubic yards = length (ft) × width (ft) × depth (in) ÷ 324. A 20 × 10 ft area at 3 inches deep needs ${f(cubicYards(20, 10, 3), 2)} cubic yards, or about ${f(tons(20, 10, 3), 1)} tons.` },
    sections: [
      {
        h2: "Gravel needed for common areas",
        table: {
          headers: ["Area", "Depth", "Cubic yards", "Tons (approx.)"],
          rows: [[10, 10, 2], [10, 10, 4], [20, 10, 3], [40, 10, 4], [50, 12, 4], [100, 12, 4]].map(([l, w, d]) => [`${l} × ${w} ft`, `${d} in`, f(cubicYards(l, w, d), 2), f(tons(l, w, d), 2)]),
        },
        paragraphs: ["Tons use about 100 lb per cubic foot, or 1.35 US tons per cubic yard. Real weight depends on the stone, its size and how wet it is. Ask the supplier for the weight of the product you choose."],
      },
      {
        h2: "How deep should the gravel be?",
        list: [
          "<strong>Decorative beds:</strong> about 2 inches, more with large stones.",
          "<strong>Footpaths:</strong> 2 to 3 inches over a firm base.",
          "<strong>Driveways:</strong> at least 4 inches, and often 8 to 12 inches in total over soft soil, laid in layers with larger stone at the bottom.",
        ],
      },
      {
        h2: "Before you order",
        paragraphs: [
          "Gravel settles and gets pushed into the soil. Order about 10% more than the result, and more for the lower layer of a new driveway. The calculator does not add this extra.",
          "Run the tool once for each layer if you use different stone sizes. For a curved area, split it into rectangles and add the results. For a circle, use a square with a side of 0.886 × the diameter.",
        ],
      },
    ],
    faqs: [
      { q: "How much area does one ton of gravel cover?", a: "About 120 square feet at 2 inches deep, or 80 square feet at 3 inches, using 100 lb per cubic foot." },
      { q: "Is a ton here a metric tonne?", a: "No. It is a US ton of 2,000 lb. Multiply by 0.907 to get metric tonnes." },
    ],
  },
  "gstin-format-checker.html": {
    meta: { directAnswer: "A GSTIN has 15 characters: a 2-digit state code, a 10-character PAN, a registration digit, usually the letter Z, and a check character." },
    sections: [
      {
        h2: "Reading a GSTIN",
        paragraphs: ["Take the sample 22AAAAA0000A1Z5. The first two digits, 22, are the code for Chhattisgarh. AAAAA0000A is the PAN position. The 1 means it is the first registration for that PAN in the state. Z is the default letter, and 5 is in the place of the check character."],
        table: {
          headers: ["State code", "State", "State code", "State"],
          rows: [["06", "Haryana", "24", "Gujarat"], ["07", "Delhi", "27", "Maharashtra"], ["08", "Rajasthan", "29", "Karnataka"], ["09", "Uttar Pradesh", "32", "Kerala"], ["19", "West Bengal", "33", "Tamil Nadu"], ["23", "Madhya Pradesh", "36", "Telangana"]],
        },
      },
      {
        h2: "What this check can and cannot find",
        list: [
          "It finds a missing character, a letter in a number position, or a number in a letter position.",
          "It does not test that the state code exists, so 99 would pass.",
          "It does not calculate the check character, so a single wrong digit in the PAN can still pass.",
          "It does not show if the registration is active, suspended or cancelled.",
          "UINs for embassies and some special registrations use another layout and are shown as invalid.",
        ],
      },
      {
        h2: "Before you claim input tax credit",
        paragraphs: ["Search the GSTIN on the official GST portal. Compare the legal name, the state and the status with the invoice. A supplier with branches in several states has a different GSTIN in each state, but the PAN in positions 3 to 12 stays the same."],
      },
    ],
    faqs: [
      { q: "Can I find the PAN from a GSTIN?", a: "Yes. Characters 3 to 12 are the PAN of the business or its owner." },
      { q: "Why is the letter O rejected in my number?", a: "It may be a zero. Positions 1, 2 and 8 to 11 must be digits, so O and 0 are easy to mix up there." },
    ],
  },
  "house-affordability-calculator.html": {
    meta: { directAnswer: `With $8,000 gross monthly income, 28% for housing, $50,000 down and a 7% loan over 30 years, the rough maximum price is ${usd(loanFor(2240, 7, 30) + 50000)}. Property tax and insurance are not included.` },
    sections: [
      {
        h2: "How the mortgage rate changes the price",
        paragraphs: ["All rows use the default income of $8,000 a month, a payment of $2,240 and a $50,000 down payment."],
        table: { headers: ["Rate", "Loan over 30 years", "Home price", "Home price with a 15-year loan"], rows: [4, 5, 6, 7, 8].map((r) => [`${r}%`, usd(loanFor(2240, r, 30)), usd(loanFor(2240, r, 30) + 50000), usd(loanFor(2240, r, 15) + 50000)]) },
      },
      {
        h2: "Leave room for tax and insurance",
        paragraphs: [
          "Lenders look at the whole monthly housing cost: principal, interest, property tax, home insurance and any association or mortgage insurance fee. This tool puts the full payment into principal and interest, so the price it shows is too high for most buyers.",
          `To correct for this, lower the percentage. If tax and insurance cost $600 a month, the payment left for the loan is $1,640, which is 20.5% of $8,000. Enter 20.5 and the price falls to ${usd(loanFor(1640, 7, 30) + 50000)}.`,
        ],
      },
      {
        h2: "The 28/36 guideline",
        paragraphs: ["A common US guideline keeps housing at or below 28% of gross income, and all debts together at or below 36%. With $8,000 a month that is $2,240 for housing and $2,880 for everything. If car, student and card payments are above $640, they reduce what you can spend on housing. Some loan programs accept higher ratios."],
      },
    ],
    faqs: [
      { q: "Should I use gross or net income?", a: "Use gross income, before tax, because lenders do. Then compare the payment with your take-home pay to see if it is comfortable." },
      { q: "Does the down payment raise the price one for one?", a: "Yes, in this estimate. A down payment of 20% or more can also remove private mortgage insurance on many US loans." },
    ],
  },
  "ideal-weight-calculator.html": {
    meta: { directAnswer: `The Robinson formula gives ${f(robinson(170, true))} kg for a man and ${f(robinson(170, false))} kg for a woman who is 170 cm tall. It is a reference value, not a personal target.` },
    sections: [
      {
        h2: "Robinson weight and healthy BMI range by height",
        table: {
          headers: ["Height", "Men (Robinson)", "Women (Robinson)", "BMI 18.5 to 24.9"],
          rows: [155, 160, 165, 170, 175, 180, 185, 190].map((c) => [`${c} cm`, `${f(robinson(c, true))} kg`, `${f(robinson(c, false))} kg`, `${f(18.5 * (c / 100) ** 2)}–${f(24.9 * (c / 100) ** 2)} kg`]),
        },
        paragraphs: ["The BMI column is shown for comparison. It gives a wide range because healthy people of the same height can have very different builds."],
      },
      {
        h2: "The formula",
        paragraphs: [
          "Men: 52 kg plus 1.9 kg for each inch over 5 feet. Women: 49 kg plus 1.7 kg for each inch over 5 feet. It was published in 1983 and was mainly meant to help with medicine doses.",
          "The formula starts at 5 feet (152.4 cm). For anyone shorter, the calculator shows only the base value of 52 or 49 kg, which is not useful. Use a BMI range instead.",
        ],
      },
      {
        h2: "What the number does not consider",
        list: [
          "<strong>Muscle:</strong> athletes often weigh more than the formula with low body fat.",
          "<strong>Age and frame size:</strong> the formula uses only height and sex.",
          "<strong>Pregnancy and children:</strong> it was made for adults who are not pregnant.",
        ],
      },
    ],
    faqs: [
      { q: "Why do ideal weight calculators disagree?", a: "They use different formulas, such as Robinson, Devine, Miller and Hamwi. Results can differ by several kilograms for the same person." },
      { q: "Should I try to reach my ideal weight?", a: "Do not use one number as a goal. A doctor or dietitian can look at your health, waist size and history. Get advice before any large change in weight." },
    ],
  },
  "json-to-xml-converter.html": {
    meta: { directAnswer: "Each JSON key becomes an XML element with the same name. Nested objects become nested elements, and an array becomes a repeated element." },
    sections: [
      {
        h2: "How each JSON type is converted",
        table: {
          headers: ["JSON", "XML output"],
          rows: [
            ["{\"city\":\"Pune\"}", "&lt;city>Pune&lt;/city>"],
            ["{\"user\":{\"id\":1}}", "&lt;user>&lt;id>1&lt;/id>&lt;/user>"],
            ["{\"tag\":[\"a\",\"b\"]}", "&lt;tag>a&lt;/tag>&lt;tag>b&lt;/tag>"],
            ["{\"active\":true}", "&lt;active>true&lt;/active>"],
            ["{\"note\":null}", "&lt;note>null&lt;/note>"],
            ["[1,2]", "&lt;item>1&lt;/item>&lt;item>2&lt;/item>"],
          ],
        },
        paragraphs: ["Everything is placed inside one root element, because XML allows only one element at the top level. The default example becomes &lt;root>&lt;name>Ada&lt;/name>&lt;id>42&lt;/id>&lt;/root>."],
      },
      {
        h2: "Changes you should expect",
        list: [
          "XML element names cannot contain spaces or start with a digit. \"first name\" becomes first_name and \"1st\" becomes _1st.",
          "The characters &amp; and &lt; in values are escaped, so the result stays valid XML.",
          "XML text has no types. The number 42 and the text \"42\" look the same in the output.",
          "An empty array creates no element at all.",
          "The output has no XML attributes and no line breaks. Use an XML formatter to indent it.",
        ],
      },
      {
        h2: "If the target system rejects the file",
        paragraphs: ["Many systems expect a fixed root name, a namespace or attributes. Compare the output with a sample file from that system. Then rename the root element and add the namespace by hand. For a strict schema, write a small script or use a mapping tool."],
      },
    ],
    faqs: [
      { q: "Why do I see \"Invalid JSON\"?", a: "Common causes are single quotes, a comma after the last item, keys without double quotes, and comments. JSON does not allow any of these." },
      { q: "Can I convert the XML back to the same JSON?", a: "Not exactly. Numbers and true or false come back as text, and a list with one item looks like a single value." },
    ],
  },
  "keyword-density-checker.html": {
    meta: { directAnswer: "Keyword density = times a word appears ÷ total words × 100. A word used 12 times in an 800-word article has a density of 1.5%." },
    sections: [
      {
        h2: "Reading the table",
        paragraphs: [
          "The tool counts single words of two or more characters and lists the top 25. Take this text: \"Green tea is a light tea. Many people drink green tea in the morning.\" It has 13 counted words. Tea appears 3 times (23.08%) and green 2 times (15.38%).",
          "Very common words such as the, and, for and with are hidden from the list, but they stay in the total. The words free, online, tool, tools, use and using are hidden too. If one of them is your keyword, count it with the search function of your editor.",
        ],
      },
      {
        h2: "How many times is a word used at each density?",
        table: { headers: ["Article length", "0.5%", "1%", "2%", "3%"], rows: [300, 500, 800, 1000, 1500, 2000].map((w) => [`${f(w, 0)} words`, ...[0.5, 1, 2, 3].map((p) => small((w * p) / 100))]) },
      },
      {
        h2: "There is no ideal density",
        paragraphs: [
          "Google does not publish a target density, and its spam policies warn against repeating words until the text sounds unnatural. Use the table to find problems, not to reach a number.",
          "Check two things. First, the main topic should be near the top of the list. If it is missing, the page may be off topic. Second, a word that is far above all others may need synonyms or a rewrite.",
        ],
      },
    ],
    faqs: [
      { q: "Does the tool count phrases?", a: "No. It counts single words only. For a phrase such as \"green tea\", look at each word or search for the phrase in your editor." },
      { q: "Are \"run\" and \"running\" counted together?", a: "No. Each spelling is a separate word, and so are singular and plural forms. Capital letters make no difference." },
    ],
  },
  "kmpl-calculator.html": {
    meta: { directAnswer: "Km per liter = distance ÷ fuel used. A trip of 450 km on 30 liters is 15 km/l." },
    sections: [
      {
        h2: "The tank-to-tank method",
        list: [
          "Fill the tank to the first automatic cut-off and note the odometer.",
          "Drive for at least 200 to 300 km in your usual conditions.",
          "Fill up again to the first cut-off, at the same pump if possible.",
          "The liters on this second bill are the fuel used. The odometer difference is the distance.",
        ],
        paragraphs: ["Do not rely on the fuel gauge. It is not linear in many vehicles, and half on the gauge may not be half a tank."],
      },
      {
        h2: "Km/l, L/100 km and fuel for a trip",
        table: { headers: ["Km per liter", "Liters per 100 km", "Fuel for 500 km"], rows: [10, 12, 15, 18, 20, 25, 40, 60].map((k) => [String(k), f(100 / k), `${f(500 / k)} liters`]) },
        paragraphs: ["Cars usually fall in the upper part of this table, and small motorcycles in the lower part. To find the cost per km, divide the price of one liter by your km/l. At ₹100 a liter and 15 km/l, fuel costs ₹6.67 per km."],
      },
      {
        h2: "Why you get less than the brochure figure",
        paragraphs: ["Official figures come from a laboratory test with fixed speeds and gentle acceleration. City traffic, short trips, air conditioning, low tire pressure and extra load all lower the result. If your own figure drops suddenly on the same route, check tire pressure first, and then have the brakes and air filter checked."],
      },
    ],
    faqs: [
      { q: "How do I convert km/l to MPG?", a: "Multiply by 2.352 for US MPG. For example, 15 km/l is about 35.3 US MPG, or 42.4 UK MPG." },
      { q: "Can I use this for CNG?", a: "Yes, if you enter kilograms in the fuel box. The result is then km per kg, so do not compare it directly with km per liter." },
    ],
  },
  "macro-calculator.html": {
    meta: { directAnswer: "Protein and carbohydrate have 4 calories per gram and fat has 9. A 2,000-calorie day split 30/40/30 is 150 g protein, 200 g carbs and 67 g fat." },
    sections: [
      {
        h2: "Grams for the 30/40/30 split",
        table: { headers: ["Calories", "Protein (30%)", "Carbs (40%)", "Fat (30%)"], rows: [1500, 1800, 2000, 2200, 2500, 3000].map((c) => [f(c, 0), `${Math.round((c * 0.3) / 4)} g`, `${Math.round((c * 0.4) / 4)} g`, `${Math.round((c * 0.3) / 9)} g`]) },
      },
      {
        h2: "Choosing the percentages",
        paragraphs: [
          "The US reference ranges for adults are 10 to 35% of calories from protein, 45 to 65% from carbohydrate and 20 to 35% from fat. The default split here has more protein and fewer carbs than the middle of those ranges.",
          "Percentages hide how much protein you really eat. The basic recommendation for healthy adults is 0.8 g per kg of body weight a day, and people who train often eat more. For a person of 70 kg, 0.8 g per kg is 56 g. Compare the grams with your weight, not only the percentage.",
          "If your three numbers do not add up to 100, the tool scales them. For example, 30, 30 and 30 is treated as one third each.",
        ],
      },
      {
        h2: "Using the numbers with food labels",
        paragraphs: ["Labels list grams per serving, so check the serving size first. Totals from labels often differ from the 4-4-9 rule by a few percent because of rounding and fiber. A difference of 5 to 10 g a day does not matter. Alcohol has about 7 calories per gram and does not belong to any of the three groups."],
      },
    ],
    faqs: [
      { q: "Does this tool tell me how many calories I need?", a: "No. You enter the calories. Use a TDEE calculator first to estimate your daily need." },
      { q: "Who should not follow a set macro split without advice?", a: "People with diabetes, kidney disease or an eating disorder, and anyone who is pregnant, should ask a doctor or dietitian first." },
    ],
  },
  "markup-calculator.html": {
    meta: { directAnswer: "Selling price = cost × (1 + markup ÷ 100). An item that costs $50 with a 40% markup sells for $70, which is a profit of $20." },
    sections: [
      {
        h2: "Markup and margin are different",
        paragraphs: ["Markup is profit divided by cost. Margin is profit divided by selling price. The $20 profit in the example is 40% of the $50 cost, but only 28.6% of the $70 price. If you mix them up, you will set prices too low."],
        table: { headers: ["Markup", "Price for a $50 cost", "Profit", "Margin"], rows: [10, 25, 40, 50, 75, 100, 150, 200].map((m) => [`${m}%`, usd(50 * (1 + m / 100), 2), usd((50 * m) / 100, 2), `${f((100 * m) / (100 + m))}%`]) },
      },
      {
        h2: "Find the markup for a margin you want",
        paragraphs: [
          "Markup = margin ÷ (100 − margin) × 100. For a 30% margin, the markup is 30 ÷ 70 × 100 = 42.9%. For a 50% margin, it is 100%.",
          "A margin can never reach 100% while the item has a cost, but a markup can be any size.",
        ],
      },
      {
        h2: "Put the full cost in the box",
        list: [
          "<strong>Delivery:</strong> add the shipping you pay per item.",
          "<strong>Fees:</strong> card and marketplace fees are taken from the selling price, so add an estimate.",
          "<strong>Losses:</strong> include damaged, returned or unsold items.",
          "<strong>Sales tax or VAT:</strong> leave it out. Add it after you set the price.",
        ],
      },
    ],
    faqs: [
      { q: "What discount can I give without a loss?", a: "The largest break-even discount equals the margin. With a 40% markup, a discount of 28.6% brings the $70 price back to the $50 cost." },
      { q: "Is a 100% markup double the cost?", a: "Yes. A $50 item sells for $100. Retailers often call this keystone pricing, and the margin is 50%." },
    ],
  },
  "median-calculator.html": {
    meta: { directAnswer: "The median is the middle value of a sorted list. With an even count, it is the average of the two middle values. For 3, 1, 4, 1, 5, 9, 2, 6 the median is 3.5." },
    sections: [
      {
        h2: "Worked example",
        paragraphs: [
          "Sort the default list: 1, 1, 2, 3, 4, 5, 6, 9. There are eight numbers, so the middle is between the fourth and fifth values. The median is (3 + 4) ÷ 2 = 3.5.",
          "Remove the 9 and seven numbers remain. The fourth value, 3, is now the median. No averaging is needed when the count is odd.",
        ],
      },
      {
        h2: "Median, mean and mode",
        table: {
          headers: ["Measure", "How to find it", "Result for the default list"],
          rows: [["Median", "Middle of the sorted list", "3.5"], ["Mean", "Sum ÷ count = 31 ÷ 8", "3.875"], ["Mode", "Most frequent value", "1"]],
        },
      },
      {
        h2: "When the median is the better choice",
        paragraphs: ["One extreme value can move the mean a lot, but it hardly changes the median. Take five salaries: 30,000, 32,000, 35,000, 38,000 and 200,000. The mean is 67,000, which is more than four of the five people earn. The median is 35,000 and describes the group better. This is why house prices and incomes are usually reported as medians."],
      },
      {
        h2: "Entering your numbers",
        list: [
          "Separate values with commas, spaces or new lines.",
          "Write 1500 and not 1,500. The comma would split it into 1 and 500.",
          "Words and values with symbols such as $20 or 15% are ignored.",
          "Negative numbers and decimals work.",
        ],
      },
    ],
    faqs: [
      { q: "Do repeated values count?", a: "Yes. Enter every value as many times as it appears. Removing duplicates can change the median." },
      { q: "Can the median be a number that is not in the list?", a: "Yes, with an even count. The median of 2 and 5 is 3.5." },
    ],
  },
  "mock-data-generator.html": {
    meta: { directAnswer: "The generator creates 1 to 50 rows of random test users as JSON. Each row has a name and an email address that ends in @example.test, a domain that can never receive real mail." },
    sections: [
      {
        h2: "What one row looks like",
        table: { headers: ["Field", "Example", "How it is made"], rows: [["name", "Riley Patel", "Random first name and random last name"], ["email", "riley.patel@example.test", "The same name in small letters"]] },
        paragraphs: ["The output is a JSON array. You can paste it into a mock API, a seed file or a unit test. Each press of the button creates a new random set, so save the output if a test needs the same data every time."],
      },
      {
        h2: "Expect duplicates",
        paragraphs: ["There are 7 first names and 6 last names, which makes 42 possible people. With more than 42 rows, some must repeat, and repeats are common even in short lists. If your table has a unique rule on email, add a number to each address, for example riley.patel+3@example.test."],
      },
      {
        h2: "Good habits for test data",
        list: [
          "<strong>Never copy real customers:</strong> names and emails from production can leak through logs, screenshots and test servers.",
          "<strong>Use reserved domains:</strong> .test, example.com, example.org and example.net are set aside for this purpose. A made-up domain may belong to someone.",
          "<strong>Add difficult cases by hand:</strong> include a very long name, an apostrophe as in O'Brien, accented letters, an empty value and a name with one word.",
          "<strong>Test large lists separately:</strong> 50 rows will not show slow queries or paging errors.",
        ],
      },
    ],
    faqs: [
      { q: "Are these real people?", a: "No. The names are combined at random from two short lists. Any match with a real person is a coincidence." },
      { q: "How do I get CSV instead of JSON?", a: "Paste the array into a JSON to CSV converter. Both fields are simple text, so they become two columns." },
    ],
  },
  "nanoid-generator.html": {
    meta: { directAnswer: "A standard Nano ID has 21 characters from a set of 64: letters, digits, the hyphen and the underscore. That gives 126 random bits, slightly more than the 122 bits of a UUID v4." },
    sections: [
      {
        h2: "Length and collision risk",
        paragraphs: ["Each character adds 6 random bits. The last column shows about how many IDs you can create before the chance of one duplicate reaches 1%."],
        table: { headers: ["Length", "Random bits", "IDs for a 1% chance of a duplicate"], rows: [8, 10, 12, 16, 21].map((l) => { const n = Math.sqrt(2 * 64 ** l * -Math.log(0.99)); const e = Math.floor(Math.log10(n)); return [String(l), String(l * 6), e < 9 ? `about ${f(Number(n.toPrecision(2)), 0)}` : `about ${f(n / 10 ** e)} × 10^${e}`]; }) },
      },
      {
        h2: "Nano ID or UUID?",
        list: [
          "<strong>Size:</strong> 21 characters instead of 36, which is shorter in links and logs.",
          "<strong>Links:</strong> every character is safe in a URL without encoding.",
          "<strong>Database support:</strong> many databases have a UUID type that stores 16 bytes. A Nano ID is stored as text.",
          "<strong>Order:</strong> neither Nano ID nor UUID v4 sorts by creation time. Use UUID v7 or a timestamp column if you need that.",
        ],
      },
      {
        h2: "Practical notes",
        paragraphs: [
          "The characters come from the secure random generator of your browser, not from a simple random function. Still, add a unique index in the database, so that a duplicate is refused and not stored twice.",
          "IDs are case-sensitive. Use a case-sensitive column, because some MySQL and SQL Server settings treat a and A as equal. An ID can also start with a hyphen, which some command-line programs read as an option.",
        ],
      },
    ],
    faqs: [
      { q: "Is a Nano ID safe to use as a password or secret token?", a: "The 21-character form has enough randomness for a token. Create secrets on your server and store only a hash of them." },
      { q: "Can I shorten it to 8 characters?", a: "Only for small sets, such as a few thousand items, and only with a check for duplicates." },
    ],
  },
  "nato-alphabet.html": {
    meta: { directAnswer: "The NATO alphabet gives each letter a code word: A is Alpha, B is Bravo, C is Charlie, and so on to Z for Zulu. \"Hello\" is Hotel Echo Lima Lima Oscar." },
    sections: [
      {
        h2: "The 26 code words",
        table: {
          headers: ["Letters", "Code words"],
          rows: [["A to E", "Alpha, Bravo, Charlie, Delta, Echo"], ["F to J", "Foxtrot, Golf, Hotel, India, Juliet"], ["K to O", "Kilo, Lima, Mike, November, Oscar"], ["P to T", "Papa, Quebec, Romeo, Sierra, Tango"], ["U to Z", "Uniform, Victor, Whiskey, X-ray, Yankee, Zulu"]],
        },
        paragraphs: ["The official spellings are Alfa and Juliett. They help speakers of other languages to say the words correctly. This tool uses the common English spellings Alpha and Juliet."],
      },
      {
        h2: "Why these words are used",
        paragraphs: [
          "B, C, D, E, G, P, T and V sound almost the same on a bad phone line. Each code word was chosen after tests so that it stays clear through noise and with different accents. The present list has been used in international aviation since 1956.",
          "It is also useful in daily life: booking codes, email addresses, serial numbers, license plates and Wi-Fi passwords.",
        ],
      },
      {
        h2: "Numbers and signs over the radio",
        list: [
          "Say each digit alone. For 15, say \"one five\", not \"fifteen\".",
          "Radio operators often say \"niner\" for 9, because nine can sound like five or like the German word nein.",
          "Some also say \"tree\" for 3 and \"fife\" for 5. The tool writes the normal words.",
          "The tool leaves punctuation and accented letters as they are. Say \"dash\", \"dot\" or \"at\" yourself.",
          "Capital letters are not marked. For a password, say \"capital\" before the word.",
        ],
      },
    ],
    faqs: [
      { q: "Is it the same as the phonetic alphabet in a dictionary?", a: "No. A dictionary uses the International Phonetic Alphabet, which shows how a word is pronounced. The NATO list is a spelling alphabet." },
      { q: "Do police use the same words?", a: "Not always. Some US police departments use names such as Adam, Boy and Charles." },
    ],
  },
  "overtime-calculator.html": {
    meta: { directAnswer: "Time and a half means 1.5 × the normal rate. At $20 an hour, 40 regular hours and 5 overtime hours pay $800 + $150 = $950 before tax." },
    sections: [
      {
        h2: "Pay for a week with overtime at $20 an hour",
        table: { headers: ["Overtime hours", "Overtime pay", "Gross pay with 40 regular hours"], rows: [2, 5, 8, 10, 15, 20].map((h) => [String(h), usd(h * 30, 2), usd(800 + h * 30, 2)]) },
        paragraphs: ["Each overtime hour is worth $30, not $20. To find the rate for another wage, multiply it by 1.5. For example, $17.50 becomes $26.25."],
      },
      {
        h2: "When overtime applies in the US",
        paragraphs: [
          "Under federal law, most hourly workers must get at least 1.5 times their regular rate for hours above 40 in one workweek. Each week is counted alone. An employer cannot average 30 hours in one week and 50 in the next.",
          "Some states add daily rules. California, for example, requires overtime after 8 hours in a day and double time after 12. This tool uses 1.5 for all overtime hours, so calculate double-time hours separately.",
        ],
      },
      {
        h2: "Common mistakes",
        list: [
          "<strong>Counting paid leave:</strong> holiday and sick hours usually do not count toward the 40 hours worked.",
          "<strong>Forgetting bonuses:</strong> some bonuses and shift premiums must be added to the regular rate before you multiply by 1.5.",
          "<strong>Entering 5:30 as 5.30:</strong> five hours and thirty minutes is 5.5 hours.",
          "<strong>Entering all hours as regular:</strong> put only the hours up to the limit in the first box.",
        ],
      },
    ],
    faqs: [
      { q: "Do salaried employees get overtime?", a: "Some do. In the US it depends on the salary level and the job duties. Check the current rules of the Department of Labor and your state." },
      { q: "Is overtime taxed at a higher rate?", a: "Overtime is normal wage income. More tax may be withheld in a week with high pay, but the yearly tax is based on total income. Special deductions can apply, so check the current IRS guidance." },
    ],
  },
  "period-calculator.html": {
    meta: { directAnswer: "The next period is estimated by adding your cycle length to the first day of your last period. With a 28-day cycle, a period that began on 1 March is followed by one around 29 March." },
    sections: [
      {
        h2: "How to find your cycle length",
        list: [
          "Count from the first day of one period to the day before the next one begins.",
          "Day 1 is the first day of real bleeding, not light spotting.",
          "Do this for at least three cycles and add the lengths.",
          "Divide by the number of cycles. For 27, 30 and 30 days, the average is 29.",
        ],
        paragraphs: ["Many apps start with 28 days, but this is only an average. Cycles of 21 to 35 days are common in adults, and teenagers often have longer or less regular ones."],
      },
      {
        h2: "Example dates for a period that began on 1 March",
        table: { headers: ["Cycle length", "Next period", "The one after that"], rows: [24, 26, 28, 30, 32, 35].map((c) => { const d = (n) => new Date(Date.UTC(2027, 2, 1 + n)).toLocaleDateString("en-US", { month: "long", day: "numeric", timeZone: "UTC" }); return [`${c} days`, d(c), d(2 * c)]; }) },
      },
      {
        h2: "How exact is the estimate?",
        paragraphs: [
          "The date can easily be a few days early or late. If your shortest and longest cycles differ by six days, expect the period within a window of about that size. Stress, illness, travel, weight change and some medicines can move it.",
          "Do not use this date to prevent pregnancy. It does not show when you ovulate.",
        ],
      },
    ],
    faqs: [
      { q: "My period is late. When should I take a pregnancy test?", a: "Most home tests can be used from the first day of a missed period. If the result is negative and your period still does not start, test again after a week or ask a clinician." },
      { q: "When should I see a doctor about my cycle?", a: "Ask for advice if periods stop for three months, come more often than every 21 days, last longer than 7 days, or are very heavy or painful." },
    ],
  },
  "pinterest-description-counter.html": {
    meta: { directAnswer: "Pinterest currently allows up to 800 characters in a Pin description and 100 in a title. This counter shows how many of the 800 you have left." },
    sections: [
      {
        h2: "Pin text limits",
        table: { headers: ["Field", "Limit", "Where people see it"], rows: [["Title", "100 characters", "In the feed and on the open Pin, often shortened"], ["Description", "800 characters", "On the open Pin, not in the home or search feed"], ["Comfortable length", "Up to 500 characters", "Enough for most Pins; many articles still quote it as the limit"]] },
        paragraphs: ["If the second box shows a negative number, the text is too long. Many older articles still give a limit of 500 characters. Pinterest may change its limits, so check its Pin specifications for important campaigns."],
      },
      {
        h2: "What to put in the description",
        paragraphs: [
          "Descriptions help Pinterest understand the topic of the Pin, so write them for search. Name the subject, the style and the use in normal sentences. Put the most important words first.",
          "For example: \"Small balcony garden with herbs in wooden boxes. Learn which herbs grow well in half shade and how often to water them.\" This says what is in the picture and what the reader will learn.",
        ],
      },
      {
        h2: "What to avoid",
        list: [
          "A long list of keywords or hashtags instead of sentences.",
          "The same description on every Pin that leads to one page.",
          "Promises that the linked page does not keep.",
          "Important facts only in the description. Put them on the image or in the title too, because the feed does not show the description.",
        ],
      },
    ],
    faqs: [
      { q: "Do emoji count as one character?", a: "This tool counts most emoji as 2 characters, and combined emoji as more. Leave some space if you use many." },
      { q: "Is alt text the same as the description?", a: "No. Alt text describes the image for people who use a screen reader. It has its own field when you create a Pin." },
    ],
  },
  "png-to-pdf.html": {
    meta: { directAnswer: "The tool puts one PNG on one PDF page of the same size as the image. It does not reduce the image quality or add margins, and the file is not sent to our server." },
    sections: [
      {
        h2: "Page size of the PDF",
        paragraphs: ["Each pixel becomes one PDF point, and 72 points make one inch. A screenshot therefore becomes a large page. This matters only for printing, because a PDF viewer scales the page to your screen."],
        table: { headers: ["PNG size", "PDF page in inches", "PDF page in cm"], rows: [[595, 842], [1080, 1080], [1920, 1080], [2480, 3508]].map(([w, h]) => [`${f(w, 0)} × ${f(h, 0)} px`, `${f(w / 72)} × ${f(h / 72)}`, `${f((w / 72) * 2.54)} × ${f((h / 72) * 2.54)}`]) },
      },
      {
        h2: "Printing on A4 or Letter paper",
        paragraphs: [
          "Choose \"Fit to page\" in the print window. The page is then reduced to the paper size and nothing is cut off. A PNG of 595 × 842 pixels already matches A4, but it prints with low detail.",
          "For a sharp A4 print, start with an image of about 2,480 × 3,508 pixels. That is 300 dots per inch once it is scaled to the paper.",
        ],
      },
      {
        h2: "Good to know",
        list: [
          "<strong>Transparent areas:</strong> they stay transparent in the PDF, and most viewers show them as white.",
          "<strong>Text in the image:</strong> it stays a picture. You cannot select or search it without text recognition (OCR).",
          "<strong>Several images:</strong> convert them one at a time, then join the PDF files with a merge tool.",
          "<strong>JPG files:</strong> a JPG that was renamed to .png will fail. Use a JPG to PDF converter.",
        ],
      },
    ],
    faqs: [
      { q: "Does the picture lose quality?", a: "No. PNG data is stored without loss, so each pixel stays the same." },
      { q: "Why is my PDF larger than I expected?", a: "PNG photos are large. For a photo, save it as JPG first. For screenshots and drawings, PNG is usually the better choice." },
    ],
  },
  "pregnancy-week-calculator.html": {
    meta: { directAnswer: "Pregnancy weeks are counted from the first day of your last period, not from conception. If that day was 70 days ago, you are 10 weeks and 0 days pregnant." },
    sections: [
      {
        h2: "Weeks and trimesters",
        table: {
          headers: ["Stage", "Weeks and days", "Days since last period"],
          rows: [["First trimester", "0w 0d to 13w 6d", "0 to 97"], ["Second trimester", "14w 0d to 27w 6d", "98 to 195"], ["Third trimester", "28w 0d to birth", "196 and later"], ["Full term", "39w 0d to 40w 6d", "273 to 286"], ["Estimated due date", "40w 0d", "280"]],
        },
        paragraphs: ["Sources divide the trimesters in slightly different ways, so a change of a few days is normal."],
      },
      {
        h2: "Why the count starts before conception",
        paragraphs: [
          "The first day of the last period is a date that many people know. Conception usually happens about two weeks later, and its exact day is rarely certain. At \"6 weeks pregnant\" the embryo has therefore developed for about 4 weeks.",
          "\"10 weeks and 3 days\" means that ten full weeks have passed and you are in the eleventh week. This explains why an app and a clinic may name a different week for the same day.",
        ],
      },
      {
        h2: "When this estimate can be wrong",
        list: [
          "Your cycle is much shorter or longer than 28 days, or it is irregular.",
          "You are not sure about the date, or you had bleeding that was not a period.",
          "You became pregnant soon after stopping hormonal birth control.",
          "You had IVF. Your clinic will give a date based on the embryo transfer.",
        ],
        paragraphs: ["An ultrasound in the first trimester is the most accurate way to date a pregnancy. If your doctor or midwife gives you another date, use that one."],
      },
    ],
    faqs: [
      { q: "How do I get the due date from the last period?", a: "Add 280 days, or 40 weeks. Only a small share of babies are born on that exact day." },
      { q: "How many months is 20 weeks?", a: "About four and a half months. Months have different lengths, so clinics use weeks." },
    ],
  },
  "random-picker.html": {
    meta: { directAnswer: "Every line in the list has the same chance. With 3 names each one has a 33.3% chance, and with 20 names each has 5%." },
    sections: [
      {
        h2: "Chance of being picked",
        paragraphs: ["Picks are independent, because the tool does not remove the winner. The last column shows the chance that one person is chosen at least once in five picks."],
        table: { headers: ["Names in the list", "Chance per pick", "Chosen at least once in 5 picks"], rows: [2, 3, 5, 10, 20, 30, 50].map((n) => [String(n), `${f(100 / n)}%`, `${f(100 * (1 - (1 - 1 / n) ** 5))}%`]) },
      },
      {
        h2: "Pick several different winners",
        list: [
          "Pick once and write down the name.",
          "Delete that line from the list.",
          "Pick again, and repeat until you have enough winners.",
        ],
        paragraphs: ["If you skip the second step, the same person can win twice. In a list of 10 names, that happens in one of every ten second picks."],
      },
      {
        h2: "Give someone a higher chance",
        paragraphs: [
          "Add a name on more than one line. In a list of Alice, Alice, Bob and Carol, Alice has a 50% chance. This is useful for raffles where people buy more than one ticket. It also means that you should check for accidental duplicates before a fair draw.",
          "Empty lines are ignored, and spaces before or after a name have no effect.",
        ],
      },
    ],
    faqs: [
      { q: "Is the choice really random?", a: "It uses the cryptographic random generator of your browser, which is much harder to predict than a simple random function." },
      { q: "Can I use it for an official contest?", a: "It gives a fair pick but keeps no record. Record your screen or have a witness, and check the rules for contests in your country." },
    ],
  },
  "retirement-calculator.html": {
    meta: { directAnswer: `Starting with $10,000 and adding $500 a month for 25 years at 7% a year gives about ${usd(nest(10000, 500, 25, 7))}. Your own deposits are $150,000 of that, plus the first $10,000.` },
    sections: [
      {
        h2: "Balance after different periods",
        paragraphs: ["This table uses $10,000 at the start and $500 a month. Returns are added monthly, and each deposit is made at the start of the month."],
        table: { headers: ["Years", "4% return", "6% return", "7% return", "8% return"], rows: [10, 20, 25, 30, 40].map((y) => [String(y), ...[4, 6, 7, 8].map((r) => usd(nest(10000, 500, y, r)))]) },
      },
      {
        h2: "Think about inflation",
        paragraphs: [
          `The result is in future dollars. With 3% inflation, prices about double in 24 years. The default result of ${usd(nest(10000, 500, 25, 7))} would then buy what about ${usd(nest(10000, 500, 25, 7) / 1.03 ** 25)} buys today.`,
          "An easy way to see today's value is to enter a return after inflation. If you expect 7% growth and 3% inflation, enter 4%. This is a little optimistic if your deposits do not rise with prices.",
        ],
      },
      {
        h2: "What is not in the result",
        list: [
          "<strong>Fees:</strong> subtract yearly fund fees from the return. A 1% fee turns 7% into 6%.",
          "<strong>Taxes:</strong> money from some accounts is taxed when you take it out.",
          "<strong>Employer match:</strong> add it to the monthly amount.",
          "<strong>Bad years:</strong> real returns go up and down. A steady 7% never happens in practice.",
        ],
      },
    ],
    faqs: [
      { q: "How much can I spend from my savings each year?", a: "A well-known US rule of thumb is 4% of the balance in the first year, adjusted later for inflation. For $500,000 that is $20,000. It is not a guarantee." },
      { q: "Does \"Total contributed\" include my current savings?", a: "No. It shows only the monthly deposits: the amount × 12 × the number of years." },
    ],
  },
  "reverse-sales-tax-calculator.html": {
    meta: { directAnswer: "Price before tax = total ÷ (1 + tax rate). A total of $118 with 18% tax is $100 before tax and $18 of tax." },
    sections: [
      {
        h2: "The common mistake",
        paragraphs: ["Do not subtract the percentage from the total. 18% of $118 is $21.24, which would give $96.76. That is wrong, because the tax was calculated on the price before tax and not on the total. Divide by 1.18 instead."],
      },
      {
        h2: "Tax inside a total of 100",
        paragraphs: ["Use this table as a quick check. The third column shows the tax as a part of the total. It is always smaller than the tax rate."],
        table: { headers: ["Tax rate", "Price before tax", "Tax inside 100"], rows: [5, 6.25, 7, 8.25, 10, 12, 18, 20, 25].map((r) => [`${r}%`, f(100 / (1 + r / 100), 2), f(100 - 100 / (1 + r / 100), 2)]) },
      },
      {
        h2: "When you need the price before tax",
        list: [
          "<strong>Expense claims:</strong> the receipt shows only the total, but the form asks for the tax.",
          "<strong>VAT or GST returns:</strong> you sold at a tax-inclusive price and must report the tax part.",
          "<strong>Comparing shops:</strong> one price includes tax and the other does not.",
        ],
        paragraphs: ["If a receipt mixes taxed and untaxed items, or two different rates, work out each group on its own. In the US, add the state, county and city rates together before you enter the rate."],
      },
    ],
    faqs: [
      { q: "Does this work for VAT and GST?", a: "Yes. The formula is the same for every tax that is added to a price as a percentage. Ignore the dollar sign if you use another currency." },
      { q: "Why is my result one cent different from the receipt?", a: "Shops may round the tax on each item and then add the results. The calculator rounds only once, at the end." },
    ],
  },
  "running-pace.html": {
    meta: { directAnswer: "Pace = time ÷ distance. Running 5 km in 28 minutes is 5:36 per km, or 10.71 km/h." },
    sections: [
      {
        h2: "Pace and finish times",
        table: { headers: ["Pace per km", "Speed", "5 km", "10 km", "Half marathon", "Marathon"], rows: [240, 270, 300, 330, 360, 420, 480].map((s) => [clock(s), `${f(3600 / s)} km/h`, clock(s * 5), clock(s * 10), clock(s * 21.0975), clock(s * 42.195)]) },
        paragraphs: ["The table assumes the same pace for the whole race. Most people run a marathon slower than their 10 km pace, so do not simply multiply a short result."],
      },
      {
        h2: "Entering the time",
        paragraphs: [
          `The time box uses decimal minutes. For 27 minutes and 45 seconds, enter 27.75, because 45 ÷ 60 = 0.75. That gives ${pace(5, 27.75)} per km over 5 km. Entering 27.45 would mean 27 minutes and 27 seconds.`,
          "For a run longer than one hour, multiply the hours by 60. For example, 1 hour 52 minutes is 112 minutes.",
        ],
      },
      {
        h2: "Pace per km and per mile",
        paragraphs: [`To get minutes per mile, multiply the pace in decimal minutes by 1.609. A pace of 5:36 per km is 5.6 minutes, which is about ${pace(1, 5.6 * 1.609344)} per mile. If your distance is in miles, multiply it by 1.609 before you enter it.`],
      },
    ],
    faqs: [
      { q: "Why does my watch show a different pace?", a: "GPS distance is not exact, especially near tall buildings or trees. Some watches also remove the time you stopped, while a race result uses the full time." },
      { q: "What is a good pace for a beginner?", a: "One at which you can still speak in full sentences. For many new runners this is between 6:30 and 8:00 per km, and walking breaks are fine." },
    ],
  },
  "sentence-counter.html": {
    meta: { directAnswer: "The tool counts a sentence when text ends with a period, question mark or exclamation mark followed by a space or the end of the text. It also shows words and the average words per sentence." },
    sections: [
      {
        h2: "What is counted as a sentence",
        table: {
          headers: ["Text", "Count", "Reason"],
          rows: [["It costs $3.50 now.", "1", "The point inside the number has no space after it"], ["Visit example.com today!", "1", "The same rule applies to web addresses"], ["Wait?! Yes.", "2", "Several marks together end one sentence"], ["Dr. Rao is here.", "2", "A short form with a period looks like an end"], ["A heading without a period", "1", "Joined to the text that follows it"]],
        },
        paragraphs: ["Short forms such as Dr., Mr. and e.g. add one extra sentence each when a space follows them. Subtract these if you need an exact number."],
      },
      {
        h2: "What average length tells you",
        list: [
          "<strong>Below 12 words:</strong> very easy to read, but it can sound choppy if every sentence is short.",
          "<strong>15 to 20 words:</strong> a common target for web pages, reports and email.",
          "<strong>Above 25 words:</strong> readers may lose the thread. Look for sentences to divide.",
        ],
        paragraphs: ["The average can hide one very long sentence among many short ones. Paste a single paragraph to find the difficult part."],
      },
      {
        h2: "How to shorten a long sentence",
        paragraphs: ["Look for the words and, but, which and because. One of them is often the place where a new sentence can begin. Give each sentence one idea. Then read the text aloud. If you need to breathe in the middle, the sentence is probably too long."],
      },
    ],
    faqs: [
      { q: "How many sentences are in a paragraph?", a: "Three to six is common in essays. On web pages, one to three is easier to read on a phone." },
      { q: "Are bullet points counted?", a: "Only if they end with a punctuation mark. Points without one are joined into a single sentence." },
    ],
  },
  "sitemap-xml-generator.html": {
    meta: { directAnswer: "A sitemap.xml file lists the pages you want search engines to find. One file can hold up to 50,000 URLs and 50 MB before compression." },
    sections: [
      {
        h2: "What to include and what to leave out",
        table: {
          headers: ["Include", "Leave out"],
          rows: [["Pages that load with status 200", "Redirects and deleted pages"], ["The canonical version of each page", "Copies with tracking or filter parameters"], ["Pages you want in search results", "Pages marked noindex or blocked in robots.txt"], ["Addresses in the exact form you use in links", "Login, cart and internal search pages"]],
        },
      },
      {
        h2: "Check the lastmod date",
        paragraphs: [
          "The generator writes today's date in every lastmod field. This is correct for a new site. For an older site, change each date to the day when the content really changed, or delete the field.",
          "Google uses lastmod only if it is reliable. A date that changes every day on every page is ignored. Google also ignores the priority and changefreq fields, so this tool does not add them.",
        ],
      },
      {
        h2: "Publish the file",
        list: [
          "Save the output as sitemap.xml in UTF-8 and upload it to the root folder of your site.",
          "Open the address in a browser to confirm that it loads.",
          "Add a line to robots.txt: Sitemap: https://example.com/sitemap.xml",
          "Submit the address in Google Search Console and Bing Webmaster Tools.",
        ],
        paragraphs: ["Use the same protocol and host as your live pages. If the site uses https and www, the sitemap must use them too."],
      },
    ],
    faqs: [
      { q: "Does a sitemap guarantee indexing?", a: "No. It helps search engines find pages. They still decide which pages to index, based mainly on quality and links." },
      { q: "Does a small site need a sitemap?", a: "It is optional if every page is linked from your menu or other pages. It is still useful, because Search Console then reports on the listed pages." },
    ],
  },
  "solar-savings-calculator.html": {
    meta: { directAnswer: `Yearly saving = monthly solar units × tariff × 12. A system that makes 350 kWh a month saves about ₹${f(350 * 8 * 12, 0)} a year at ₹8 per unit.` },
    sections: [
      {
        h2: "Yearly saving by output and tariff",
        table: { headers: ["Solar units a month", "₹5 per kWh", "₹8 per kWh", "₹10 per kWh"], rows: [120, 240, 350, 500, 1000].map((k) => [`${f(k, 0)} kWh`, ...[5, 8, 10].map((r) => `₹${f(k * r * 12, 0)}`)]) },
      },
      {
        h2: "How many units will your roof make?",
        paragraphs: [
          "In most of India, 1 kW of rooftop panels makes about 4 units a day, or about 120 a month. A 3 kW system therefore makes about 360 units. Output falls in the monsoon, with dust, with shade and when panels do not face south.",
          "Use a monthly average for the full year. If you enter the figure for a sunny month such as April, the yearly saving will be too high.",
        ],
      },
      {
        h2: "Use the tariff that you really avoid",
        list: [
          "<strong>Slab rates:</strong> solar removes your most expensive units first. Use the rate of your highest slab, not the average of the bill.",
          "<strong>Fixed charges:</strong> these stay on the bill even if you use no grid power.",
          "<strong>Extra units:</strong> power you send to the grid may be credited at a lower rate. This depends on the net metering rules of your state.",
        ],
      },
      {
        h2: "Simple payback time",
        paragraphs: [`Divide the cost after subsidy by the yearly saving. For example, a cost of ₹120,000 and a saving of ₹${f(33600, 0)} give ${f(120000 / 33600)} years. The estimate does not include cleaning, repairs, a new inverter or future tariff changes.`],
      },
    ],
    faqs: [
      { q: "Do panels keep the same output every year?", a: "No. Output falls slowly, often by about 0.5% to 1% a year. Product guarantees usually state the level promised after 25 years." },
      { q: "Do I save money during a power cut?", a: "A normal grid-tied system switches off during a cut for safety. You need a battery or hybrid inverter to use solar power at that time." },
    ],
  },
  "split-pdf.html": {
    meta: { directAnswer: "Enter the first and last page to save that range as a new PDF. For one page, use the same number in both boxes. The original file is not changed or uploaded to our server." },
    sections: [
      {
        h2: "Which numbers to enter",
        table: {
          headers: ["You want", "From page", "To page"],
          rows: [["Only page 7", "7", "7"], ["The first 3 pages", "1", "3"], ["Page 12 to the end of a 20-page file", "12", "20"], ["Pages 2 and 5 to 6", "Two runs: 2, then 5", "2, then 6"]],
        },
        paragraphs: ["Count from the first sheet of the file. The number printed on a page may be different if the document has a cover or an introduction with Roman numerals. The thumbnail view of your PDF viewer shows the real position."],
      },
      {
        h2: "What stays in the new file",
        list: [
          "Text stays text, so you can still search and copy it.",
          "Images keep their quality, because pages are copied and not converted.",
          "Bookmarks are not copied, and links to pages outside the range will not work.",
          "A digital signature is no longer valid, because the document has changed.",
        ],
      },
      {
        h2: "When it does not work",
        paragraphs: [
          "A PDF that needs a password cannot be split here. Open it with the password and save a copy without protection first, if you have the right to do so.",
          "Very large scans need a lot of memory. If a phone browser stops, try a computer. The tool also needs an internet connection the first time, because it loads its PDF library.",
        ],
      },
    ],
    faqs: [
      { q: "Why is one page still a large file?", a: "The page may contain a big scan or fonts that are shared by the whole document. A PDF compressor can reduce the size." },
      { q: "Can I remove a page from the middle?", a: "Yes, in two steps. Save the pages before it and the pages after it as two files, then join them with a merge tool." },
    ],
  },
  "sql-formatter.html": {
    meta: { directAnswer: "The formatter writes common SQL keywords in capitals and starts a new line before FROM, WHERE, JOIN, GROUP BY, ORDER BY, HAVING, LIMIT, SET and VALUES. It does not run or check the query." },
    sections: [
      {
        h2: "Before and after",
        table: {
          headers: ["Part of the query", "Typed", "Formatted"],
          rows: [["Columns", "select id, name", "SELECT id, name"], ["Table", "from users", "FROM users"], ["Filter", "where active = 1", "WHERE active = 1"], ["Sorting", "order by name", "ORDER BY name"]],
        },
        paragraphs: ["The four parts are typed on one line and come out on four lines. Joins such as LEFT JOIN and INNER JOIN stay together on a line of their own."],
      },
      {
        h2: "What the tool does not change",
        list: [
          "Text in quotes stays exactly as typed, so 'left' does not become 'LEFT'.",
          "Comments that start with two hyphens or stand between /* and */ are kept.",
          "Table and column names keep their upper and lower case.",
          "Less common words, such as distinct, as, union and case, keep your spelling.",
          "Subqueries are not indented, and long column lists stay on one line.",
        ],
      },
      {
        h2: "Readable queries are easier to check",
        paragraphs: [
          "With one clause per line, you can quickly see an UPDATE or DELETE that has no WHERE. Such a query changes every row in the table.",
          "Also check mixed AND and OR conditions. SQL evaluates AND before OR, so \"a OR b AND c\" means \"a OR (b AND c)\". Add brackets to make the meaning clear.",
        ],
      },
    ],
    faqs: [
      { q: "Does formatting change the result of a query?", a: "No. SQL keywords are not case-sensitive, and line breaks between words have no effect." },
      { q: "Which databases does it work with?", a: "It works with text only, so it suits the common parts of MySQL, PostgreSQL, SQL Server, SQLite and Oracle queries." },
    ],
  },
  "stopwatch.html": {
    meta: { directAnswer: "The stopwatch shows minutes, seconds and tenths of a second. Pause keeps the time, Start continues from it, and Reset clears the clock and the lap list." },
    sections: [
      {
        h2: "Reading the lap list",
        paragraphs: ["Each lap entry is the total time since the start, and the newest is at the top. To get the length of one lap, subtract the entry before it."],
        table: { headers: ["Lap", "Shown in the list", "Length of this lap"], rows: [["1", "01:32.4", "1 min 32.4 s"], ["2", "03:07.9", "1 min 35.5 s"], ["3", "04:41.2", "1 min 33.3 s"]] },
      },
      {
        h2: "How exact is it?",
        paragraphs: [
          "The time comes from the clock in your browser and not from counting screen updates. It stays correct when the page is slow or when you open another tab. The display refreshes about ten times a second.",
          "Your own reaction is the larger error. People usually need about 0.2 seconds to press a button after they see something. For short sprints, use a video or a timing gate.",
          "Do not let the computer or phone go to sleep. Some devices stop the browser clock during sleep.",
        ],
      },
      {
        h2: "Useful ways to time things",
        list: [
          "<strong>Exercise:</strong> press Lap at the end of each set to see if you slow down.",
          "<strong>Presentations:</strong> press Lap at each new section to find the part that takes too long.",
          "<strong>Cooking tests:</strong> note the total when the food is ready and use it next time.",
          "<strong>Repeated tasks:</strong> time ten items and divide by ten. This is more exact than timing one.",
        ],
      },
    ],
    faqs: [
      { q: "What happens after 60 minutes?", a: "The minutes continue: one hour and five minutes is shown as 65:00.0. There is no hours field." },
      { q: "Are the times saved?", a: "No. They disappear if you reload or close the page. Copy the lap list first if you need it." },
    ],
  },
  "syllable-counter.html": {
    meta: { directAnswer: "The tool estimates English syllables from groups of vowels in each word. \"An old silent pond\" gives 5, the length of the first line of a haiku." },
    sections: [
      {
        h2: "How the estimate works",
        list: [
          "Words of three letters or fewer count as one syllable.",
          "A silent e at the end is removed, as in \"make\".",
          "The ending -ed is silent except after d or t: \"jumped\" is 1 and \"wanted\" is 2.",
          "Each remaining vowel or pair of vowels counts as one. The letter y is a vowel, except at the start.",
        ],
      },
      {
        h2: "Words that need a check by ear",
        table: {
          headers: ["Word", "Tool result", "Dictionary count", "Reason"],
          rows: [["idea", "2", "3", "\"ea\" is read as one sound"], ["poem", "1", "2", "\"oe\" is read as one sound"], ["create", "1", "2", "\"ea\" is split in speech"], ["beautiful", "4", "3", "Three vowels in a row"], ["chocolate", "3", "2 or 3", "Many speakers drop the middle vowel"]],
        },
        paragraphs: ["Names, foreign words and numbers are also difficult. Digits are skipped, so write \"twenty\" and not \"20\"."],
      },
      {
        h2: "For poems and readability",
        paragraphs: [
          "A haiku in English usually has lines of 5, 7 and 5 syllables. Paste one line at a time, because the tool gives one total for all the text. Then say the line aloud and tap for each beat.",
          "For readability, divide syllables by words. Plain English often has about 1.4 to 1.6 syllables per word. A higher number means more long words, and small errors in single words matter less in a long text.",
        ],
      },
    ],
    faqs: [
      { q: "Can I use it for other languages?", a: "No. The rules fit English spelling, and only the letters a to z are counted." },
      { q: "How do I count syllables by hand?", a: "Put your hand under your chin and say the word slowly. Each time your chin drops, count one syllable." },
    ],
  },
  "text-diff.html": {
    meta: { directAnswer: "The tool compares two texts line by line. A minus sign marks a line that is only in Text A, a plus sign marks a line that is only in Text B, and lines without a sign are the same." },
    sections: [
      {
        h2: "Example of a result",
        table: { headers: ["Text A", "Text B", "Result"], rows: [["one", "one", "one"], ["two", "2", "− two, then + 2"], ["three", "three", "three"], ["", "four", "+ four"]] },
        paragraphs: ["A changed line appears as two entries: the old line with a minus and the new line with a plus. If you insert one line in the middle, only that line is marked. The lines after it still match."],
      },
      {
        h2: "Small differences that are easy to miss",
        list: [
          "<strong>Spaces:</strong> an extra space at the end of a line makes the lines different, even if they look the same.",
          "<strong>Capital letters:</strong> \"Total\" and \"total\" do not match.",
          "<strong>Quotes and hyphens:</strong> word processors replace straight quotes with curly ones and hyphens with dashes.",
          "<strong>Tabs:</strong> a tab and four spaces are different characters.",
        ],
      },
      {
        h2: "Getting a clearer result",
        paragraphs: [
          "The comparison is by line, not by word. In a contract or article, one line may be a full paragraph, and one changed word then marks the whole paragraph. Put each sentence on its own line first if you need more detail.",
          "Put the older version in Text A and the newer one in Text B. Plus then means added and minus means removed. A block that was moved appears as removed in one place and added in another.",
        ],
      },
    ],
    faqs: [
      { q: "What does \"(identical)\" mean?", a: "Both texts are exactly the same, including spaces and empty lines." },
      { q: "Can I compare Word or PDF files?", a: "Not directly. Copy the text from each file and paste it. Line breaks from a PDF can differ, which creates extra marks." },
    ],
  },
  "tile-calculator.html": {
    meta: { directAnswer: `Tiles = room area ÷ tile area, plus waste. A 12 × 10 ft room with 12 × 12 inch tiles and 10% waste needs ${tiles(120, 12, 12, 10)} tiles.` },
    sections: [
      {
        h2: "Tiles needed for a 120 sq ft room",
        table: { headers: ["Tile size", "No waste", "10% waste", "15% waste"], rows: [[6, 6], [12, 12], [12, 24], [18, 18], [24, 24], [6, 24]].map(([l, w]) => [`${l} × ${w} in`, ...[0, 10, 15].map((p) => String(tiles(120, l, w, p)))]) },
      },
      {
        h2: "How much waste to add",
        list: [
          "<strong>10%:</strong> straight layout in a simple rectangular room.",
          "<strong>15%:</strong> diagonal layout, or a room with many corners and pipes.",
          "<strong>15 to 20%:</strong> herringbone, large tiles in a small room, or natural stone with color differences.",
        ],
        paragraphs: ["Waste covers cut pieces and breakage. Small rooms need a higher percentage, because more of the tiles are at an edge."],
      },
      {
        h2: "From tiles to boxes",
        paragraphs: [
          "Tiles are sold in full boxes. Divide the result by the number in a box and round up. If a box holds 15 tiles, 132 tiles need 9 boxes.",
          "Buy all boxes at the same time and check that the batch or shade number is the same. Colors can differ between batches. Keep a few spare tiles for later repairs.",
          "The tool ignores the grout joint, which makes the result slightly high. For an L-shaped room, calculate two rectangles and add them. Subtract large fixed areas such as a kitchen island.",
        ],
      },
    ],
    faqs: [
      { q: "Can I use it for walls?", a: "Yes. Enter the wall width and height in feet as the room size. Calculate doors and windows separately and subtract them." },
      { q: "What if my tile is sold in millimeters?", a: "Divide by 25.4 to get inches. A 600 × 600 mm tile is about 23.6 × 23.6 inches." },
    ],
  },
  "unicode-character.html": {
    meta: { directAnswer: "Every character has a Unicode code point, written as U+ and a hexadecimal number. The letter A is U+0041 and takes one byte in UTF-8: 41." },
    sections: [
      {
        h2: "Code points and UTF-8 bytes",
        table: { headers: ["Character", "Code point", "UTF-8 bytes", "Number of bytes"], rows: ["A", "é", "न", "₹", "€", "中", "😀"].map((c) => [c, cp(c), utf8(c), String(new TextEncoder().encode(c).length)]) },
      },
      {
        h2: "Code point and bytes are not the same",
        paragraphs: [
          "The code point is the number of the character in the Unicode list. UTF-8 is one way to store that number in a file. Characters up to U+007F take 1 byte, up to U+07FF take 2, up to U+FFFF take 3, and higher ones take 4.",
          "This matters for database limits. A field of 100 bytes holds 100 English letters, but only 33 characters of Hindi or Chinese. If you see Ã© in place of é, UTF-8 bytes were read with an older encoding.",
        ],
      },
      {
        h2: "Using the code in your work",
        list: [
          "<strong>HTML:</strong> write &amp;#x20B9; for the rupee sign.",
          "<strong>CSS:</strong> write \\20B9 in a content value.",
          "<strong>JavaScript:</strong> write \\u20B9, or \\u{1F600} for codes with more than four digits.",
          "<strong>Python:</strong> write \\u20B9, or \\U0001F600 with eight digits.",
        ],
      },
      {
        h2: "One character on the screen can be several codes",
        paragraphs: ["The box takes a single character. Flags, family emoji and emoji with a skin tone are made of several code points and do not fit. An accented letter can also be stored as a letter plus a separate accent. In that case, the tool shows the first code point only."],
      },
    ],
    faqs: [
      { q: "How do I type a character from its code?", a: "In Microsoft Word on Windows, type the code, for example 20B9, and press Alt + X. In HTML, use the numeric form shown above." },
      { q: "Is Unicode the same as ASCII?", a: "The first 128 code points are the same as ASCII. Unicode adds the letters and signs of most other writing systems." },
    ],
  },
  "utm-builder.html": {
    meta: { directAnswer: "UTM parameters are labels at the end of a link, such as ?utm_source=newsletter&utm_medium=email&utm_campaign=launch. Analytics tools read them to show where a visitor came from." },
    sections: [
      {
        h2: "What goes in each field",
        table: {
          headers: ["Channel", "utm_source", "utm_medium", "utm_campaign"],
          rows: [["Email newsletter", "newsletter", "email", "march_offer"], ["Paid search ad", "google", "cpc", "brand_india"], ["Post on Instagram", "instagram", "social", "new_colors"], ["QR code on a poster", "poster", "qr", "store_opening"], ["Partner website", "partner_name", "referral", "spring_guide"]],
        },
        paragraphs: ["Source is the place, medium is the type of channel, and campaign is the reason for the link. Standard medium names such as email, cpc and social help Google Analytics to put the visit in the right channel group."],
      },
      {
        h2: "Rules that keep your reports clean",
        list: [
          "Use small letters only. Analytics treats Email and email as two different values.",
          "Use an underscore or hyphen instead of a space. This tool turns a space into a plus sign.",
          "Keep a shared list of the names you use, so that nobody invents a new spelling.",
          "Never put names, email addresses or phone numbers in a link. The values are visible to everyone.",
        ],
      },
      {
        h2: "Where not to use them",
        paragraphs: [
          "Do not add UTM parameters to links inside your own site. They replace the original source, and you lose the information about how the visitor arrived.",
          "The tool keeps other parameters and the # part of the address in the correct order. The page needs a canonical tag to its clean address, so search engines do not treat the tagged link as a separate page.",
        ],
      },
    ],
    faqs: [
      { q: "Are all three fields required?", a: "The link works without them. For useful reports, fill in source, medium and campaign each time. The tool leaves out empty fields." },
      { q: "Do UTM parameters change the page?", a: "Normally not. The page looks the same. Test the link once, because a few old websites show an error for unknown parameters." },
    ],
  },
  "vcard-generator.html": {
    meta: { directAnswer: "A vCard (.vcf) is a small text file with contact details. Phones, Outlook, Gmail and Apple Contacts can import it, so nobody has to type your number." },
    sections: [
      {
        h2: "Lines in the file",
        table: {
          headers: ["Line", "Meaning", "Default example"],
          rows: [["VERSION", "Format version", "3.0"], ["FN", "Full name as displayed", "Ada Lovelace"], ["N", "Family name, then given name", "Lovelace;Ada;;;"], ["ORG", "Company", "Example Co"], ["TEL", "Phone number", "+1-555-0100"], ["EMAIL", "Email address", "ada@example.com"]],
        },
        paragraphs: ["The tool uses version 3.0 because old and new phones both read it."],
      },
      {
        h2: "Check the name field",
        paragraphs: [
          "The first word becomes the given name and all other words become the family name. For \"Mary Jane Watson\", the file has Mary as the given name and Jane Watson as the family name. For names written with the family name first, the order will be wrong.",
          "To correct it, open the .vcf file in a text editor and change the N line. The FN line controls what most phones show, so it can stay as it is.",
        ],
      },
      {
        h2: "Share the card",
        list: [
          "<strong>Phone number:</strong> write it with the country code, such as +91 or +1, so it works from abroad.",
          "<strong>Email or chat:</strong> attach the .vcf file. The other person opens it and taps to save.",
          "<strong>QR code:</strong> paste the text into a QR code generator. Keep the card short, because more text makes the code harder to scan.",
          "<strong>Privacy:</strong> do not put a private number on a card that you publish on a website.",
        ],
      },
    ],
    faqs: [
      { q: "Can I put several contacts in one file?", a: "Yes. Copy the text of each card into one file, one after another. Each must have its own BEGIN and END lines." },
      { q: "Can I add an address or photo?", a: "Not in this tool. You can add a line such as TITLE:Engineer or URL:example.com by hand before the END line." },
    ],
  },
  "what-is-my-ip.html": {
    meta: { directAnswer: "The number above is the public IPv4 address that websites see when you connect. It normally belongs to your router or mobile network, not to your single device." },
    sections: [
      {
        h2: "Public and private addresses",
        table: {
          headers: ["Address", "Type", "Where you see it"],
          rows: [["10.0.0.0 to 10.255.255.255", "Private", "Office networks"], ["172.16.0.0 to 172.31.255.255", "Private", "Office and virtual networks"], ["192.168.0.0 to 192.168.255.255", "Private", "Home Wi-Fi"], ["100.64.0.0 to 100.127.255.255", "Shared by the provider", "Some mobile and fiber connections"], ["Most other IPv4 addresses", "Public", "This page"]],
        },
        paragraphs: ["Your phone and laptop have different private addresses at home, but this page shows the same public address for both."],
      },
      {
        h2: "What someone can learn from it",
        paragraphs: [
          "A public IP address shows your internet provider and an approximate area, often a city or region. It does not show your name or street address. The location can be wrong by a large distance, especially on mobile networks.",
          "Only the provider can connect the address with a customer, usually after a legal request.",
        ],
      },
      {
        h2: "Why the number changes",
        list: [
          "<strong>Dynamic address:</strong> many providers give you a new one after a router restart or after some days.",
          "<strong>VPN:</strong> the page then shows the address of the VPN server. This is a simple test that the VPN works.",
          "<strong>Mobile data:</strong> when you leave Wi-Fi, you use the address of the mobile network.",
          "<strong>Fixed address:</strong> if you run a server at home, ask the provider for a static IP.",
        ],
      },
    ],
    faqs: [
      { q: "Why does another site show a long address with colons?", a: "That is an IPv6 address. Many connections have both types. This page asks a service that returns IPv4 only." },
      { q: "Who receives my IP address when I use this page?", a: "Your browser asks ipify.org, which must see the address to return it. Every website you open sees it as well." },
    ],
  },
  "work-days.html": {
    meta: { directAnswer: "The calculator counts Monday to Friday and includes both the start and the end date. From a Monday to the Friday of the same week is 5 work days." },
    sections: [
      {
        h2: "Work days in each month of 2027",
        table: { headers: ["Month", "Weekdays", "Month", "Weekdays"], rows: [0, 1, 2, 3, 4, 5].map((m) => [m, m + 6].flatMap((x) => [new Date(Date.UTC(2027, x, 1)).toLocaleDateString("en-US", { month: "long", timeZone: "UTC" }), String(weekdays(2027, x))])) },
        paragraphs: [`The year has ${[...Array(12).keys()].reduce((s, m) => s + weekdays(2027, m), 0)} weekdays in total. Public holidays are not removed.`],
      },
      {
        h2: "Remove holidays yourself",
        paragraphs: ["The tool does not know public holidays, because they differ by country, state and company. Count the holidays that fall on a weekday in your period and subtract them. A holiday on a Saturday or Sunday changes nothing, unless your employer gives another day for it."],
      },
      {
        h2: "Include or exclude the first day?",
        list: [
          "<strong>Leave requests:</strong> count both days, as this tool does. Monday to Wednesday is 3 days of leave.",
          "<strong>Delivery times:</strong> \"5 working days\" usually starts on the day after the order. Subtract 1 if the order day is a weekday.",
          "<strong>Contracts:</strong> read how the notice period is defined. Some start on the next working day.",
        ],
        paragraphs: ["If you enter the dates in the wrong order, the tool swaps them and gives the same result."],
      },
    ],
    faqs: [
      { q: "How many work days are in four weeks?", a: "Exactly 20. Any period of 28 days has 20 weekdays, whichever day it starts on." },
      { q: "Can I count a six-day week?", a: "Not directly. Count the Saturdays in your period on a calendar and add them to the result." },
    ],
  },
  "xml-formatter.html": {
    meta: { directAnswer: "The formatter puts each XML element on its own line and indents child elements by two spaces. It also reports an error if the XML is not well-formed." },
    sections: [
      {
        h2: "Fixing \"Invalid XML\"",
        table: {
          headers: ["Problem", "Wrong", "Correct"],
          rows: [["Bare ampersand", "Tom & Co", "Tom &amp;amp; Co"], ["Tags closed in the wrong order", "&lt;a>&lt;b>&lt;/a>&lt;/b>", "&lt;a>&lt;b>&lt;/b>&lt;/a>"], ["Different capital letters", "&lt;Item>&lt;/item>", "&lt;item>&lt;/item>"], ["Attribute without quotes", "&lt;item id=1>", "&lt;item id=\"1\">"], ["Two top-level elements", "&lt;a/>&lt;b/>", "&lt;r>&lt;a/>&lt;b/>&lt;/r>"]],
        },
        paragraphs: ["Also check for a space or empty line before the &lt;?xml line. The declaration must be the first thing in the file."],
      },
      {
        h2: "What changes in the output",
        list: [
          "An element with only text stays on one line, and its text is not changed.",
          "Comments, CDATA sections, attributes and the XML declaration are kept.",
          "An element with no content is written in the short form, such as &lt;note/>.",
          "A DOCTYPE line is not copied. Add it again by hand if your file needs one.",
        ],
      },
      {
        h2: "Be careful with mixed content",
        paragraphs: [
          "Some documents place text and tags side by side, as in &lt;p>Hello &lt;b>Ada&lt;/b>, welcome&lt;/p>. The formatter puts each part on a new line, which adds spaces inside the paragraph. This is fine for reading, but do not save the result over the original of an XHTML or DocBook file.",
          "Well-formed does not mean valid for your system. This tool does not test the file against an XSD schema or DTD.",
        ],
      },
    ],
    faqs: [
      { q: "Does it change the order of attributes or elements?", a: "No. Everything stays in the original order." },
      { q: "Can I format an RSS feed or an SVG file?", a: "Yes, both are XML. Test an SVG with text inside it after formatting, because added spaces can move the text." },
    ],
  },
  "xml-to-json-converter.html": {
    meta: { directAnswer: "Each XML element becomes a JSON key and its text becomes the value. Nested elements become objects, and repeated elements become an array." },
    sections: [
      {
        h2: "Conversion rules",
        table: {
          headers: ["XML", "JSON result"],
          rows: [["Element with text", "Key with a text value"], ["Element with child elements", "Nested object"], ["Same element name repeated", "Array"], ["Attribute id=\"1\"", "Key \"@id\" with the value \"1\""], ["Text in an element that has attributes", "Key \"#text\""], ["Empty element", "Empty text \"\""]],
        },
        paragraphs: ["The name of the root element is not included in the output, and comments are skipped. The default example becomes {\"name\": \"Ada\", \"id\": \"42\"}."],
      },
      {
        h2: "Watch out for lists with one item",
        paragraphs: ["Two item elements become an array, but a single item element becomes a plain value. XML does not say which elements are lists, so the converter cannot know. If your program reads this JSON, let it accept both forms. In JavaScript, [].concat(data.item) always gives an array."],
      },
      {
        h2: "Values are always text",
        list: [
          "The number 42 becomes \"42\" and true becomes \"true\". Convert them in your code.",
          "Codes such as 00123 keep their zeros, which is safer for postal codes and phone numbers.",
          "Dates stay as they were written in the XML.",
          "Namespace prefixes stay in the key, for example \"dc:title\".",
        ],
      },
    ],
    faqs: [
      { q: "Why does it say \"Could not parse XML\"?", a: "The XML is not well-formed. Look for an unclosed tag, a bare ampersand or an attribute without quotes. An XML formatter can help you find it." },
      { q: "Is it suitable for mixed text, such as HTML?", a: "Not really. JSON objects do not keep the position of text between tags, so sentences with bold words or links lose their order." },
    ],
  },
  "yaml-to-json.html": {
    meta: { directAnswer: "YAML uses indentation and JSON uses brackets, but both hold the same data. The YAML line \"tools: 88\" becomes {\"tools\": 88}." },
    sections: [
      {
        h2: "How YAML values are read",
        table: {
          headers: ["YAML", "JSON", "Note"],
          rows: [["online: true", "true", "Boolean"], ["answer: yes", "\"yes\"", "Text here, but true in older YAML 1.1 tools"], ["version: 1.10", "1.1", "Number, so the last zero is lost"], ["code: \"010\"", "\"010\"", "Quotes keep it as text"], ["code: 010", "10", "Number, so the first zero is lost"], ["value: ~", "null", "Empty value"], ["[1, 2]", "[1, 2]", "List"]],
        },
        paragraphs: ["Put quotes around version numbers, postal codes and phone numbers. This avoids most surprises. A plain date such as 2024-01-01 becomes a full timestamp, so quote dates too if you want to keep them as written."],
      },
      {
        h2: "Common errors",
        list: [
          "<strong>Tabs:</strong> YAML does not allow tabs for indentation. Use spaces.",
          "<strong>Missing space:</strong> write \"name: Ada\" and not \"name:Ada\".",
          "<strong>Colon in the text:</strong> put quotes around a value such as \"Note: read this\".",
          "<strong>Several documents:</strong> a file with --- between parts cannot be converted at once. Convert each part alone.",
        ],
        paragraphs: ["The error message gives the line and column. The real mistake is often one line above, where the indentation is wrong."],
      },
      {
        h2: "What JSON cannot keep",
        paragraphs: ["JSON has no comments, so every line that begins with # is lost. Anchors and aliases (&amp; and *) are replaced by a full copy of the data. Keep the YAML file as your source and create the JSON from it, not the other way round."],
      },
    ],
    faqs: [
      { q: "Can I convert Kubernetes or Docker Compose files?", a: "Yes, if the text is one document. Templates with double curly brackets, such as Helm charts, must be rendered first." },
      { q: "Is JSON also valid YAML?", a: "In almost all cases, yes. You can paste JSON into the box and the result will be the same data with clean indentation." },
    ],
  },
  "z-score-calculator.html": {
    meta: { directAnswer: "z = (value − mean) ÷ standard deviation. A score of 85 with a mean of 75 and a standard deviation of 10 has z = 1, which means one standard deviation above the mean." },
    sections: [
      {
        h2: "From z-score to percentile",
        paragraphs: ["This table is correct only when the data follow a normal (bell-shaped) distribution. The percentile is the share of values below yours."],
        table: { headers: ["z-score", "Share below", "Share above"], rows: [-3, -2, -1, -0.5, 0, 0.5, 1, 1.645, 1.96, 2, 3].map((z) => { const p = z === 0 ? 0.5 : cdf(z); return [String(z).replace("-", "−"), `${f(100 * p, 2)}%`, `${f(100 * (1 - p), 2)}%`]; }) },
      },
      {
        h2: "Compare results from different tests",
        paragraphs: [
          "Suppose you score 85 in math, where the mean is 75 and the standard deviation is 10. You score 80 in physics, where the mean is 65 and the standard deviation is 12.",
          "The z-scores are 1.00 for math and 1.25 for physics. The physics result is stronger compared with the class, although the mark is lower.",
        ],
      },
      {
        h2: "Which standard deviation to use",
        list: [
          "Use the population value (σ) if you have data for the whole group.",
          "If you have only a sample, use the sample mean and sample standard deviation. The result is then an estimate.",
          "For the average of several values, divide the standard deviation by the square root of the number of values first.",
        ],
        paragraphs: ["A z-score below −3 or above 3 is rare in normal data. Check such a value for a typing error before you call it an outlier."],
      },
    ],
    faqs: [
      { q: "What does a negative z-score mean?", a: "The value is below the mean. A z-score of −1.5 is one and a half standard deviations below it. It is not a mistake." },
      { q: "How do I get the original value back?", a: "Use value = mean + z × standard deviation. With a mean of 75, a standard deviation of 10 and z = 2, the value is 95." },
    ],
  },
};
