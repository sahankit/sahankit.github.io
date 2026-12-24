/** E-E-A-T: named founder, company, city, contact email. Nickname only as a pair. */
import { SITE_PUBLISHER, siteOwnerLine } from "./seo-build.mjs";
import { buildInfoPages } from "./site-legal.mjs";

let failed = 0;
function assert(cond, msg) {
  if (!cond) {
    console.error(msg);
    failed++;
  }
}

assert(SITE_PUBLISHER.founder === "Ankit Kumar Sah", "founder must be Ankit Kumar Sah");
assert(SITE_PUBLISHER.persona === "Useless Engineer", "persona must be Useless Engineer");
assert(
  !/useless engineer/i.test(SITE_PUBLISHER.brand || ""),
  "SITE_PUBLISHER.brand must be the product name, not the nickname alone",
);
assert(SITE_PUBLISHER.company === "Sah Technologies", "company must be Sah Technologies");
assert(SITE_PUBLISHER.locality === "Bangalore", "locality must be Bangalore");
assert(
  SITE_PUBLISHER.contactEmail === "ankitkumarsah88@gmail.com",
  "contact email must be ankitkumarsah88@gmail.com",
);

const owner = siteOwnerLine();
assert(/Ankit Kumar Sah/.test(owner), `siteOwnerLine missing founder: ${owner}`);
assert(/Sah Technologies/.test(owner), `siteOwnerLine missing company: ${owner}`);
assert(/Bangalore/.test(owner), `siteOwnerLine missing city: ${owner}`);
assert(/ankitkumarsah88@gmail\.com/.test(owner), `siteOwnerLine missing email: ${owner}`);

const pages = buildInfoPages({ siteName: "ToolHQ", toolCount: 591 });
const about = pages.find((p) => p.slug === "about");
const contact = pages.find((p) => p.slug === "contact");
assert(Boolean(about), "about page missing");
assert(Boolean(contact), "contact page missing");

if (about) {
  assert(/Ankit Kumar Sah/.test(about.body), "about missing founder name");
  assert(/Useless Engineer/.test(about.body), "about missing paired persona");
  assert(/Sah Technologies/.test(about.body), "about missing Sah Technologies");
  assert(/Bangalore/.test(about.body), "about missing Bangalore");
  assert(/mailto:ankitkumarsah88@gmail\.com/.test(about.body), "about missing mailto");
  assert(/href="\/contact\/"/.test(about.body), "about missing /contact/ link");
}
if (contact) {
  assert(/Ankit Kumar Sah/.test(contact.body), "contact missing founder name");
  assert(/Useless Engineer/.test(contact.body), "contact missing paired persona");
  assert(/mailto:ankitkumarsah88@gmail\.com/.test(contact.body), "contact missing mailto");
  assert(/Sah Technologies/.test(contact.body), "contact missing publisher");
}

if (failed) process.exit(1);
console.log("publisher-attribution: OK");
