/** In-depth guide content for thin tool pages, group 0. Merged with withMoneyDepth; tables use the tools' own formulas. */
import { PASSPHRASE_WORDS } from "./passphrase-words.mjs";
const f = (n, d = 0) => n.toLocaleString("en-US", { minimumFractionDigits: d, maximumFractionDigits: d });
const ear = (r, n) => (Math.pow(1 + r / 100 / n, n) - 1) * 100;
const comp = (p, r, y, n) => p * Math.pow(1 + r / 100 / n, n * y);
const bits = Math.log2(PASSPHRASE_WORDS.length);
const crack = (n, rate) => {
  const s = Math.pow(2, bits * n - 1) / rate, y = s / 31557600;
  return s < 60 ? "Under a minute" : s < 5400 ? `${f(s / 60)} minutes` : s < 172800 ? `${f(s / 3600)} hours` : y < 1 ? `${f(s / 86400)} days` : y < 1e6 ? `${f(y)} years` : "Over a million years";
};
const dl = (gb, mbps) => {
  const t = Math.round((gb * 8000) / mbps), h = Math.floor(t / 3600), m = Math.floor((t % 3600) / 60);
  return h ? `${h} hr ${m} min` : m ? `${m} min ${t % 60} sec` : `${t} sec`;
};
const talk = (w, wpm) => { const t = Math.round((w / wpm) * 60); return `${Math.floor(t / 60)} min ${t % 60} sec`; };
const ftIn = (cm) => { const i = Math.round(cm / 2.54); return `${Math.floor(i / 12)} ft ${i % 12} in`; };
const walk = (kg, mi) => ((3.5 * 3.5 * kg) / 200) * (mi / 3.1) * 60;
const gal = (l, w, d) => l * w * d * 7.48052;

