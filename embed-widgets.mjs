/**
 * Embeddable calculator widgets for other websites (/embed/<slug>/) and the /embed/ landing page.
 *
 * Bloggers paste an <iframe> of a widget into a post; each widget carries a followable
 * "… by ToolHQ" link back to the full tool. Widget pages are noindex (canonical → full tool)
 * so they never compete with the main pages in search.
 *
 * Formulas are copied from the full tool pages so the numbers match exactly:
 *   emi-calculator, sip-calculator, fd-calculator, ppf-calculator, home-loan-calculator
 *   (inline scripts in build-site.mjs / tools-batch*.mjs) and income-tax-calculator
 *   (window.IndiaTax from /assets/india-tax.js).
 */

/** Widgets offered for embedding. `height` is the iframe height (px) suggested in the embed code:
 *  enough for the content at a 280–320px phone width (wider columns leave some space; the optional autosize script trims it). */
export const EMBED_TOOLS = [
  { slug: "emi-calculator", name: "EMI calculator", height: 480 },
  { slug: "sip-calculator", name: "SIP calculator", height: 545 },
  { slug: "income-tax-calculator", name: "Income tax calculator", height: 450 },
  { slug: "fd-calculator", name: "FD calculator", height: 410 },
  { slug: "ppf-calculator", name: "PPF calculator", height: 480 },
  { slug: "home-loan-calculator", name: "Home loan EMI calculator", height: 545 },
];

const esc = (s) =>
  String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);

/* Inline CSS shared by every widget (kept well under 3 KB). Teal = --brand in assets/site.css. */
const CSS = `*{box-sizing:border-box}html{-webkit-text-size-adjust:100%}
body{margin:0;font:15px/1.45 ui-rounded,ui-sans-serif,system-ui,-apple-system,"Segoe UI",Roboto,Arial,sans-serif;color:#152825;background:#fff}
.w{max-width:600px;margin:0 auto;padding:14px;border:1px solid #dde8e5;border-radius:14px}
h1{margin:0 0 10px;font-size:17px;color:#0f766e}
.g{display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:8px 12px}
label{display:block;font-size:13px;color:#5a6b68}
input,select{width:100%;margin-top:3px;padding:8px 10px;font:inherit;color:inherit;border:1px solid #c5d5d1;border-radius:10px;background:#fff}
input:focus,select:focus{outline:0;border-color:#14b8a6;box-shadow:0 0 0 3px rgba(20,184,166,.25)}
.ig{display:flex;gap:6px}.ig select{width:auto}
details{margin-top:10px;font-size:13px}summary{cursor:pointer;color:#0f766e}details .g{margin-top:6px}
.s{display:grid;grid-template-columns:repeat(auto-fit,minmax(120px,1fr));gap:8px;margin-top:12px}
.s div{padding:10px;border-radius:10px;background:#f0fdfa;font-size:12px;color:#5a6b68}
.s b{display:block;font-size:17px;color:#115e59;word-break:break-word}
.m{margin:10px 0 0;font-size:13px}.m:empty{display:none}.e{color:#b42318}
.n{margin:8px 0 0;font-size:11px;color:#5a6b68}
.f{margin:10px 0 0;font-size:12px;text-align:right}.f a{color:#0d9488;font-weight:600}`;

/* Shared runtime: helpers, live recalculation, and height reporting to the host page.
   Height is the body's box, not documentElement.scrollHeight: the latter never drops below the
   iframe's own height, so the host could grow the iframe but never shrink it. */
const RUNTIME = `var $=function(i){return document.getElementById(i)},v=function(i){return Number($(i).value)},
inr=function(x){return '\\u20b9'+Math.round(x).toLocaleString('en-IN')};
function put(o){for(var k in o)$(k).textContent=o[k]}
function bad(ids,msg){ids.forEach(function(i){$(i).textContent='\\u2014'});$('msg').className='m e';$('msg').textContent=msg}
function okMsg(t){$('msg').className='m';$('msg').textContent=t||''}
function h(){try{parent.postMessage({toolhqEmbedHeight:Math.ceil(document.body.getBoundingClientRect().height)},'*')}catch(e){}}
function run(){calc();h()}
document.querySelectorAll('input,select').forEach(function(el){el.addEventListener('input',run);el.addEventListener('change',run)});
document.querySelectorAll('details').forEach(function(d){d.addEventListener('toggle',h)});
window.addEventListener('load',h);window.addEventListener('resize',h);
if(window.ResizeObserver)new ResizeObserver(h).observe(document.body);
run();`;

