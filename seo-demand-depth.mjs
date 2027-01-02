/**
 * In-depth guide content for pages that already get Google impressions but had very little text.
 * Same shape as seo-money-depth.mjs, merged with withMoneyDepth. Titles are left alone so the
 * translated copies keep their translated titles. Tables use the same formulas as the tools.
 */
const f = (n, d = 1) => n.toLocaleString("en-US", { minimumFractionDigits: d, maximumFractionDigits: d });
const HP = 0.745699872; // kW per mechanical horsepower
const PS = 0.73549875; // kW per metric horsepower
const monthly = (goal, rate, years) => {
  const r = rate / 1200, n = years * 12;
  return r ? (goal * r) / (Math.pow(1 + r, n) - 1) : goal / n;
};
const miles = (steps, inches) => (steps * inches) / 63360;
const runKcal = (kg, mi) => ((9.8 * 3.5 * kg) / 200) * (mi / 6) * 60;
export const dogYears = (y, rate) => (y <= 1 ? 15 * y : y <= 2 ? 15 + 9 * (y - 1) : 24 + rate * (y - 2));
const dna = (y) => 16 * Math.log(y) + 31;
const h12 = (h) => `${h % 12 || 12}:00 ${h < 12 ? "AM" : "PM"}`;
const h24 = (h) => `${String(h).padStart(2, "0")}:00`;

