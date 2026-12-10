/** Batch 52 — Middle East / GCC regional SEO tools. */

const done =
  "window.__toolCompleteFired=true;document.dispatchEvent(new CustomEvent('tool:complete'));";

export function batch52Tools(ad) {
  return [
    {
      path: "/uae-vat-calculator.html",
      file: "uae-vat-calculator.html",
      category: "calculators",
      title: "UAE VAT Calculator 5% — Add or Remove VAT (AED)",
      desc: "Add or extract 5% UAE VAT from a price in AED. Free Federal Tax Authority-style VAT calculator for invoices and quotes.",
      card: "UAE VAT calculator",
      cardDesc: "5% FTA VAT add/remove.",
      body: `<h1>UAE VAT calculator (5%)</h1>
<p class="prose" style="font-size:0.9rem">Standard UAE VAT is <strong>5%</strong> (Federal Decree-Law No. 8 of 2017). Add VAT to a net amount or extract it from a VAT-inclusive total. Not FTA advice—some supplies are zero-rated or exempt.</p>
${ad}
<div class="tool-panel" data-share-calc data-copy-summary>
<label for="mode">Amount type</label>
<select id="mode"><option value="ex" selected>Amount excludes VAT</option><option value="in">Amount includes VAT</option></select>
<label for="amt">Amount (AED)</label><input id="amt" type="number" min="0" step="0.01" value="1000" />
<button type="button" class="primary" id="go">Calculate UAE VAT</button>
<div class="stats" style="margin-top:12px">
<div class="stat"><strong id="base">—</strong>Net (excl. VAT)</div>
<div class="stat"><strong id="vat">—</strong>VAT 5%</div>
<div class="stat"><strong id="total">—</strong>Gross (incl. VAT)</div>
</div>
<p id="out" class="prose" style="margin-top:12px;font-size:0.9rem"></p>
</div>
<script>
function fmt(n){ return 'AED '+n.toLocaleString('en-AE',{minimumFractionDigits:2,maximumFractionDigits:2}); }
document.getElementById('go').onclick=function(){
  const raw=+document.getElementById('amt').value;
  const inc=document.getElementById('mode').value==='in';
  const out=document.getElementById('out');
  const r=0.05;
  if(!(raw>=0)){ out.textContent='Enter a non-negative amount.'; return; }
  let base, vat, total;
  if(inc){ total=raw; base=total/(1+r); vat=total-base; }
  else { base=raw; vat=base*r; total=base+vat; }
  document.getElementById('base').textContent=fmt(base);
  document.getElementById('vat').textContent=fmt(vat);
  document.getElementById('total').textContent=fmt(total);
  out.textContent='Mandatory registration threshold is commonly AED 375,000 taxable supplies in 12 months (confirm FTA). Tax invoices must show TRN and VAT.';
  ${done}
};
document.getElementById('go').click();
</script>`,
    },
    {
      path: "/saudi-vat-calculator.html",
      file: "saudi-vat-calculator.html",
      category: "calculators",
      title: "Saudi VAT Calculator 15% — ZATCA VAT (SAR)",
      desc: "Add or extract 15% Saudi Arabia VAT from a price in SAR. Free ZATCA-style VAT calculator for invoices and quotes.",
      card: "Saudi VAT calculator",
      cardDesc: "15% ZATCA VAT add/remove.",
      body: `<h1>Saudi VAT calculator (15%)</h1>
<p class="prose" style="font-size:0.9rem">Saudi Arabia’s standard VAT rate is <strong>15%</strong> (ZATCA). Add VAT to a net amount or extract it from a VAT-inclusive total. Not official ZATCA advice.</p>
${ad}
<div class="tool-panel" data-share-calc data-copy-summary>
<label for="mode">Amount type</label>
<select id="mode"><option value="ex" selected>Amount excludes VAT</option><option value="in">Amount includes VAT</option></select>
<label for="amt">Amount (SAR)</label><input id="amt" type="number" min="0" step="0.01" value="1000" />
<button type="button" class="primary" id="go">Calculate Saudi VAT</button>
<div class="stats" style="margin-top:12px">
<div class="stat"><strong id="base">—</strong>Net (excl. VAT)</div>
<div class="stat"><strong id="vat">—</strong>VAT 15%</div>
<div class="stat"><strong id="total">—</strong>Gross (incl. VAT)</div>
</div>
<p id="out" class="prose" style="margin-top:12px;font-size:0.9rem"></p>
</div>
<script>
function fmt(n){ return 'SAR '+n.toLocaleString('en-SA',{minimumFractionDigits:2,maximumFractionDigits:2}); }
document.getElementById('go').onclick=function(){
  const raw=+document.getElementById('amt').value;
  const inc=document.getElementById('mode').value==='in';
  const out=document.getElementById('out');
  const r=0.15;
  if(!(raw>=0)){ out.textContent='Enter a non-negative amount.'; return; }
  let base, vat, total;
  if(inc){ total=raw; base=total/(1+r); vat=total-base; }
  else { base=raw; vat=base*r; total=base+vat; }
  document.getElementById('base').textContent=fmt(base);
  document.getElementById('vat').textContent=fmt(vat);
  document.getElementById('total').textContent=fmt(total);
  out.textContent='Rate rose from 5% to 15% on 1 July 2020. Confirm e-invoicing (Fatoora) and registration rules with ZATCA.';
  ${done}
};
document.getElementById('go').click();
</script>`,
    },
    {
      path: "/gcc-vat-calculator.html",
      file: "gcc-vat-calculator.html",
      category: "calculators",
      title: "GCC VAT Calculator — UAE, Saudi, Bahrain, Oman",
      desc: "Add or remove GCC VAT: UAE 5%, Saudi 15%, Bahrain 10%, Oman 5%. Free Gulf VAT calculator for multi-country invoices.",
      card: "GCC VAT calculator",
      cardDesc: "UAE / KSA / BH / OM rates.",
      body: `<h1>GCC VAT calculator</h1>
<p class="prose" style="font-size:0.9rem">Standard-rate presets for Gulf markets with VAT in force. Qatar and Kuwait had no standard VAT rate in force as of late 2026—confirm locally before invoicing.</p>
${ad}
<div class="tool-panel" data-share-calc data-copy-summary>
<label for="country">Country / rate</label>
<select id="country">
<option value="5" selected>UAE — 5%</option>
<option value="15">Saudi Arabia — 15%</option>
<option value="10">Bahrain — 10%</option>
<option value="5o">Oman — 5%</option>
<option value="custom">Custom %</option>
</select>
<label for="rate">VAT rate (%)</label><input id="rate" type="number" step="0.1" value="5" />
<label for="mode">Amount type</label>
<select id="mode"><option value="ex" selected>Amount excludes VAT</option><option value="in">Amount includes VAT</option></select>
<label for="amt">Amount</label><input id="amt" type="number" min="0" step="0.01" value="1000" />
<button type="button" class="primary" id="go">Calculate VAT</button>
<div class="stats" style="margin-top:12px">
<div class="stat"><strong id="base">—</strong>Net / taxable</div>
<div class="stat"><strong id="vat">—</strong>VAT</div>
<div class="stat"><strong id="total">—</strong>Gross total</div>
</div>
<p id="out" class="prose" style="margin-top:12px;font-size:0.9rem"></p>
</div>
<script>
const map={'5':5,'15':15,'10':10,'5o':5};
document.getElementById('country').onchange=function(){
  if(this.value!=='custom') document.getElementById('rate').value=map[this.value];
};
function fmt(n){ return n.toLocaleString(undefined,{minimumFractionDigits:2,maximumFractionDigits:2}); }
document.getElementById('go').onclick=function(){
  const r=(+document.getElementById('rate').value)/100;
  const raw=+document.getElementById('amt').value;
  const inc=document.getElementById('mode').value==='in';
  const out=document.getElementById('out');
  if(!(raw>=0)||!(r>=0)){ out.textContent='Enter amount and rate.'; return; }
  let base, vat, total;
  if(inc){ total=raw; base=total/(1+r); vat=total-base; }
  else { base=raw; vat=base*r; total=base+vat; }
  document.getElementById('base').textContent=fmt(base);
  document.getElementById('vat').textContent=fmt(vat);
  document.getElementById('total').textContent=fmt(total);
  out.textContent='Currency follows your invoice (AED, SAR, BHD, OMR). Zero-rated and exempt supplies are not modelled.';
  ${done}
};
document.getElementById('go').click();
</script>`,
    },
    {
      path: "/uae-gratuity-calculator.html",
      file: "uae-gratuity-calculator.html",
      category: "calculators",
      title: "UAE Gratuity Calculator — End of Service (EOS)",
      desc: "Estimate UAE end-of-service gratuity: 21 days’ basic wage per year for 5 years, then 30 days, capped at 2 years’ pay. Free EOS calculator.",
      card: "UAE gratuity calculator",
      cardDesc: "EOS under Decree-Law 33/2021.",
      body: `<h1>UAE gratuity calculator (end of service)</h1>
<p class="prose" style="font-size:0.9rem">Illustration under <strong>Federal Decree-Law No. 33 of 2021</strong> (private sector): after one year, <strong>21 days</strong> of last basic wage per year for the first five years, then <strong>30 days</strong> per later year, capped at <strong>two years’ basic wage</strong>. Daily wage = monthly basic ÷ 30. Confirm with MOHRE / your contract.</p>
${ad}
<div class="tool-panel" data-share-calc data-copy-summary>
<label for="basic">Monthly basic wage (AED)</label><input id="basic" type="number" min="0" step="0.01" value="8000" />
<label for="years">Years of continuous service</label><input id="years" type="number" min="0" step="0.01" value="6.5" />
<button type="button" class="primary" id="go">Estimate gratuity</button>
<div class="stats" style="margin-top:12px">
<div class="stat"><strong id="daily">—</strong>Daily basic</div>
<div class="stat"><strong id="days">—</strong>Gratuity days</div>
<div class="stat"><strong id="amt">—</strong>EOS amount</div>
<div class="stat"><strong id="cap">—</strong>Cap (2 yrs)</div>
</div>
<p id="out" class="prose" style="margin-top:12px;font-size:0.9rem"></p>
</div>
<script>
function fmt(n){ return 'AED '+n.toLocaleString('en-AE',{maximumFractionDigits:2}); }
document.getElementById('go').onclick=function(){
  const basic=+document.getElementById('basic').value;
  const y=+document.getElementById('years').value;
  const out=document.getElementById('out');
  if(!(basic>0)||!(y>=0)){ out.textContent='Enter positive basic wage and service years.'; return; }
  if(y<1){
    document.getElementById('daily').textContent=fmt(basic/30);
    document.getElementById('days').textContent='0';
    document.getElementById('amt').textContent=fmt(0);
    document.getElementById('cap').textContent=fmt(basic*24);
    out.textContent='Gratuity typically accrues after one year of continuous service.';
    ${done}
    return;
  }
  const daily=basic/30;
  const first=Math.min(y,5)*21;
  const rest=Math.max(0,y-5)*30;
  const days=first+rest;
  const raw=days*daily;
  const cap=basic*24; // 2 years × 12 months
  const amt=Math.min(raw,cap);
  document.getElementById('daily').textContent=fmt(daily);
  document.getElementById('days').textContent=days.toFixed(1)+' days';
  document.getElementById('amt').textContent=fmt(amt);
  document.getElementById('cap').textContent=fmt(cap);
  out.textContent=raw>cap?'Result capped at two years’ basic wage. Unpaid absences and free-zone rules may differ—confirm your settlement.':'Unlimited-contract resignation under the 2021 law generally does not reduce this award; confirm your case with MOHRE.';
  ${done}
};
document.getElementById('go').click();
</script>`,
    },
    {
      path: "/saudi-end-of-service-calculator.html",
      file: "saudi-end-of-service-calculator.html",
      category: "calculators",
      title: "Saudi End of Service Calculator — EOS Award (SAR)",
      desc: "Estimate Saudi end-of-service award: half month per year for 5 years, then full month, with resignation thirds. Free KSA EOS calculator.",
      card: "Saudi EOS calculator",
      cardDesc: "Labor Law Arts. 84–85.",
      body: `<h1>Saudi end-of-service calculator</h1>
<p class="prose" style="font-size:0.9rem">Illustration of Articles <strong>84–85</strong> Saudi Labor Law: <strong>half a month’s wage</strong> per year for the first five years, then a <strong>full month</strong> per later year. On <strong>resignation</strong>, the award is cut to 1/3 (2–5 yrs), 2/3 (5–10 yrs), or full (10+ yrs). Use last wage as defined in law—not tax advice.</p>
${ad}
<div class="tool-panel" data-share-calc data-copy-summary>
<label for="wage">Last monthly wage (SAR)</label><input id="wage" type="number" min="0" step="0.01" value="10000" />
<label for="years">Years of service</label><input id="years" type="number" min="0" step="0.01" value="7" />
<label for="exit">How employment ended</label>
<select id="exit">
<option value="term" selected>Employer termination / expiry (full award)</option>
<option value="res">Employee resignation</option>
</select>
<button type="button" class="primary" id="go">Estimate EOS</button>
<div class="stats" style="margin-top:12px">
<div class="stat"><strong id="full">—</strong>Full award</div>
<div class="stat"><strong id="factor">—</strong>Resignation factor</div>
<div class="stat"><strong id="amt">—</strong>Payable estimate</div>
</div>
<p id="out" class="prose" style="margin-top:12px;font-size:0.9rem"></p>
</div>
<script>
function fmt(n){ return 'SAR '+n.toLocaleString('en-SA',{maximumFractionDigits:2}); }
document.getElementById('go').onclick=function(){
  const w=+document.getElementById('wage').value;
  const y=+document.getElementById('years').value;
  const exit=document.getElementById('exit').value;
  const out=document.getElementById('out');
  if(!(w>0)||!(y>=0)){ out.textContent='Enter wage and service years.'; return; }
  const first=Math.min(y,5)*(w/2);
  const rest=Math.max(0,y-5)*w;
  const full=first+rest;
  let factor=1, label='100% (full)';
  if(exit==='res'){
    if(y<2){ factor=0; label='0% (<2 years resignation)'; }
    else if(y<5){ factor=1/3; label='1/3 (2–5 years)'; }
    else if(y<10){ factor=2/3; label='2/3 (5–10 years)'; }
    else { factor=1; label='100% (10+ years)'; }
  }
  const amt=full*factor;
  document.getElementById('full').textContent=fmt(full);
  document.getElementById('factor').textContent=label;
  document.getElementById('amt').textContent=fmt(amt);
  out.textContent='Wage should follow the Labor Law definition (often includes regular allowances). GOSI / HRSD rules and contract terms can change the settlement.';
  ${done}
};
document.getElementById('go').click();
</script>`,
    },
    {
      path: "/qatar-gratuity-calculator.html",
      file: "qatar-gratuity-calculator.html",
      category: "calculators",
      title: "Qatar Gratuity Calculator — End of Service (QAR)",
      desc: "Estimate Qatar end-of-service gratuity: at least 3 weeks’ basic wage per year of service (Art. 54). Free Qatar EOS calculator.",
      card: "Qatar gratuity calculator",
      cardDesc: "3 weeks basic per year.",
      body: `<h1>Qatar gratuity calculator</h1>
<p class="prose" style="font-size:0.9rem">Floor under <strong>Article 54</strong> of Qatar’s Labour Law: at least <strong>three weeks</strong> (21 days) of the last <strong>basic wage</strong> for each year of service after completing one year, pro-rated for partial years. Contracts may pay more.</p>
${ad}
<div class="tool-panel" data-share-calc data-copy-summary>
<label for="basic">Monthly basic wage (QAR)</label><input id="basic" type="number" min="0" step="0.01" value="9000" />
<label for="years">Years of service</label><input id="years" type="number" min="0" step="0.01" value="4" />
<label for="weeks">Weeks per year (min 3)</label><input id="weeks" type="number" min="3" step="0.1" value="3" />
<button type="button" class="primary" id="go">Estimate gratuity</button>
<div class="stats" style="margin-top:12px">
<div class="stat"><strong id="daily">—</strong>Daily basic</div>
<div class="stat"><strong id="days">—</strong>Gratuity days</div>
<div class="stat"><strong id="amt">—</strong>EOS amount</div>
</div>
<p id="out" class="prose" style="margin-top:12px;font-size:0.9rem"></p>
</div>
<script>
function fmt(n){ return 'QAR '+n.toLocaleString('en-QA',{maximumFractionDigits:2}); }
document.getElementById('go').onclick=function(){
  const basic=+document.getElementById('basic').value;
  const y=+document.getElementById('years').value;
  const weeks=Math.max(3,+document.getElementById('weeks').value||3);
  const out=document.getElementById('out');
  if(!(basic>0)||!(y>=0)){ out.textContent='Enter positive basic wage and service years.'; return; }
  if(y<1){
    document.getElementById('daily').textContent=fmt(basic/30);
    document.getElementById('days').textContent='0';
    document.getElementById('amt').textContent=fmt(0);
    out.textContent='Statutory gratuity generally applies after one year of continuous service.';
    ${done}
    return;
  }
  const daily=basic/30;
  const days=y*weeks*7;
  const amt=days*daily;
  document.getElementById('daily').textContent=fmt(daily);
  document.getElementById('days').textContent=days.toFixed(1)+' days';
  document.getElementById('amt').textContent=fmt(amt);
  out.textContent='Three weeks is the legal floor; raise “weeks per year” if your contract grants more. Confirm with the Ministry of Labour.';
  ${done}
};
document.getElementById('go').click();
</script>`,
    },
  ];
}