const field = (id, label, value, attrs = "") =>
  `<label>${label}<input id="${id}" type="number" inputmode="decimal" value="${value}"${attrs ? " " + attrs : ""}></label>`;
const stats = (items) => `<div class="s">${items.map(([id, label]) => `<div><b id="${id}">—</b>${label}</div>`).join("")}</div>`;

/** Per-widget markup and calc() (formulas identical to the full tool pages). */
const WIDGETS = {
  "emi-calculator": {
    h1: "EMI calculator",
    linkText: "EMI calculator",
    form: `<div class="g">${field("p", "Loan amount (₹)", 500000, 'min="1000" step="1000"')}${field("r", "Interest rate (% p.a.)", 10.5, 'min="0" max="50" step="0.05"')}<label>Tenure<span class="ig"><input id="n" type="number" inputmode="decimal" min="1" step="1" value="5"><select id="unit" aria-label="Tenure unit"><option value="y" selected>Years</option><option value="m">Months</option></select></span></label></div>`,
    out: stats([["emi", "Monthly EMI"], ["int", "Total interest"], ["tot", "Total payment"]]),
    note: "Reducing-balance EMI. Banks may add fees or insurance.",
    js: `function calc(){
var P=v('p'),rate=v('r'),raw=v('n'),months=Math.round($('unit').value==='y'?raw*12:raw);
if(!(P>0)||!(rate>=0)||rate>50||!(months>=1)||months>600){bad(['emi','int','tot'],!(P>0)?'Enter a loan amount above zero.':rate>50||!(rate>=0)?'Enter an interest rate between 0 and 50%.':'Enter a tenure between 1 month and 50 years.');return}
var i=rate/100/12,emi=i?P*i*Math.pow(1+i,months)/(Math.pow(1+i,months)-1):P/months,total=emi*months;
okMsg();put({emi:inr(emi),int:inr(total-P),tot:inr(total)})}`,
  },
  "sip-calculator": {
    h1: "SIP calculator",
    linkText: "SIP calculator",
    form: `<div class="g">${field("p", "Monthly SIP (₹)", 5000, 'min="0" step="500"')}${field("y", "Years", 10, 'min="1" max="40"')}${field("r", "Expected return (% p.a.)", 12, 'step="0.1"')}${field("step", "Annual step-up (%)", 0, 'min="0"')}</div>`,
    out: stats([["inv", "Invested"], ["fv", "Est. maturity"], ["gain", "Est. gains"]]),
    note: "Illustration only, not investment advice. Returns are not guaranteed.",
    js: `function sipFv(P,years,ann,stepPct){var i=ann/12,fv=0,invested=0,monthly=P;
for(var y=0;y<years;y++){for(var m=0;m<12;m++){invested+=monthly;fv=i===0?fv+monthly:(fv+monthly)*(1+i)}monthly*=1+stepPct}
return {inv:invested,fv:fv}}
function calc(){var P=v('p'),y=v('y'),r=v('r'),s=v('step');
if(!(P>0)||!(y>0)||y>100||!isFinite(r)||!isFinite(s)){bad(['inv','fv','gain'],'Enter a monthly amount and 1 to 100 years.');return}
var A=sipFv(P,y,r/100,s/100);okMsg();put({inv:inr(A.inv),fv:inr(A.fv),gain:inr(A.fv-A.inv)})}`,
  },
  "income-tax-calculator": {
    h1: "Income tax calculator (India)",
    linkText: "Income tax calculator",
    scripts: ["/assets/india-tax.js"],
    form: `<div class="g">${field("gross", "Annual gross salary (₹)", 1200000, 'min="0" step="1000"')}</div><details><summary>Old regime deductions</summary><div class="g">${field("c80c", "80C (max ₹1.5L)", 150000, 'min="0"')}${field("nps", "80CCD(1B) NPS (max ₹50k)", 0, 'min="0"')}${field("d80d", "80D health insurance", 25000, 'min="0"')}${field("hra", "HRA exemption", 120000, 'min="0"')}${field("other", "Other (80E, 80G…)", 0, 'min="0"')}</div></details>`,
    out: stats([["tn", "Tax · new regime"], ["to", "Tax · old regime"], ["inh", "Monthly in-hand (better regime)"]]),
    note: "Includes 4% cess and the 87A rebate. Estimate only, not tax advice.",
    js: `function calc(){var gross=v('gross');
if(!(gross>=0)||!window.IndiaTax){bad(['tn','to','inh'],'Enter your annual gross income.');return}
var ded={c80c:v('c80c'),nps:v('nps'),d80d:v('d80d'),hra:v('hra'),other:v('other')};
var neu=IndiaTax.fromGross(gross,'new',ded),old=IndiaTax.fromGross(gross,'old',ded),save=old.total-neu.total;
put({tn:inr(neu.total),to:inr(old.total),inh:inr((gross-Math.min(neu.total,old.total))/12)});
okMsg('FY '+IndiaTax.fy+': '+(Math.abs(save)<1?'both regimes give about the same tax.':(save>0?'new':'old')+' regime saves '+inr(Math.abs(save))+' a year.'))}`,
  },
  "fd-calculator": {
    h1: "FD calculator",
    linkText: "FD calculator",
    form: `<div class="g">${field("p", "Deposit (₹)", 200000, 'min="0" step="1000"')}${field("r", "Rate (% p.a.)", 7, 'step="0.1"')}${field("y", "Years", 3, 'min="0" step="0.25"')}</div>`,
    out: stats([["mat", "Maturity"], ["int", "Interest earned"]]),
    note: "Assumes quarterly compounding; bank rules vary.",
    js: `function calc(){var P=v('p'),r=v('r')/100,y=v('y');
if(!(P>0)||!isFinite(r)||!(y>=0)||y>100){bad(['mat','int'],'Enter a deposit, rate and tenure.');return}
var fv=P*Math.pow(1+r/4,4*y);okMsg();put({mat:inr(fv),int:inr(fv-P)})}`,
  },
  "ppf-calculator": {
    h1: "PPF calculator",
    linkText: "PPF calculator",
    form: `<div class="g">${field("y", "Annual deposit (₹)", 150000, 'min="500" max="150000" step="500"')}${field("r", "Interest rate (% p.a.)", 7.1, 'step="0.1"')}${field("t", "Years", 15, 'min="15" step="5"')}</div>`,
    out: stats([["mat", "Maturity"], ["dep", "Total deposited"], ["int", "Interest earned"]]),
    note: "Deposit at the start of each year, compounded yearly. Not an official quote.",
    js: `function calc(){var P=v('y'),r=v('r')/100,t=v('t');
if(!(P>0)||!isFinite(r)||!(t>0)||t>100){bad(['mat','dep','int'],'Enter a yearly deposit, rate and years.');return}
var bal=0,n=0;for(var i=0;i<t;i++){bal=(bal+P)*(1+r);n++}
okMsg();put({mat:inr(bal),dep:inr(P*n),int:inr(bal-P*n)})}`,
  },
  "home-loan-calculator": {
    h1: "Home loan EMI calculator",
    linkText: "Home loan EMI calculator",
    form: `<div class="g">${field("p", "Loan amount (₹)", 5000000, 'min="0" step="100000"')}${field("r", "Interest rate (% p.a.)", 8.5, 'step="0.01"')}${field("y", "Tenure (years)", 20, 'min="1"')}${field("pp", "Annual prepayment (₹)", 0, 'min="0" step="10000"')}</div>`,
    out: stats([["emi", "Monthly EMI"], ["int", "Total interest"], ["ten", "Tenure"]]),
    note: "Prepayment is applied once a year and shortens the tenure.",
    js: `function emi(P,annual,years){var n=years*12,r=annual/100/12;if(!r)return P/n;return P*r*Math.pow(1+r,n)/(Math.pow(1+r,n)-1)}
function scenario(P,rate,y,annualPp){var e=emi(P,rate,y),i=rate/100/12,bal=P,interest=0,m=0;
while(bal>0.5&&m<1200){m++;var it=bal*i;interest+=it;bal=bal+it-Math.min(e,bal+it);if(annualPp>0&&m%12===0)bal=Math.max(0,bal-annualPp)}
return {emi:e,interest:interest,months:m}}
function calc(){var P=v('p'),r=v('r'),y=v('y'),pp=v('pp')||0;
if(!(P>0)||!(r>=0)||!(y>0)||y>50||pp<0){bad(['emi','int','ten'],'Enter a loan amount, rate and 1 to 50 years.');return}
var A=scenario(P,r,y,pp);put({emi:inr(A.emi),int:inr(A.interest),ten:Math.floor(A.months/12)+' yr '+A.months%12+' mo'});
okMsg(pp>0?'Prepayment saves '+inr(scenario(P,r,y,0).interest-A.interest)+' in interest.':'')}`,
  },
};