export const demandPageDepth = {
  "kw-to-hp-converter.html": {
    meta: { directAnswer: "1 kW = 1.341 mechanical horsepower, so hp = kW ÷ 0.7457. A 75 kW motor is about 100.6 hp." },
    sections: [
      {
        h2: "kW to hp and PS table",
        paragraphs: ["Mechanical horsepower (hp) is used in the US and UK. Metric horsepower (PS, also written cv, ch or pk) is common on car brochures in Europe and Asia and is slightly smaller."],
        table: { headers: ["Kilowatts", "Mechanical hp", "Metric hp (PS)"], rows: [1, 5, 10, 25, 50, 75, 100, 150, 200, 300].map((k) => [`${k} kW`, f(k / HP), f(k / PS)]) },
      },
      {
        h2: "Why two power figures for the same car differ",
        paragraphs: [
          "A car listed at 100 kW is 134.1 hp or 136.0 PS. The engine is the same; only the unit has changed. Check which unit a brochure uses before comparing two cars. This calculator uses mechanical horsepower, where 1 hp = 0.7457 kW.",
          "Ratings can also differ because of where the power is measured. Power at the wheels is lower than power at the engine because the gearbox and drivetrain lose some of it.",
        ],
      },
      {
        h2: "Electric motors and appliances",
        paragraphs: ["Motor makers often round 1 hp to 746 W. A 1.5 hp pump therefore delivers about 1.12 kW of shaft power. It draws more than that from the supply, because no motor is 100% efficient: at 85% efficiency it uses about 1.32 kW. Use the input power, not the horsepower rating, to estimate an electricity bill."],
      },
    ],
    faqs: [
      { q: "How do I convert hp to kW?", a: "Multiply horsepower by 0.7457. For example, 200 hp is 149.1 kW." },
      { q: "Is kW the same as kWh?", a: "No. kW is power, the rate at which energy is used. kWh is energy: 1 kW running for 1 hour uses 1 kWh." },
    ],
  },
  "nautical-mile-converter.html": {
    meta: { directAnswer: "1 nautical mile = 1.852 km exactly, or about 1.151 statute miles. 10 nautical miles is 18.52 km or 11.51 miles." },
    sections: [
      { h2: "Nautical miles to km and miles", table: { headers: ["Nautical miles", "Kilometers", "Statute miles"], rows: [1, 5, 10, 12, 25, 50, 100, 200, 500, 1000].map((n) => [f(n, 0), f(n * 1.852, 2), f(n * 1.15078, 2)]) } },
      {
        h2: "Why ships and aircraft use nautical miles",
        paragraphs: [
          "A nautical mile was originally one minute of latitude, which is one sixtieth of a degree. That makes it easy to measure distance on a chart: 60 nautical miles north or south is about one degree of latitude. The modern value is fixed at 1,852 metres.",
          "Speed at sea and in the air is given in knots. One knot is one nautical mile per hour, or 1.852 km/h. A ship making 20 knots covers 20 nautical miles, about 37 km, each hour.",
        ],
      },
      {
        h2: "Limits you may see in nautical miles",
        list: [
          "<strong>12 nautical miles (22.2 km):</strong> the usual maximum width of a country's territorial sea.",
          "<strong>24 nautical miles (44.4 km):</strong> the outer limit of the contiguous zone.",
          "<strong>200 nautical miles (370.4 km):</strong> the usual maximum for an exclusive economic zone.",
        ],
      },
    ],
    faqs: [
      { q: "Is a nautical mile longer than a mile?", a: "Yes, by about 15%. A statute mile is 1,609 metres and a nautical mile is 1,852 metres." },
      { q: "How long does it take to sail 100 nautical miles?", a: "Divide the distance by the speed in knots. At 6 knots, 100 nautical miles takes about 16 hours 40 minutes." },
    ],
  },
  "steps-to-miles-calculator.html": {
    meta: { directAnswer: "Miles = steps × step length in inches ÷ 63,360. With a 30-inch step, 10,000 steps is about 4.73 miles or 7.62 km." },
    sections: [
      {
        h2: "Steps to miles by step length",
        table: { headers: ["Steps", "26-inch step", "28-inch step", "30-inch step", "32-inch step"], rows: [1000, 2000, 5000, 7500, 10000, 15000, 20000].map((s) => [f(s, 0), ...[26, 28, 30, 32].map((i) => `${f(miles(s, i), 2)} mi`)]) },
      },
      {
        h2: "How to measure your step",
        list: [
          "Mark a start line and walk 20 normal steps.",
          "Measure the distance in inches from the start line to where you stop.",
          "Divide by 20 and enter the result in the step length box.",
        ],
        paragraphs: ["Measure one step, from one heel to the other heel. Some guides call two steps a stride; entering that figure would double your distance. If you cannot measure, 0.41 × your height is a common estimate. For someone 5 ft 8 in (68 inches) tall, that is about 28 inches."],
      },
      {
        h2: "Why your watch may disagree",
        paragraphs: ["Steps get longer when you walk faster or run, and shorter uphill or indoors. A phone or watch with GPS measures outdoor distance directly, so it is usually closer than a step count. Use this calculator for treadmill, indoor or basic pedometer steps."],
      },
    ],
    faqs: [
      { q: "How many steps are in a mile?", a: "About 2,112 with a 30-inch step and 2,263 with a 28-inch step. Shorter people take more steps." },
      { q: "How long does it take to walk 10,000 steps?", a: "Around 1 hour 40 minutes at 100 steps a minute, a moderate walking pace. It does not have to be done in one go." },
    ],
  },
  "dog-age-calculator.html": {
    meta: { directAnswer: "A common vet guideline counts a medium dog's first year as 15 human years, the second as 9 and each later year as about 5. A 5-year-old medium dog is about 39 in human years." },
    sections: [
      {
        h2: "Dog years to human years chart",
        table: { headers: ["Dog's age", "Small", "Medium", "Large", "DNA formula"], rows: [1, 2, 3, 5, 7, 10, 12, 15].map((y) => [y === 1 ? "1 year" : `${y} years`, ...[4, 5, 6].map((r) => String(Math.round(dogYears(y, r)))), String(Math.round(dna(y)))]) },
        paragraphs: ["The guideline gives 5 years a year after age two for a medium dog. This calculator uses 4 for small dogs and 6 for large ones as a rough adjustment, because large breeds tend to age faster and live shorter lives."],
      },
      {
        h2: "Why not multiply by 7?",
        paragraphs: [
          "Dogs mature quickly. A one-year-old dog can already have puppies, which does not match a seven-year-old child. After the first two years, ageing slows down, so a single multiplier is wrong at both ends.",
          "In 2020, researchers compared chemical changes in the DNA of Labrador retrievers and people and published the formula 16 × ln(dog's age) + 31. It suits adult dogs. It is based mostly on one breed, so treat it as a second opinion and not a better answer for every dog.",
        ],
      },
      {
        h2: "What the number is useful for",
        paragraphs: ["It helps you think about life stage. A dog in its human fifties or sixties may benefit from more frequent check-ups, softer exercise and a different diet. Breed, weight and dental health matter more than the number itself, so ask your vet about your own dog."],
      },
    ],
    faqs: [
      { q: "Do small dogs live longer than large dogs?", a: "On average, yes. Many small breeds reach their mid-teens, while some giant breeds live less than ten years." },
      { q: "How can I tell the age of a rescue dog?", a: "A vet can estimate it from the teeth, eyes, coat and muscle tone. Tooth development gives a close estimate in puppies, but adult ages are only approximate." },
    ],
  },
  "savings-goal-calculator.html": {
    meta: { directAnswer: "Monthly saving = goal × r ÷ ((1 + r)^n − 1), where r is the monthly return and n the number of months. To reach 50,000 in 5 years at 5% a year, save about 735 a month." },
    sections: [
      {
        h2: "Monthly saving needed to reach 50,000",
        table: { headers: ["Time", "0% return", "3% return", "5% return", "7% return"], rows: [2, 3, 5, 10, 15].map((y) => [`${y} years`, ...[0, 3, 5, 7].map((r) => f(monthly(50000, r, y), 0))]) },
        paragraphs: ["The amounts scale directly. For a goal of 25,000, halve them; for 100,000, double them. The formula works the same in any currency."],
      },
      {
        h2: "Time matters more than return",
        paragraphs: ["Over 2 years, going from 0% to 7% cuts the monthly amount only a little. Over 15 years it nearly halves it. For short goals, choose a safe account and focus on how much you save. For long goals, starting early gives growth time to help."],
      },
      {
        h2: "Set a goal you can keep",
        list: [
          "Subtract what you have already saved before entering the goal. This slightly overstates the monthly amount, because your existing savings also grow.",
          "Raise the goal for inflation if it is years away. Something that costs 50,000 today costs about 58,000 in 5 years at 3% inflation.",
          "Use a return after tax and fees. For money you need within about three years, use a savings account rate, not a stock market average.",
          "Automate the transfer for the day after you are paid.",
        ],
      },
    ],
    faqs: [
      { q: "What if I cannot save the monthly amount shown?", a: "Extend the time, lower the goal or start smaller and increase the amount each year. Changing the number of years in the calculator shows how much each option helps." },
      { q: "Is the return guaranteed?", a: "No. The result assumes the same return every month. Investments go up and down, so check your progress once or twice a year." },
    ],
  },
  "calories-burned-running-calculator.html": {
    meta: { directAnswer: "Running burns roughly 1 kcal per kg of body weight per km. A 70 kg person running 5 miles (8 km) burns about 600 kcal." },
    sections: [
      {
        h2: "Calories burned by weight and distance",
        table: { headers: ["Body weight", "1 mile", "5 km", "10 km", "Half marathon"], rows: [50, 60, 70, 80, 90, 100].map((kg) => [`${kg} kg`, ...[1, 3.1069, 6.2137, 13.1094].map((m) => `${f(runKcal(kg, m), 0)} kcal`)]) },
      },
      {
        h2: "How the estimate works",
        paragraphs: [
          "The calculator uses a MET value of 9.8, which stands for running at about 6 mph (a 10-minute mile). Calories per minute = MET × 3.5 × weight in kg ÷ 200.",
          "Running faster burns more each minute but you finish sooner, so calories per mile change much less than people expect. That is why the calculator asks for distance and not speed. Walking the same distance burns noticeably less.",
        ],
      },
      {
        h2: "Reasons your real figure may differ",
        list: [
          "<strong>Hills, sand and wind</strong> raise the cost. A treadmill set flat is usually a little easier than running outdoors.",
          "<strong>Fitness and running form</strong> change how efficiently you move.",
          "<strong>Resting calories</strong> are included. You would have burned part of the total by sitting still.",
        ],
        paragraphs: ["Treat the result as accurate to within about 10–20%. If you eat back exercise calories, start with half of the figure and adjust from your weight trend."],
      },
    ],
    faqs: [
      { q: "How far do I need to run to burn 500 calories?", a: "At 70 kg, about 4.2 miles or 6.7 km. A lighter person needs to run further and a heavier person less." },
      { q: "How do I enter kilometres?", a: "Multiply kilometres by 0.621. A 5 km run is 3.1 miles and 10 km is 6.2 miles." },
    ],
  },
  "military-time-converter.html": {
    meta: { directAnswer: "For 13:00 to 23:59, subtract 12 hours and add PM. 14:30 is 2:30 PM, 00:00 is 12:00 AM (midnight) and 12:00 is 12:00 PM (noon)." },
    sections: [
      { h2: "Military time chart", table: { headers: ["24-hour", "12-hour", "24-hour", "12-hour"], rows: Array.from({ length: 12 }, (_, h) => [h24(h), h12(h), h24(h + 12), h12(h + 12)]) } },
      {
        h2: "Converting by hand",
        list: [
          "<strong>From 24-hour:</strong> for hours 13 to 23, subtract 12 and add PM. For hours 1 to 11, add AM. Hour 00 is 12 AM and hour 12 is 12 PM.",
          "<strong>From 12-hour:</strong> for PM times, add 12 to the hour, except 12 PM, which stays 12. For AM times, keep the hour, except 12 AM, which becomes 00.",
          "The minutes never change.",
        ],
      },
      {
        h2: "Military time and the 24-hour clock",
        paragraphs: [
          "They use the same hours. Military time is written without a colon, always with four digits, and read in hundreds: 0800 is \"zero eight hundred\" and 1430 is \"fourteen thirty\". The 24-hour clock used on timetables keeps the colon: 08:00 and 14:30.",
          "A letter after the time gives the time zone. Z, read as \"Zulu\", means Coordinated Universal Time (UTC). A flight plan showing 1430Z means 14:30 UTC, whatever the local time is.",
        ],
      },
    ],
    faqs: [
      { q: "Is midnight 0000 or 2400?", a: "Both appear. 0000 marks the start of a day and 2400 the end of one, so 2400 on Monday is the same moment as 0000 on Tuesday. Digital clocks show 00:00." },
      { q: "What is 12:30 AM in military time?", a: "0030. For the half hour after noon, 12:30 PM is 1230." },
    ],
  },
  "prime-checker.html": {
    meta: { directAnswer: "A prime number is a whole number greater than 1 that divides evenly only by 1 and itself. 97 is prime; 91 is not, because 7 × 13 = 91." },
    sections: [
      {
        h2: "Prime numbers up to 100",
        paragraphs: [
          "There are 25: 2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31, 37, 41, 43, 47, 53, 59, 61, 67, 71, 73, 79, 83, 89 and 97.",
          "2 is the only even prime. Every other even number divides by 2.",
        ],
      },
      {
        h2: "How to check a number by hand",
        list: [
          "Rule out easy cases: it is even, it ends in 5 or 0, or its digits add up to a multiple of 3.",
          "Find its square root. You only need to test primes up to that value, because any larger factor pairs with a smaller one.",
          "Divide by each prime in turn. If none divides evenly, the number is prime.",
        ],
        paragraphs: ["For 97, the square root is about 9.8, so test 2, 3, 5 and 7. None divides evenly, so 97 is prime. The calculator uses the same method, and shows the smallest factor when a number is not prime."],
      },
      {
        h2: "Numbers that look prime but are not",
        table: { headers: ["Number", "Factors"], rows: [["51", "3 × 17"], ["57", "3 × 19"], ["87", "3 × 29"], ["91", "7 × 13"], ["119", "7 × 17"], ["133", "7 × 19"], ["221", "13 × 17"], ["1,001", "7 × 11 × 13"]] },
      },
    ],
    faqs: [
      { q: "Is 1 a prime number?", a: "No. A prime has exactly two divisors, 1 and itself. The number 1 has only one." },
      { q: "What are primes used for?", a: "Encryption such as RSA relies on the fact that multiplying two large primes is easy, while splitting the result back into them is extremely slow." },
    ],
  },
  "mod-calculator.html": {
    meta: { directAnswer: "A mod B is the remainder after dividing A by B. 17 mod 5 = 2, because 5 goes into 17 three times (15) with 2 left over." },
    sections: [
      {
        h2: "Worked examples",
        table: { headers: ["Expression", "Division", "Remainder"], rows: [["17 mod 5", "3 × 5 = 15", "2"], ["20 mod 4", "5 × 4 = 20", "0"], ["7 mod 10", "0 × 10 = 0", "7"], ["100 mod 7", "14 × 7 = 98", "2"], ["365 mod 7", "52 × 7 = 364", "1"]] },
        paragraphs: ["To do it on a normal calculator, divide A by B, drop the decimals, multiply back by B and subtract from A. If A is smaller than B, the answer is A itself."],
      },
      {
        h2: "Where mod is used",
        list: [
          "<strong>Clocks:</strong> 15:00 on a 12-hour clock is 15 mod 12 = 3.",
          "<strong>Even or odd:</strong> a number is even when n mod 2 = 0.",
          "<strong>Days of the week:</strong> 100 days from a Monday is a Wednesday, because 100 mod 7 = 2.",
          "<strong>Programming:</strong> looping through a list, or acting on every tenth item.",
          "<strong>Check digits:</strong> ISBN, IBAN and card numbers use a mod test to catch typing errors.",
        ],
      },
      {
        h2: "Negative numbers",
        paragraphs: ["Tools disagree here. This calculator, like JavaScript, C and Java, gives the result the sign of A, so −17 mod 5 is −2. Python, Excel and Google Sheets give it the sign of B, so the answer is 3. In mathematics the usual answer is also 3, the non-negative one. To convert, add B to a negative result: −2 + 5 = 3."],
      },
    ],
    faqs: [
      { q: "Can B be zero?", a: "No. Dividing by zero is undefined, so there is no remainder." },
      { q: "How do I calculate mod in Excel?", a: "Use =MOD(A1, B1). In most programming languages the operator is %, as in 17 % 5." },
    ],
  },
  "pounds-to-stone-converter.html": {
    meta: { directAnswer: "1 stone = 14 pounds. Divide pounds by 14 for stone; the remainder is the extra pounds. 154 lb is exactly 11 stone." },
    sections: [
      { h2: "Pounds to stone and kg chart", table: { headers: ["Pounds", "Stone and pounds", "Kilograms"], rows: [100, 110, 120, 130, 140, 150, 160, 170, 180, 190, 200, 220, 250].map((p) => [`${p} lb`, `${Math.floor(p / 14)} st ${p % 14} lb`, `${f(p * 0.45359237)} kg`]) } },
      {
        h2: "Working it out",
        paragraphs: [
          "Take 165 lb. 14 goes into 165 eleven times (154), leaving 11, so the answer is 11 st 11 lb. To go back, multiply the stone by 14 and add the pounds: 11 × 14 + 11 = 165.",
          "Be careful with decimals. 11.5 stone is 11 st 7 lb, not 11 st 5 lb, because half a stone is 7 pounds.",
        ],
      },
      {
        h2: "Who uses stone?",
        paragraphs: ["Stone is an everyday unit for body weight in the UK and Ireland. Doctors and hospitals there record weight in kilograms, and most other countries use kilograms or pounds. One stone is 6.35 kg, so losing a stone means losing 14 lb or about 6.4 kg."],
      },
    ],
    faqs: [
      { q: "How many pounds are in 10 stone?", a: "140 lb, or about 63.5 kg." },
      { q: "Is the plural stone or stones?", a: "For weight, people normally say stone: \"she weighs nine stone\"." },
    ],
  },
  "words-to-pages-calculator.html": {
    meta: { directAnswer: "Pages = words ÷ words per page. Count about 250 words per double-spaced page and 500 per single-spaced page in a 12-point font. 1,500 words is 6 double-spaced or 3 single-spaced pages." },
    sections: [
      { h2: "Words to pages table", table: { headers: ["Words", "Double-spaced (250)", "1.5 spacing (333)", "Single-spaced (500)"], rows: [300, 500, 750, 1000, 1500, 2000, 2500, 3000, 5000, 10000].map((w) => [f(w, 0), ...[250, 333, 500].map((p) => f(w / p))]) } },
      {
        h2: "What changes the page count",
        list: [
          "<strong>Font:</strong> 12-point Times New Roman fits more words than 12-point Arial or Calibri with the same spacing.",
          "<strong>Margins:</strong> the usual 1 inch (2.54 cm) is assumed. Wider margins add pages.",
          "<strong>Layout:</strong> headings, short paragraphs, lists, tables and images all use more space than plain text.",
        ],
        paragraphs: ["For an exact rate, count the words on one full page of your own document and enter that number as words per page."],
      },
      {
        h2: "Essays, novels and speeches",
        paragraphs: [
          "If an assignment gives a word limit, follow the word count and ignore pages. If it gives pages, check the required font and spacing first, because 5 pages can mean 1,250 or 2,500 words.",
          "Manuscripts are normally counted at 250 words a page, so an 80,000-word novel is about 320 pages. For a speech, time matters more than pages: 130 words a minute is a comfortable pace, so 5 minutes is about 650 words.",
        ],
      },
    ],
    faqs: [
      { q: "How many pages is 1,000 words?", a: "About 4 pages double-spaced or 2 pages single-spaced." },
      { q: "Do references count toward the word limit?", a: "It depends on the rules you were given. Many universities leave out the reference list but count in-text citations." },
    ],
  },
};
