/** AdSense quality: index policy + no shared boilerplate on stub tools. */
import {
  allowGenericSeoBoilerplate,
  shouldIndexEnglishTool,
  shouldIndexLocaleToolPage,
  shouldIndexMicrosite,
  visibleWordCount,
  toolHasEnoughContentForAds,
  MIN_AD_WORDS,
} from "./seo-index-policy.mjs";
import { enrichToolSeo } from "./seo-build.mjs";

let failed = 0;
function assert(cond, msg) {
  if (!cond) {
    console.error(msg);
    failed++;
  }
}

assert(shouldIndexEnglishTool({ file: "income-tax-calculator.html", category: "india" }), "income tax should stay indexed");
assert(shouldIndexEnglishTool({ file: "word-counter.html", category: "writing" }), "word counter should stay indexed");
assert(!shouldIndexEnglishTool({ file: "love-calculator.html", category: "calculators" }), "love calculator must be noindex");
assert(!shouldIndexEnglishTool({ file: "free-online-chat.html", category: "chat" }), "chat landings must be noindex");
assert(!shouldIndexEnglishTool({ file: "2048-game.html", category: "games" }), "games must be noindex");
assert(shouldIndexEnglishTool({ file: "webcam-test.html", category: "tests" }), "device tests should be indexed");
assert(shouldIndexEnglishTool({ file: "gpa-calculator.html", category: "student" }), "grade calculators should be indexed");
// Thin pages stay indexed; only ads are gated by word count (premium tools always qualify).
const thinConverter = { file: "kph-to-mph-converter.html", category: "calculators" };
assert(shouldIndexEnglishTool(thinConverter), "thin converter stays indexed");
assert(!toolHasEnoughContentForAds(thinConverter, 160), "thin converter must be ad-free");
assert(toolHasEnoughContentForAds(thinConverter, MIN_AD_WORDS), "converter with enough copy may carry ads");
assert(toolHasEnoughContentForAds({ file: "income-tax-calculator.html" }, 10), "premium tools ignore word gate");
assert(visibleWordCount("<p>one two</p><script>x y z</script><style>a b</style> three &amp; four") === 4, "visibleWordCount strips scripts, styles, tags, entities");
assert(shouldIndexLocaleToolPage("hi"), "Hindi tool pages may be indexed");
assert(shouldIndexLocaleToolPage("de"), "translated tool pages may be indexed in every language");
assert(!shouldIndexLocaleToolPage("en"), "English is not a translated copy");
assert(!shouldIndexLocaleToolPage(), "no locale means no translated copy to index");
assert(shouldIndexMicrosite({ slug: "finance" }), "finance hub stays indexed");
assert(!shouldIndexMicrosite({ slug: "chat" }), "chat hub must be noindex");
assert(!shouldIndexMicrosite({ slug: "games" }), "games hub must be noindex");

assert(allowGenericSeoBoilerplate({ file: "income-tax-calculator.html" }), "premium tools may keep shared FAQ fillers");
assert(!allowGenericSeoBoilerplate({ file: "salary-calculator.html" }), "salary estimator must not get generic boilerplate");
assert(!allowGenericSeoBoilerplate({ file: "text-to-speech.html" }), "text-to-speech must not get generic boilerplate");
assert(!allowGenericSeoBoilerplate({ file: "love-calculator.html" }), "love calculator must not get generic boilerplate");

const stub = enrichToolSeo(null, {
  file: "salary-calculator.html",
  card: "Salary estimator",
  desc: "Rough monthly in-hand from CTC.",
  body: '<label for="ctc">CTC</label><button class="primary">Estimate</button>',
  category: "india",
});
const stubText = JSON.stringify(stub);
assert(!/fast answer without installing/.test(stubText), "stub SEO still has shared 'fast answer' paragraph");
assert(!/Does my data leave my device/.test(stubText), "stub SEO still has generic data FAQ");
assert(!/Is this salary estimator free/.test(stubText), "stub SEO still has generic free FAQ");

const premium = enrichToolSeo(
  {
    faqs: [{ q: "Unique tax FAQ?", a: "About slabs." }],
    sections: [{ h2: "About", paragraphs: ["Dedicated FY 2026–27 income tax content."] }],
  },
  {
    file: "income-tax-calculator.html",
    card: "Income tax calculator",
    desc: "FY 2026–27 new vs old regime.",
    body: '<label for="income">Income</label><button class="primary">Calculate</button>',
    category: "india",
  },
);
assert(
  premium.faqs?.some((f) => f.q === "Unique tax FAQ?"),
  "premium unique FAQ was dropped",
);

if (failed) process.exit(1);
console.log("seo-index-policy: OK");