function widgetHtml(tool, BASE) {
  const w = WIDGETS[tool.slug];
  const full = `${BASE}/${tool.slug}/`;
  const scripts = (w.scripts || []).map((s) => `<script src="${s}"></script>`).join("");
  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>${esc(tool.name)} widget | ToolHQ</title>
<meta name="robots" content="noindex, follow">
<link rel="canonical" href="${full}">
<style>${CSS}</style>
</head>
<body>
<main class="w">
<h1>${esc(w.h1)}</h1>
${w.form}
${w.out}
<p id="msg" class="m" role="status" aria-live="polite"></p>
<p class="n">${esc(w.note)}</p>
<p class="f"><a href="${full}?utm_source=embed" target="_blank" rel="noopener">${esc(w.linkText)} by ToolHQ</a></p>
</main>
${scripts}<script>
(function(){
${w.js}
${RUNTIME}
})();
</script>
</body>
</html>
`;
}

/** Widget pages: write each `html` to `file` (paths are relative to the site root). */
export function buildEmbedPages({ BASE }) {
  return EMBED_TOOLS.map((tool) => ({ file: `embed/${tool.slug}/index.html`, html: widgetHtml(tool, BASE) }));
}

/** The two-line snippet a site owner pastes: the iframe plus a plain-HTML credit link. */
export function embedCode(tool, BASE) {
  return (
    `<iframe src="${BASE}/embed/${tool.slug}/" width="100%" height="${tool.height}" style="border:0;max-width:600px" loading="lazy" title="${tool.name}"></iframe>` +
    // Branded anchor on purpose: keyword-rich links in distributed widgets count as link spam for Google.
    `<p style="font-size:12px">${tool.name} by <a href="${BASE}/${tool.slug}/">ToolHQ</a></p>`
  );
}

/** Optional host-page script: resizes our iframes to the height each widget reports. */
export function autosizeSnippet(BASE) {
  const origin = new URL(BASE).origin;
  return `<script>window.addEventListener("message",function(e){if(e.origin!=="${origin}"||!e.data||!e.data.toolhqEmbedHeight)return;document.querySelectorAll("iframe").forEach(function(f){if(f.contentWindow===e.source)f.style.height=e.data.toolhqEmbedHeight+"px"})});</script>`;
}

/**
 * The /embed/ landing page (indexable). Returns { slug, name, title, desc, body } — render `body`
 * through the site's normal page() template like the info pages (about/, privacy/ …).
 */
export function buildEmbedLanding({ BASE }) {
  const cards = EMBED_TOOLS.map((tool) => {
    const id = `code-${tool.slug}`;
    return `<section class="embed-widget" style="margin:28px 0">
<h2>${esc(tool.name)}</h2>
<p>Full version: <a href="/${tool.slug}/">${esc(tool.name)}</a>.</p>
<iframe src="/embed/${tool.slug}/" width="100%" height="${tool.height}" style="border:0;max-width:600px;display:block" loading="lazy" title="${esc(tool.name)} preview"></iframe>
<label for="${id}" style="display:block;margin-top:12px">Embed code</label>
<textarea id="${id}" readonly rows="4" style="width:100%;max-width:600px;font-family:var(--mono);font-size:12px" onclick="this.select()">${esc(embedCode(tool, BASE))}</textarea>
<p><button type="button" class="primary" data-copy="${id}">Copy embed code</button></p>
</section>`;
  }).join("\n");

  const body = `<header class="page-hero">
<h1>Free Calculator Widgets for Your Website</h1>
<p class="page-lead">Add a working EMI, SIP, income tax, FD, PPF or home loan calculator to your blog or website. Copy the code, paste it into your page, and your readers can calculate without leaving your article.</p>
</header>
<div class="prose prose--page">
<h2>How it works</h2>
<ul>
<li><strong>Free:</strong> no sign-up, no API key and no usage limit.</li>
<li><strong>No ads or tracking inside the widget:</strong> it loads only the calculator, its styles and its formula.</li>
<li><strong>Same numbers as our full tools:</strong> each widget uses the same formula as the matching calculator page.</li>
<li><strong>Responsive:</strong> fits widths from 280 to 600 pixels, so it works in a sidebar or an article column.</li>
<li><strong>Private:</strong> calculations run in your reader's browser; nothing they type is sent to a server.</li>
</ul>
<h2>Using WordPress? Install the free plugin</h2>
<p>The <a href="https://wordpress.org/plugins/toolhq-calculators/" target="_blank" rel="noopener">ToolHQ Calculators plugin</a> adds all six calculators to WordPress, so you don't have to copy any code:</p>
<ol>
<li>In your WordPress admin, go to Plugins &gt; Add New and search for "ToolHQ Calculators".</li>
<li>Click Install, then Activate.</li>
<li>Add the "ToolHQ Calculator" block to a post, or use a shortcode such as <code>[toolhq_calculator type="emi"]</code>.</li>
</ol>
<p>The calculators adjust their height automatically. The credit link is off unless you turn it on in Settings &gt; ToolHQ Calculators.</p>
<h2>On any other website</h2>
<p>Paste the code into an HTML or "Custom HTML" block (WordPress, Blogger, Ghost, Webflow and most site builders have one). The small credit line under the calculator links to the full tool; please keep it.</p>
</div>
${cards}
<div class="prose prose--page">
<h2>Optional: auto-fit the height</h2>
<p>Each widget reports its height to your page. Add this script once, anywhere on the page, and the iframes grow or shrink to fit their content:</p>
<textarea id="code-autosize" readonly rows="4" style="width:100%;max-width:600px;font-family:var(--mono);font-size:12px" onclick="this.select()">${esc(autosizeSnippet(BASE))}</textarea>
<p><button type="button" class="primary" data-copy="code-autosize">Copy script</button></p>
<h2>Questions</h2>
<p><strong>Can I change the default values?</strong> Not yet; readers can edit every field.</p>
<p><strong>Will it slow down my page?</strong> No. Each widget is a few kilobytes and the code uses <code>loading="lazy"</code>, so it loads only when a reader scrolls to it.</p>
<p><strong>Need another calculator?</strong> <a href="/contact/">Tell us</a> which one.</p>
</div>
<script>
(function(){
document.querySelectorAll('[data-copy]').forEach(function(b){b.addEventListener('click',function(){
var t=document.getElementById(b.getAttribute('data-copy')),label=b.textContent;
function done(){b.textContent='Copied';setTimeout(function(){b.textContent=label},1500)}
if(navigator.clipboard&&navigator.clipboard.writeText){navigator.clipboard.writeText(t.value).then(done,function(){t.select();document.execCommand('copy');done()})}
else{t.select();document.execCommand('copy');done()}
})});
window.addEventListener('message',function(e){if(e.origin!==location.origin||!e.data||!e.data.toolhqEmbedHeight)return;
document.querySelectorAll('.embed-widget iframe').forEach(function(f){if(f.contentWindow===e.source)f.style.height=e.data.toolhqEmbedHeight+'px'})});
})();
</script>`;

  return {
    slug: "embed",
    name: "Calculator widgets",
    title: "Free Calculator Widgets for Your Website",
    desc: "Free EMI, SIP, income tax, FD, PPF and home loan calculator widgets for your blog. Copy one line of code; no sign-up, no ads inside the widget.",
    body,
  };
}

/** Landing page content using the production base URL (convenience export). */
export const embedLandingBody = buildEmbedLanding({ BASE: "https://thetoolhq.com" });