export const thinPageDepth0 = {
  "headline-analyzer.html": {
    meta: { directAnswer: "A good search headline names the topic clearly and stays near 60 characters, because longer titles are usually cut off in Google results. This tool counts words, characters and power words." },
    sections: [
      {
        h2: "What the three numbers tell you",
        list: [
          "<strong>Characters:</strong> the tool warns above 60, where Google often shortens a title, and below 20, where there is little room to say what the page offers.",
          "<strong>Words:</strong> most clear headlines use 6 to 12 words.",
          "<strong>Power words:</strong> it counts common words such as free, best, guide, how and why. One or two is plenty. A headline full of them reads like an ad.",
        ],
      },
      {
        h2: "Weak and stronger headlines",
        table: { headers: ["Weak", "Stronger", "What changed"], rows: [
          ["Money tips", "How to save $200 a month on groceries", "A clear result and a number"],
          ["Our new running shoes", "Running shoes for wide feet: 5 pairs tested", "Says who it is for"],
          ["You will not believe this trick", "How to remove red wine from a carpet", "Names the actual topic"],
          ["Everything about passports in our complete guide", "Passport renewal: cost, documents and time", "Shorter and more specific"],
        ] },
      },
      {
        h2: "What a score cannot tell you",
        paragraphs: [
          "The tool checks form, not truth or interest. The most important test is whether the page delivers what the headline promises. If it does not, readers leave quickly.",
          "Put the words people search for near the start, so they survive if the end is cut. Google measures titles by pixel width, so 60 characters is a guide. Wide letters such as W and M use more space than i and l.",
        ],
      },
    ],
    faqs: [
      { q: "Will Google always show my headline?", a: "No. Google sometimes builds a different title from your main heading or other text on the page. A clear, accurate title makes that less likely." },
      { q: "Should every headline have a number?", a: "No. Use one when the page really contains a list, price, date or measurement." },
    ],
  },
  "paragraph-counter.html": {
    meta: { directAnswer: "The counter splits your text at blank lines and counts each block as one paragraph. If the text has no blank lines, it counts each line instead." },
    sections: [
      {
        h2: "How paragraphs are counted",
        paragraphs: [
          "Text copied from a website or email usually has a blank line between paragraphs. Text copied from some word processors has only a line break. The tool handles both: it looks for blank lines first, and uses single line breaks only when there are none.",
          "Headings and list items on their own lines count as paragraphs too. Remove them if you want body paragraphs only.",
        ],
      },
      {
        h2: "Paragraphs by essay length",
        table: { headers: ["Essay length", "At 100 words each", "At 150 words each", "At 200 words each"], rows: [300, 500, 750, 1000, 1500, 2000].map((w) => [`${f(w)} words`, ...[100, 150, 200].map((p) => String(Math.round(w / p)))]) },
        paragraphs: ["These are averages. Introductions and conclusions are often shorter than body paragraphs."],
      },
      {
        h2: "How long should a paragraph be?",
        paragraphs: ["One paragraph should cover one idea. In essays, 100 to 200 words gives room for a point, evidence and a comment. On web pages, two to four short sentences are easier to read on a phone. If a paragraph runs past 250 words, look for the place where a second idea begins and split it there."],
      },
    ],
    faqs: [
      { q: "How many paragraphs is a five-paragraph essay in words?", a: "Usually 500 to 800 words: an introduction, three body paragraphs and a conclusion." },
      { q: "Can one sentence be a paragraph?", a: "Yes. News writing and web pages use it for emphasis. Academic writing normally expects several sentences." },
    ],
  },
  "daily-compound-interest-calculator.html": {
    meta: { directAnswer: "Future value = principal × (1 + rate ÷ 365)^(365 × years). 10,000 at 8% compounded daily for 5 years grows to about 14,917.59." },
    sections: [
      {
        h2: "Daily, monthly and yearly compounding compared",
        paragraphs: ["Growth of 10,000 at 8% a year:"],
        table: { headers: ["Years", "Yearly", "Monthly", "Daily"], rows: [1, 3, 5, 10, 20].map((y) => [String(y), ...[1, 12, 365].map((n) => f(comp(10000, 8, y, n)))]) },
      },
      {
        h2: "Daily compounding helps less than you may expect",
        paragraphs: [
          `Moving from yearly to monthly compounding makes a visible difference. Moving from monthly to daily adds very little. At 8%, daily compounding gives an effective yearly rate of ${f(ear(8, 365), 2)}%, against ${f(ear(8, 12), 2)}% for monthly.`,
          "When you compare accounts, the rate and the fees matter far more than how often interest is added. Compare the effective rate, often called APY or EAR, which already includes compounding.",
        ],
      },
      {
        h2: "Be careful with daily return claims",
        paragraphs: [`Enter the yearly rate, not a daily one. If someone offers 1% a day, that compounds to about ${f(Math.pow(1.01, 365), 1)} times your money in a year. No honest investment pays that, and it is a common sign of a scam.`],
      },
      {
        h2: "What is not included",
        list: ["Deposits or withdrawals after the first day.", "Tax on the interest.", "Account fees and inflation.", "Changes in the rate, which are normal for savings accounts."],
      },
    ],
    faqs: [
      { q: "Do banks really compound daily?", a: "Many calculate interest on each day's balance and add it to the account monthly or quarterly. Check the account terms for both dates." },
      { q: "Do credit cards use daily compounding?", a: "Many do. An unpaid balance therefore costs a little more than the stated yearly rate." },
    ],
  },
  "number-to-words.html": {
    meta: { directAnswer: "1,234,567 in words is one million two hundred thirty-four thousand five hundred sixty-seven. The tool handles numbers below 1,000 trillion, including negatives and decimals." },
    sections: [
      {
        h2: "Examples",
        table: { headers: ["Number", "In words"], rows: [["21", "twenty-one"], ["105", "one hundred five"], ["1,999", "one thousand nine hundred ninety-nine"], ["10,000", "ten thousand"], ["250,000", "two hundred fifty thousand"], ["1,000,000,000", "one billion"], ["12.05", "twelve point zero five"]] },
      },
      {
        h2: "Rules for writing numbers in English",
        list: [
          "<strong>Hyphens:</strong> use one in compound numbers from twenty-one to ninety-nine.",
          "<strong>And:</strong> American English leaves it out: one hundred five. British English adds it: one hundred and five. This tool uses the American form.",
          "<strong>No plural:</strong> write five million, not five millions.",
          "<strong>Decimals:</strong> after the word point, read each digit separately.",
        ],
      },
      {
        h2: "Writing an amount on a check",
        paragraphs: [
          "Write the whole dollars in words and the cents as a fraction of 100. For 1,250.75, write: one thousand two hundred fifty and 75/100 dollars. Convert only the whole part, 1250, with this tool and add the cents yourself.",
          "Start at the far left of the line and draw a line through the empty space after the amount, so nothing can be added.",
        ],
      },
      {
        h2: "Large numbers in India",
        paragraphs: ["This tool uses thousand, million, billion and trillion. In India the same number is grouped in lakh and crore: 1,234,567 is written 12,34,567, or twelve lakh thirty-four thousand five hundred sixty-seven. One million is 10 lakh, and one crore is 10 million."],
      },
    ],
    faqs: [
      { q: "How many zeros are in a billion?", a: "Nine. A million has six and a trillion has twelve." },
      { q: "When should I write numbers as words?", a: "Many style guides spell out one to nine, or one to one hundred, and use digits for larger numbers. Avoid starting a sentence with digits." },
    ],
  },
  "passphrase-generator.html": {
    meta: { directAnswer: `Six random words from this ${PASSPHRASE_WORDS.length}-word list give about ${Math.floor(bits * 6)} bits of randomness. That is far stronger than a short password and much easier to type and remember.` },
    sections: [
      {
        h2: "How many words do you need?",
        table: { headers: ["Words", "Randomness", "Well protected (100,000 guesses a second)", "Badly protected (1 trillion guesses a second)"], rows: [3, 4, 5, 6, 7, 8].map((n) => [String(n), `${Math.floor(bits * n)} bits`, crack(n, 1e5), crack(n, 1e12)]) },
        paragraphs: ["The times are averages for an attacker who has stolen the encrypted data. Password managers and disk encryption are built to make each guess slow, so the first time applies to them, and six words is a good choice. A website may store passwords badly, so use seven or eight words where a break-in would hurt most. Guessing through a login page is far slower than either."],
      },
      {
        h2: "Why random words beat a clever sentence",
        paragraphs: [
          "The strength comes from random choice, not from length alone. Song lines, quotes and sentences you make up are easy to remember, but attackers test them too. Here your browser's secure random generator picks each word, and nothing is sent to a server.",
          "Do not generate again and again until you see a phrase you like. Choosing favorites makes the result more predictable. Accept one of the first two or three.",
        ],
      },
      {
        h2: "Using a passphrase well",
        list: [
          "Use a different one for every important account.",
          "If a site demands a capital, a digit or a symbol, add them to the end. The words still provide the strength.",
          "To remember it, picture a short scene that contains all the words in order.",
          "Turn on two-step verification as well. A passphrase does not protect you if you type it into a fake site.",
        ],
      },
    ],
    faqs: [
      { q: "Is it safe if people know the word list?", a: "Yes. The figures above already assume that an attacker has the full list. The secret is which words were picked." },
      { q: "Should I keep the hyphens?", a: "They make the phrase easier to read and type. Removing them or using spaces changes the strength very little." },
    ],
  },
  "title-case-converter.html": {
    meta: { directAnswer: "Title case capitalizes the first and last words and all important words, and keeps short words such as a, the, of and to in lowercase: The Art of War." },
    sections: [
      {
        h2: "How this converter decides",
        list: [
          "The first and last word of every line are capitalized, and so is the first word after a colon.",
          "Articles, short conjunctions and short prepositions in the middle stay lowercase.",
          "Words already in capitals, such as NASA, are kept. If the whole text is in capitals, it is converted normally.",
          "Each line is treated as a separate title, so you can paste a list.",
        ],
      },
      {
        h2: "Style guides do not agree",
        table: { headers: ["Style", "Prepositions in titles", "Example"], rows: [["AP", "Capitalize at four letters or more", "A Walk Through the Park"], ["APA", "Capitalize at four letters or more", "Learning From Experience"], ["MLA", "Lowercase at any length", "A Walk through the Park"]] },
        paragraphs: ["This converter keeps from, with, over and other listed prepositions lowercase and capitalizes longer ones such as through and between. Check the result against your own style guide before you publish or submit."],
      },
      {
        h2: "Words to check by hand",
        paragraphs: [
          "Names with unusual capitals, such as iPhone or eBay, need fixing, because the tool cannot know them. Short verbs are always capitalized in titles: Is, Are, Be and Do.",
          "Some words change role. In Turn On the Light, on is part of the verb and most guides capitalize it. The tool leaves it lowercase, so correct it yourself.",
        ],
      },
    ],
    faqs: [
      { q: "What is the difference between title case and sentence case?", a: "Sentence case capitalizes only the first word and proper names, as in a normal sentence. Many websites and news sites now use it for headlines." },
      { q: "Does title case help SEO?", a: "No. Search engines ignore capital letters in queries. Choose one style and use it across your site." },
    ],
  },
  "effective-interest-rate.html": {
    meta: { directAnswer: "Effective annual rate = (1 + nominal rate ÷ n)^n − 1, where n is the number of compounding periods a year. 12% compounded monthly is an effective 12.68%." },
    sections: [
      {
        h2: "Nominal and effective rates",
        table: { headers: ["Nominal rate", "Half-yearly", "Quarterly", "Monthly", "Daily"], rows: [5, 8, 10, 12, 18, 24, 36].map((r) => [`${r}%`, ...[2, 4, 12, 365].map((n) => `${f(ear(r, n), 2)}%`)]) },
        paragraphs: ["The gap is small at low rates and large at high ones. A card charging 36% a year with monthly compounding really costs over 42%."],
      },
      {
        h2: "When to use the effective rate",
        list: [
          "<strong>Comparing savings accounts</strong> that pay interest at different intervals.",
          "<strong>Comparing loans</strong> with different compounding, such as monthly and quarterly.",
          "<strong>Understanding card debt,</strong> where a monthly rate looks small. 3% a month is an effective 42.58% a year, not 36%.",
        ],
      },
      {
        h2: "EAR, APR and APY",
        paragraphs: [
          "EAR and APY are the same calculation. APY is the usual name for savings accounts. APR for a loan is normally the nominal yearly rate and may include some fees, but it does not include compounding within the year.",
          "This calculator covers compounding only. A loan with a processing fee costs more than its effective rate suggests, so compare the total amount repaid too.",
        ],
      },
    ],
    faqs: [
      { q: "What number do I enter for compounds per year?", a: "Use 1 for yearly, 2 for half-yearly, 4 for quarterly, 12 for monthly, 52 for weekly and 365 for daily." },
      { q: "Can the effective rate be lower than the nominal rate?", a: "No. With yearly compounding they are equal. With more frequent compounding the effective rate is higher." },
    ],
  },
  "pool-volume-calculator.html": {
    meta: { directAnswer: "Rectangular pool volume in US gallons = length × width × average depth in feet × 7.48. A 30 × 15 ft pool with an average depth of 5 ft holds about 16,831 gallons (63.7 m³)." },
    sections: [
      {
        h2: "Common pool sizes",
        table: { headers: ["Pool size", "4 ft average depth", "5 ft average depth", "6 ft average depth"], rows: [[12, 24], [14, 28], [15, 30], [16, 32], [18, 36], [20, 40]].map(([w, l]) => [`${w} × ${l} ft`, ...[4, 5, 6].map((d) => `${f(gal(l, w, d))} gal`)]) },
      },
      {
        h2: "Finding the average depth",
        paragraphs: [
          "For a floor that slopes evenly, add the shallow and deep ends and divide by 2. A pool from 3 ft to 8 ft has an average depth of 5.5 ft. Measure to the water line, not to the top of the wall.",
          "If the pool has a flat shallow area, a slope and a flat deep area, calculate each part separately and add the results.",
        ],
      },
      {
        h2: "Round and oval pools",
        paragraphs: ["The calculator is for rectangles. For a round pool, enter the diameter as both length and width, then multiply the result by 0.785. For an oval, enter its longest length and width and multiply by 0.785 too. An 18 ft round pool with 4 ft of water holds about " + f(gal(18, 18, 4) * 0.7854) + " gallons."],
      },
      {
        h2: "What the volume is used for",
        list: [
          "<strong>Chemicals:</strong> doses are given per 10,000 gallons or per 10 m³. Follow the product label and test the water before adding more.",
          "<strong>Pump choice:</strong> a pump that moves 35 gallons a minute turns over 16,831 gallons in about 8 hours.",
          "<strong>Filling:</strong> a garden hose at 9 gallons a minute needs about 31 hours for the same pool.",
        ],
      },
    ],
    faqs: [
      { q: "How do I convert gallons to liters?", a: "Multiply US gallons by 3.785. One cubic meter is 1,000 liters or about 264 US gallons." },
      { q: "How accurate does the volume need to be?", a: "Within about 10% is fine for most chemical doses, because you test and adjust afterward." },
    ],
  },
  "luhn-checker.html": {
    meta: { directAnswer: "The Luhn algorithm doubles every second digit from the right, adds all the digits, and passes if the total ends in 0. It catches typing errors in card and IMEI numbers." },
    sections: [
      {
        h2: "Worked example",
        paragraphs: ["Check 17893729974. Start at the right, leave the last digit alone and double every second digit. If doubling gives more than 9, subtract 9."],
        table: { headers: ["Step", "Digits"], rows: [["Number", "1 7 8 9 3 7 2 9 9 7 4"], ["After doubling every second digit", "1 5 8 9 3 5 2 9 9 5 4"], ["Sum", "60"], ["Result", "Ends in 0, so it passes"]] },
      },
      {
        h2: "Where the check is used",
        list: [
          "Credit and debit card numbers, usually 13 to 19 digits.",
          "IMEI numbers of mobile phones, which have 15 digits.",
          "Canadian Social Insurance Numbers, which have 9 digits.",
        ],
      },
      {
        h2: "What a pass does not mean",
        paragraphs: [
          "A pass shows only that the digits fit the pattern. It does not mean that a card exists, is active or has money on it. About one random number in ten passes by chance.",
          "The check finds every single wrong digit and most swaps of two neighboring digits. It misses a swap of 09 and 90. It is not a security feature, so shops still verify the card with the bank.",
        ],
      },
      {
        h2: "Fixing a number that fails",
        paragraphs: ["If a number fails, first look for a digit you misread, such as 1 and 7 or 5 and 6. The tool shows which last digit would fit, which is useful for building test data. The check runs in your browser and the number is not sent anywhere. Even so, use published test numbers for software testing, not a real card."],
      },
    ],
    faqs: [
      { q: "What is the check digit?", a: "The last digit. It is chosen so that the total ends in 0, and it carries no other information." },
      { q: "Do all ID numbers use Luhn?", a: "No. IBAN uses a mod 97 check, ISBN-13 uses weights of 1 and 3, and India's Aadhaar uses the Verhoeff algorithm." },
    ],
  },
  "download-time-calculator.html": {
    meta: { directAnswer: "Download time in seconds = file size in MB × 8 ÷ speed in Mbps. A 500 MB file at 50 Mbps takes 80 seconds, or 1 minute 20 seconds." },
    sections: [
      {
        h2: "Download times by file size and speed",
        table: { headers: ["File size", "25 Mbps", "50 Mbps", "100 Mbps", "300 Mbps", "1,000 Mbps"], rows: [1, 5, 25, 50, 100].map((g) => [`${g} GB`, ...[25, 50, 100, 300, 1000].map((s) => dl(g, s))]) },
        paragraphs: ["To use the calculator with gigabytes, multiply by 1,000: enter 25 GB as 25000 MB."],
      },
      {
        h2: "Mbps is not MB/s",
        paragraphs: ["Internet plans are sold in megabits per second (Mbps). Files are measured in megabytes (MB). One byte is 8 bits, so a 100 Mbps line moves at most 12.5 MB each second. A browser that shows 12 MB/s on that line is working at full speed."],
      },
      {
        h2: "Why real downloads take longer",
        list: [
          "<strong>Network overhead</strong> uses part of the line. Expect about 90% to 95% of the rated speed at best.",
          "<strong>Wi-Fi</strong> is often the slowest link, above all through walls. Test with a cable to find out.",
          "<strong>The server</strong> may limit how fast it sends the file.",
          "<strong>Other devices</strong> share the same connection.",
          "<strong>Game installs</strong> also need time to unpack files, which depends on your disk and processor.",
        ],
      },
    ],
    faqs: [
      { q: "Can I use this for uploads?", a: "Yes. Enter your upload speed instead. On many home connections it is much lower than the download speed." },
      { q: "What if my file size is in GiB?", a: "Windows shows sizes in units of 1,024. A file shown there as 1 GB is about 1,074 MB, so the download takes around 7% longer." },
    ],
  },
  "cm-to-feet-converter.html": {
    meta: { directAnswer: "Divide centimeters by 2.54 to get inches, then by 12 to get feet. 170 cm is 66.9 inches, or about 5 feet 7 inches." },
    sections: [
      { h2: "Height chart: cm to feet and inches", table: { headers: ["Centimeters", "Feet and inches", "Decimal feet"], rows: [140, 145, 150, 155, 160, 165, 170, 175, 180, 185, 190, 195, 200].map((c) => [`${c} cm`, ftIn(c), f(c / 30.48, 2)]) } },
      {
        h2: "Decimal feet are not feet and inches",
        paragraphs: [
          "This is the most common mistake. 170 cm is 5.58 feet, but that is not 5 feet 58 inches or 5 feet 5 inches. The part after the decimal point is a share of 12 inches: 0.58 × 12 is about 7 inches.",
          "In the same way, 5.5 feet means 5 feet 6 inches (167.6 cm), while 5 feet 5 inches is 165.1 cm.",
        ],
      },
      {
        h2: "Converting feet and inches to cm",
        paragraphs: ["Type a height such as 5 7 in the second box and the tool converts it back. By hand, multiply the feet by 12, add the inches and multiply by 2.54. For 6 feet 1 inch: (72 + 1) × 2.54 = 185.4 cm."],
      },
      {
        h2: "Rounding",
        paragraphs: ["The result is rounded to the nearest inch, which can be off by up to 1.3 cm. For forms that ask for exact height, such as medical or visa documents, give the centimeter figure if the form allows it."],
      },
    ],
    faqs: [
      { q: "How many cm is 6 feet?", a: "182.88 cm. 5 feet is 152.4 cm." },
      { q: "How many cm are in one foot and one inch?", a: "One foot is 30.48 cm and one inch is exactly 2.54 cm." },
    ],
  },
  "calories-burned-walking-calculator.html": {
    meta: { directAnswer: "Walking at about 3.1 mph burns roughly 1.2 kcal per kg of body weight per mile. A 70 kg person walking 3 miles burns about 249 kcal." },
    sections: [
      {
        h2: "Calories by weight and distance",
        table: { headers: ["Body weight", "1 mile", "5 km", "5 miles", "10 km"], rows: [50, 60, 70, 80, 90, 100].map((k) => [`${k} kg`, ...[1, 3.1069, 5, 6.2137].map((m) => `${f(walk(k, m))} kcal`)]) },
      },
      {
        h2: "How pace changes the result",
        paragraphs: ["The calculator assumes a moderate walk with a MET value of 3.5. Research tables give higher values for faster walking on level ground:"],
        table: { headers: ["Pace", "MET", "30 minutes at 70 kg"], rows: [["3.0 mph (4.8 km/h)", 3.5], ["3.5 mph (5.6 km/h)", 4.3], ["4.0 mph (6.4 km/h)", 5]].map(([p, m]) => [p, f(m, 1), `${f(((m * 3.5 * 70) / 200) * 30)} kcal`]) },
      },
      {
        h2: "Ways to burn more without running",
        list: [
          "Choose a route with hills or stairs. Climbing costs far more energy than flat ground.",
          "Walk for longer. Time on your feet matters more than small changes in speed.",
          "Add short fast sections of one or two minutes.",
        ],
        paragraphs: ["The figure includes the calories your body uses at rest, so the extra cost of the walk is somewhat lower. Treat it as an estimate and use it to compare one walk with another."],
      },
    ],
    faqs: [
      { q: "How many calories do 10,000 steps burn?", a: "10,000 steps is about 4.7 miles for many adults. At 70 kg that is roughly 390 kcal with this method." },
      { q: "Is walking or running better for burning calories?", a: "Running burns more per minute and somewhat more per mile. Walking is easier on the joints and easier to keep up every day." },
    ],
  },
  "volume-calculator.html": {
    meta: { directAnswer: "Box volume = length × width × height. Cylinder volume = π × radius² × height. A 12 × 8 × 6 box is 576 cubic units, and a cylinder with radius 5 and height 10 is 785.40." },
    sections: [
      {
        h2: "Volume formulas",
        table: { headers: ["Shape", "Formula", "Example"], rows: [["Box", "l × w × h", "12 × 8 × 6 = 576"], ["Cube", "side³", "5³ = 125"], ["Cylinder", "π × r² × h", "r 5, h 10 = 785.40"], ["Cone", "π × r² × h ÷ 3", "r 5, h 10 = 261.80"], ["Sphere", "4 ÷ 3 × π × r³", "r 5 = 523.60"], ["Pyramid", "base area × h ÷ 3", "base 36, h 10 = 120"]] },
        paragraphs: ["The calculator covers the box and the cylinder. A cone is exactly one third of the cylinder with the same radius and height, so you can divide that result by 3."],
      },
      {
        h2: "Turning cubic units into liters or gallons",
        list: [
          "<strong>Cubic centimeters:</strong> divide by 1,000 for liters.",
          "<strong>Cubic meters:</strong> multiply by 1,000 for liters.",
          "<strong>Cubic inches:</strong> divide by 231 for US gallons.",
          "<strong>Cubic feet:</strong> multiply by 7.48 for US gallons, or by 28.3 for liters.",
        ],
      },
      {
        h2: "Mistakes that change the answer",
        paragraphs: [
          "Use the same unit for every side. A box of 2 m × 50 cm × 30 cm must be entered as 200, 50 and 30, or 2, 0.5 and 0.3.",
          "Use the radius, not the diameter. Entering the diameter of a cylinder makes the volume four times too large.",
          "For containers, measure the inside. Thick walls can take a surprising share of the space.",
        ],
      },
    ],
    faqs: [
      { q: "What happens to volume if I double every side?", a: "It becomes 8 times larger, because 2 × 2 × 2 = 8. Area becomes 4 times larger." },
      { q: "How do I measure an irregular object?", a: "Put it in a measuring jug of water. The rise in the water level is its volume: 1 milliliter equals 1 cubic centimeter." },
    ],
  },
  "speaking-time-calculator.html": {
    meta: { directAnswer: "Speaking time = words ÷ words per minute. At 130 words per minute, 1,200 words takes about 9 minutes 14 seconds." },
    sections: [
      {
        h2: "Speech length by word count",
        table: { headers: ["Words", "Slow (110 wpm)", "Presentation (130 wpm)", "Conversation (150 wpm)"], rows: [250, 500, 750, 1000, 1500, 2000, 3000].map((w) => [f(w), ...[110, 130, 150].map((s) => talk(w, s))]) },
      },
      {
        h2: "Words you need for a set time",
        table: { headers: ["Time", "At 110 wpm", "At 130 wpm", "At 150 wpm"], rows: [1, 3, 5, 10, 15, 20].map((m) => [`${m} min`, ...[110, 130, 150].map((s) => `${f(m * s)} words`)]) },
      },
      {
        h2: "Find your own speed",
        paragraphs: [
          "Read a page of your speech aloud at the pace you plan to use and time it for two minutes. Divide the number of words by 2 and enter that speed. Reading silently does not work, because most people read much faster than they speak.",
          "Nerves make many speakers go faster on the day. Mark places to pause in your notes.",
        ],
      },
      {
        h2: "Leave room for everything else",
        paragraphs: ["The result covers words only. Pauses, slides, laughter and questions all take time. For a 10-minute slot, write for about 8 or 9 minutes. That is 1,040 to 1,170 words at 130 words a minute."],
      },
    ],
    faqs: [
      { q: "How many words is a 5-minute speech?", a: "About 650 words at 130 words a minute. Aim for 550 to 600 if you use slides or expect reactions." },
      { q: "What speed suits a recorded voice-over?", a: "Around 140 to 160 words a minute is common. Go slower for instructions, numbers or listeners who are learning the language." },
    ],
  },
};
