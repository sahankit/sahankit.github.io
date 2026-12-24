/**
 * In-depth guide content for the grade and GPA calculators and car depreciation.
 * Same shape as seo-money-depth.mjs, merged with withMoneyDepth. Titles are left alone so the
 * translated copies keep their translated titles. Tables use the same formulas as the tools.
 */
const pc = (n, d = 1) => `${n.toFixed(d)}%`;
const needed = (cur, w, target) => (target - cur * (1 - w)) / w;
const needCell = (cur, w, t) => {
  const n = needed(cur, w, t);
  return n > 100 ? "Out of reach" : n < 0 ? "Already there" : pc(n);
};
const num = (n) => Math.round(n).toLocaleString("en-US");
const carValue = (price, rate, years) => price * Math.pow(1 - rate / 100, years);

export const studentPageDepth = {
  "gpa-calculator.html": {
    meta: { directAnswer: "GPA = total of (grade points × credits) ÷ total credits. An A (4.0) in a 3-credit course and a B (3.0) in a 4-credit course give (12 + 12) ÷ 7 = 3.43." },
    sections: [
      {
        h2: "Letter grades to grade points",
        paragraphs: ["The calculator takes grade points, so convert your letter grades first. This is the common US 4.0 scale. Some colleges do not use plus and minus grades, and a few give 4.3 for an A+, so check your transcript key."],
        table: {
          headers: ["Letter", "Grade points", "Typical percentage"],
          rows: [["A", "4.0", "93–100"], ["A−", "3.7", "90–92"], ["B+", "3.3", "87–89"], ["B", "3.0", "83–86"], ["B−", "2.7", "80–82"], ["C+", "2.3", "77–79"], ["C", "2.0", "73–76"], ["C−", "1.7", "70–72"], ["D", "1.0", "60–69"], ["F", "0.0", "Below 60"]],
        },
      },
      {
        h2: "Worked example",
        table: {
          headers: ["Course", "Grade", "Credits", "Points × credits"],
          rows: [["Biology", "A (4.0)", "4", "16.0"], ["English", "B+ (3.3)", "3", "9.9"], ["Statistics", "B (3.0)", "3", "9.0"], ["History", "A− (3.7)", "3", "11.1"], ["Total", "", "13", "46.0"]],
        },
        paragraphs: [`GPA = 46.0 ÷ 13 = ${(46 / 13).toFixed(2)}. Biology counts most because it has the most credits, so a low grade in a 4-credit course hurts more than the same grade in a 1-credit lab.`],
      },
      {
        h2: "Updating your cumulative GPA",
        paragraphs: [
          `Do not average two GPAs directly unless both cover the same number of credits. Enter each as one row: your old GPA with its total credits, then the new term's GPA with its credits. For example, 3.20 over 45 credits plus 3.80 over 15 credits is (144 + 57) ÷ 60 = ${((3.2 * 45 + 3.8 * 15) / 60).toFixed(2)}.`,
          "The more credits you have, the slower your GPA moves. That is why early terms matter so much.",
        ],
      },
    ],
    faqs: [
      { q: "Do pass/fail courses count toward GPA?", a: "Usually a pass earns credits but no grade points, so leave it out. Some colleges count a fail as 0.0. Check your registrar's policy." },
      { q: "What happens when I repeat a course?", a: "It depends on the college. Some replace the old grade, some average both attempts and some keep both. Enter the courses the way your transcript counts them." },
    ],
  },
  "semester-gpa-calculator.html": {
    meta: { directAnswer: "Semester GPA = this term's quality points ÷ this term's credits. Quality points are grade points × credit hours for each course." },
    sections: [
      {
        h2: "How the default example works",
        table: { headers: ["Credits", "Grade points", "Quality points"], rows: [["3", "4.0", "12.0"], ["4", "3.7", "14.8"], ["3", "3.0", "9.0"], ["10", "", "35.8"]] },
        paragraphs: ["35.8 ÷ 10 = 3.58. Replace these rows with your own courses and add more as needed."],
      },
      {
        h2: "Semester GPA and cumulative GPA",
        paragraphs: [
          "Semester GPA covers one term. Cumulative GPA covers every graded credit so far. Colleges often use both: the dean's list usually looks at the semester, while graduation honors and academic standing usually look at the cumulative figure.",
          `One strong term lifts the cumulative figure less than people expect. With a 2.80 after 60 credits, a 4.00 over the next 15 credits brings you to ${((2.8 * 60 + 4 * 15) / 75).toFixed(2)}.`,
        ],
      },
      {
        h2: "Planning the term",
        list: [
          "Enter the grades you expect now, then change one course at a time to see which one moves the result most.",
          "Courses with more credits have more effect, so give them study time first.",
          "Withdrawn courses normally carry no grade points, but may affect financial aid or full-time status. Ask before you drop one.",
        ],
      },
    ],
    faqs: [{ q: "Is 3.5 a good semester GPA?", a: "On a 4.0 scale it is roughly halfway between a B+ and an A−. Many colleges set the dean's list near 3.5, but the cutoff varies." }],
  },
  "high-school-gpa-calculator.html": {
    meta: { directAnswer: "Unweighted high school GPA averages your grades on a 4.0 scale (A=4, B=3, C=2, D=1, F=0). Weighted GPA adds extra points for harder classes; this calculator adds 0.5 for each class you mark as Honors or AP." },
    sections: [
      {
        h2: "Weighted and unweighted compared",
        table: {
          headers: ["Class", "Grade", "Unweighted", "Weighted here (+0.5)"],
          rows: [["AP Chemistry", "B", "3.0", "3.5"], ["Honors English", "A", "4.0", "4.5"], ["Algebra II", "A", "4.0", "4.0"], ["World History", "B", "3.0", "3.0"], ["GPA", "", "3.50", "3.75"]],
        },
        paragraphs: ["Leave every box unticked to get your unweighted GPA, then tick the Honors and AP classes to see the weighted figure."],
      },
      {
        h2: "Your school may weight classes differently",
        paragraphs: [
          "A common system adds 0.5 for Honors and 1.0 for AP or IB classes. This tool adds 0.5 for both, so if your school gives a full point for AP, your official weighted GPA will be higher than the result here.",
          "Your counselor or student handbook will have the exact scale. Some schools also use plus and minus grades, which this simple version leaves out.",
        ],
      },
      {
        h2: "What colleges look at",
        paragraphs: ["Many colleges recalculate GPA with their own method, often using only core subjects such as English, maths, science, social studies and languages. They also look at how demanding your classes were for your school. A B in a hard class can be viewed more kindly than an easy A, but there is no single rule."],
      },
    ],
    faqs: [
      { q: "Can a high school GPA be above 4.0?", a: "Yes, if it is weighted. An unweighted GPA cannot go above 4.0 on this scale." },
      { q: "What should I enter for credits?", a: "Use 1 for a full-year class and 0.5 for a one-semester class, or follow the credits on your transcript. If every class counts equally, leave them all at 1." },
    ],
  },
  "final-grade-calculator.html": {
    meta: { directAnswer: "Course grade = the sum of (category grade × weight) ÷ the sum of weights. With 90% on work worth 40%, 82% on work worth 30% and 88% on work worth 30%, the grade is 87%." },
    sections: [
      {
        h2: "Worked example",
        table: { headers: ["Category", "Grade", "Weight", "Contribution"], rows: [["Homework", "90%", "40%", "36.0"], ["Midterm", "82%", "30%", "24.6"], ["Final exam", "88%", "30%", "26.4"], ["Course grade", "", "100%", "87.0"]] },
        paragraphs: ["Use the category weights from your syllabus. If a category has several scores, average them first and enter the average."],
      },
      {
        h2: "If some work is not graded yet",
        paragraphs: [
          "Leave out the categories that have no grade. The calculator divides by the weights you entered, so it shows your standing on graded work only. With just homework and the midterm above, that is (36.0 + 24.6) ÷ 70% = 86.6%.",
          "To find out what you need on the final exam for a target grade, use the test grade calculator instead.",
        ],
      },
      {
        h2: "Common mistakes",
        list: [
          "Averaging all scores equally when the syllabus gives them different weights.",
          "Entering points instead of percentages. A score of 42 out of 50 is 84%.",
          "Forgetting dropped scores. If the lowest quiz is dropped, remove it before averaging.",
          "Counting a missing assignment as blank when your teacher counts it as zero.",
        ],
      },
    ],
    faqs: [{ q: "What if the weights do not add up to 100%?", a: "The result is still correct for the work you entered, because it divides by the total weight. If you have entered everything and the total is not 100%, check your syllabus for a missing category." }],
  },
  "test-grade-calculator.html": {
    meta: { directAnswer: "Needed final exam score = (target grade − current average × (1 − final weight)) ÷ final weight. With an 86% average and a final worth 30%, you need 99.33% on the final to finish with 90%." },
    sections: [
      {
        h2: "Score needed to finish with 90%",
        paragraphs: ["Find your current average on the left and the weight of your final along the top:"],
        table: { headers: ["Current average", "Final worth 20%", "Final worth 30%", "Final worth 40%"], rows: [80, 85, 88, 90, 92, 95].map((c) => [`${c}%`, ...[0.2, 0.3, 0.4].map((w) => needCell(c, w, 90))]) },
      },
      {
        h2: "How to read the result",
        paragraphs: [
          "A heavier final helps if you need to raise your grade and hurts if you need to protect it. From an 88% average, reaching 90% takes 98% on a final worth 20%, but only 93% on one worth 40%.",
          "If the result is above 100%, the target is out of reach without extra credit. Lower the target until the score looks realistic, then study for that. If it is below zero, you have already secured the target.",
        ],
      },
      {
        h2: "Get the current average right",
        paragraphs: ["Your current average should cover everything except the final, using the syllabus weights. If your grade portal already includes a zero for the unsat final, the average it shows is too low. The final grade calculator can work out the average from each category."],
      },
    ],
    faqs: [
      { q: "What if I only need to pass?", a: "Set the target to your course's passing grade, such as 60% or 70%. Some courses also require a minimum score on the final itself." },
      { q: "Does this work for a midterm?", a: "Yes, if the test is the last piece of graded work you are planning for. Enter its weight as a share of all the work graded up to that point." },
    ],
  },
  "letter-grade-calculator.html": {
    meta: { directAnswer: "On the common US scale, 90% and above is an A, 80–89% a B, 70–79% a C, 60–69% a D, and below 60% an F. You can change each cutoff to match your class." },
    sections: [
      {
        h2: "Common grading scales",
        table: { headers: ["Letter", "10-point scale", "7-point scale", "Grade points"], rows: [["A", "90–100", "93–100", "4.0"], ["B", "80–89", "85–92", "3.0"], ["C", "70–79", "77–84", "2.0"], ["D", "60–69", "70–76", "1.0"], ["F", "Below 60", "Below 70", "0.0"]] },
        paragraphs: ["The calculator starts with the 10-point scale. For the 7-point scale, set the minimums to 93, 85, 77 and 70. An 87% is a B on both, but a 91% is an A on one and a B on the other."],
      },
      {
        h2: "Rounding and plus or minus grades",
        paragraphs: [
          "The tool does not round. A score of 89.5% stays a B unless you lower the A cutoff to 89.5. Many teachers round up at .5 and many do not, so check the syllabus before counting on it.",
          "This version returns whole letters only. Where plus and minus grades are used, the top of each band is usually a plus and the bottom a minus: for example 87–89 is a B+, 83–86 a B and 80–82 a B−.",
        ],
      },
      {
        h2: "From points to a percentage",
        paragraphs: ["Divide the points you earned by the points available and multiply by 100. 43 out of 50 is 86%, a B on the 10-point scale. If your teacher curves the test, apply the curve first."],
      },
    ],
    faqs: [{ q: "Is 70% a passing grade?", a: "It is a C on the 10-point scale, which passes in most US schools. Some college majors require a C or better in core courses, so a D may earn credit but not count toward the major." }],
  },
  "weighted-average-calculator.html": {
    meta: { directAnswer: "Weighted average = the sum of (value × weight) ÷ the sum of weights. Scores of 92, 78 and 88 with weights of 30, 20 and 50 give 87.2." },
    sections: [
      {
        h2: "Worked example",
        table: { headers: ["Score", "Weight", "Score × weight"], rows: [["92", "30", "2,760"], ["78", "20", "1,560"], ["88", "50", "4,400"], ["Total", "100", "8,720"]] },
        paragraphs: ["8,720 ÷ 100 = 87.2. The simple average of the three scores is 86.0. The weighted result is higher because the two better scores carry 80% of the weight."],
      },
      {
        h2: "When to use a weighted average",
        list: [
          "<strong>Course grades:</strong> exams and homework count for different shares.",
          "<strong>GPA:</strong> grade points weighted by credit hours.",
          "<strong>Average price paid:</strong> each purchase price weighted by the quantity bought.",
          "<strong>Survey or review scores:</strong> each group's average weighted by the number of people in it.",
        ],
      },
      {
        h2: "Mistakes to avoid",
        paragraphs: [
          "Do not average averages without weights. If one class of 10 students averages 90 and another of 30 averages 70, the overall average is 75, not 80, because the larger class counts three times as much.",
          "Weights do not have to total 100. Only their proportions matter, so 3, 2 and 5 give the same answer as 30, 20 and 50.",
        ],
      },
    ],
    faqs: [{ q: "What is the difference between a mean and a weighted average?", a: "A mean treats every value equally. A weighted average lets some values count more. When all the weights are the same, the two are identical." }],
  },
  "class-rank-calculator.html": {
    meta: { directAnswer: "Top percentage = rank ÷ class size × 100. Ranked 12th of 120 students, you are in the top 10% of the class." },
    sections: [
      {
        h2: "Rank needed for each cutoff",
        table: { headers: ["Class size", "Top 5%", "Top 10%", "Top 25%", "Top 50%"], rows: [80, 120, 250, 400, 600].map((n) => [String(n), ...[0.05, 0.1, 0.25, 0.5].map((p) => `${Math.floor(n * p + 1e-9)} or better`)]) },
      },
      {
        h2: "Top percentage and percentile",
        paragraphs: [
          `The calculator shows both. Top percentage says how close you are to first place, so smaller is better. Percentile says what share of the class you match or beat, so larger is better. For 12th of 120, the percentile is (120 − 12 + 1) ÷ 120 × 100 = ${((109 / 120) * 100).toFixed(2)}.`,
          "Other sources may define percentile as the share you strictly beat, which gives a slightly lower number. On an application, copy the rank and class size as printed on your transcript.",
        ],
      },
      {
        h2: "Things that change your rank",
        list: [
          "<strong>Weighted or unweighted GPA:</strong> schools that rank by weighted GPA favour students who take Honors and AP classes.",
          "<strong>Ties:</strong> students with the same GPA often share a rank, and the next rank is skipped.",
          "<strong>Class size:</strong> 10th of 40 is the top 25%, while 10th of 400 is the top 2.5%.",
        ],
      },
    ],
    faqs: [{ q: "What if my school does not rank students?", a: "Many schools have stopped. Applications normally let you say that rank is not reported. Do not estimate one." }],
  },
  "percentage-to-cgpa-calculator.html": {
    meta: { directAnswer: "CGPA = percentage ÷ 9.5 under the common CBSE-style rule. 76% is a CGPA of 8.00 on a 10-point scale." },
    sections: [
      {
        h2: "Percentage to CGPA table",
        table: { headers: ["Percentage", "CGPA (÷ 9.5)", "Percentage ÷ 10"], rows: [95, 90, 85, 80, 75, 70, 65, 60, 55, 50].map((p) => [`${p}%`, (p / 9.5).toFixed(2), (p / 10).toFixed(1)]) },
        paragraphs: ["Some universities use the simpler percentage ÷ 10. The gap is about half a grade point at the top of the scale, which matters if a job or course has a cutoff."],
      },
      {
        h2: "Where 9.5 comes from",
        paragraphs: [
          "CBSE introduced the 9.5 multiplier for its Class 10 grading: percentage = CGPA × 9.5. This page reverses it. Because of the formula, any percentage above 95 gives a CGPA over 10, which is not a valid grade; treat it as 10.",
          "Engineering and other universities often publish their own formula, and some subtract a fixed amount before converting. Your university's rule always overrides this one.",
        ],
      },
      {
        h2: "Using the result on applications",
        paragraphs: ["If a form asks for CGPA and your marksheet shows a percentage, look for an official conversion rule or certificate from your university first. If there is none, give the percentage as printed or state the formula you used. Employers and admissions offices check the figure against your marksheet."],
      },
    ],
    faqs: [
      { q: "What is 8 CGPA in percentage?", a: "76% with the 9.5 multiplier, or 80% where a university multiplies by 10." },
      { q: "Is a 10-point CGPA the same as a 4.0 GPA?", a: "No. Dividing by 2.5 gives only a rough idea. Universities abroad use their own conversion or a credential evaluation service." },
    ],
  },
  "car-depreciation-calculator.html": {
    meta: { directAnswer: "Car value after n years = price × (1 − yearly depreciation)^n. A car bought for 800,000 that loses 15% a year is worth about 354,964 after 5 years." },
    sections: [
      {
        h2: "Car depreciation per km or mile",
        paragraphs: [
          "Depreciation per km = (purchase price − value at the end) ÷ total distance driven. A car bought for 800,000 that loses 15% a year is down 445,036 after 5 years. At 15,000 km a year that is 75,000 km, so depreciation costs 5.93 per km. Use miles in the distance field to get the cost per mile.",
          "The more you drive, the lower the cost per km, because the same loss is spread over more distance. Very high mileage also lowers the resale price, so raise the yearly rate if you drive far more than average.",
        ],
        table: { headers: ["Distance per year", "Distance in 5 years", "Depreciation per km"], rows: [5000, 10000, 15000, 20000, 30000].map((d) => [num(d), num(d * 5), ((800000 - carValue(800000, 15, 5)) / (d * 5)).toFixed(2)]) },
      },
      {
        h2: "Full cost of a trip, including depreciation",
        paragraphs: [
          "Fuel is only part of what a trip costs. Add fuel per km, servicing and tyres per km, and depreciation per km, then multiply by the distance. With the example above, a 200 km trip uses up about 1,187 of the car's value before fuel.",
          "This figure helps when you split costs with passengers, set a price for deliveries, or compare driving with a taxi or train. An employer or tax office may use its own fixed rate per km, so check that before you claim expenses.",
        ],
      },
      {
        h2: "Share of the price left each year",
        table: { headers: ["After", "10% a year", "15% a year", "20% a year"], rows: [1, 2, 3, 5, 7, 10].map((y) => [y === 1 ? "1 year" : `${y} years`, ...[10, 15, 20].map((r) => pc(carValue(100, r, y)))]) },
        paragraphs: ["The loss is largest in money terms at the start, because each year's percentage applies to a smaller value. At 15%, a car costing 800,000 loses 120,000 in the first year and " + num(carValue(800000, 15, 4) - carValue(800000, 15, 5)) + " in the fifth."],
      },
      {
        h2: "Choosing a depreciation rate",
        paragraphs: [
          "New cars often lose more in the first year than later, so a single yearly rate is a simplification. To find a realistic rate for your model, look up what three- to five-year-old examples sell for and adjust the rate until the calculator matches.",
          "Mileage, service history, accident repairs, fuel type and local demand all move the price. Popular models with cheap parts tend to hold value better.",
        ],
      },
      {
        h2: "Market value, tax and insurance",
        paragraphs: ["This is an estimate of resale value. Tax depreciation follows fixed rates set by law, and insurers use their own schedule to set the insured value. Use the official rate for accounts or a claim, not this result."],
      },
    ],
    faqs: [
      { q: "How do I work out the yearly rate from two prices?", a: "Rate = 1 − (current value ÷ purchase price)^(1 ÷ years). A car that falls from 800,000 to 500,000 in 3 years lost about 14.5% a year." },
      { q: "How do I calculate car depreciation per km?", a: "Subtract the expected resale value from the purchase price, then divide by the distance you will drive in that time. A loss of 445,036 over 75,000 km is 5.93 per km." },
      { q: "Is it cheaper to buy a used car?", a: "Often, because the first owner takes the steepest loss. Set the saving against higher repair costs and a shorter warranty." },
    ],
  },
};
