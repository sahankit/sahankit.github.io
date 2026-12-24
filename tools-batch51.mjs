/** Batch 51 — US / EU / Africa regional SEO tools. */

const done =
  "window.__toolCompleteFired=true;document.dispatchEvent(new CustomEvent('tool:complete'));";

export function batch51Tools(ad) {
  return [
    {
      path: "/fica-tax-calculator.html",
      file: "fica-tax-calculator.html",
      category: "calculators",
      title: "FICA Tax Calculator 2026 — Social Security & Medicare",
      desc: "Estimate US FICA payroll taxes: Social Security (6.2%) up to the wage base and Medicare (1.45% + 0.9% surcharge). Free paycheck FICA calculator.",
      card: "FICA tax calculator",
      cardDesc: "SS + Medicare estimate.",
      body: `<h1>FICA tax calculator (US)</h1>
<p class="prose" style="font-size:0.9rem">Employee share illustration for <strong>Social Security 6.2%</strong> (up to wage base) and <strong>Medicare 1.45%</strong>, plus Additional Medicare Tax 0.9% above the threshold. Employer match is separate. Not tax advice—confirm IRS wage base for your year.</p>
${ad}
<div class="tool-panel" data-share-calc data-copy-summary>
<label for="wages">Annual wages subject to FICA ($)</label><input id="wages" type="number" min="0" value="85000" />
<label for="base">Social Security wage base ($): $184,500 for 2026, $192,300 for 2027</label><input id="base" type="number" min="0" value="184500" />
<label for="status">Filing status (Additional Medicare threshold)</label>
<select id="status">
<option value="200000" selected>Single / HoH — $200,000</option>
<option value="250000">Married filing jointly — $250,000</option>
<option value="125000">Married filing separately — $125,000</option>
</select>
<button type="button" class="primary" id="go">Calculate FICA</button>
<div class="stats" style="margin-top:12px">
<div class="stat"><strong id="ss">—</strong>Social Security</div>
<div class="stat"><strong id="med">—</strong>Medicare</div>
<div class="stat"><strong id="add">—</strong>Add’l Medicare</div>
<div class="stat"><strong id="total">—</strong>Employee FICA</div>
</div>
<p id="out" class="prose" style="margin-top:12px;font-size:0.9rem"></p>
</div>
<script>
function fmt(n){ return '$'+n.toLocaleString('en-US',{maximumFractionDigits:2}); }
document.getElementById('go').onclick=function(){
  const w=+document.getElementById('wages').value;
  const base=+document.getElementById('base').value;
  const thr=+document.getElementById('status').value;
  const out=document.getElementById('out');
  if(!(w>=0)||!(base>0)){ out.textContent='Enter wages and a positive wage base.'; return; }
  const ss=Math.min(w,base)*0.062;
  const med=w*0.0145;
  const add=Math.max(0,w-thr)*0.009;
  const tot=ss+med+add;
  document.getElementById('ss').textContent=fmt(ss);
  document.getElementById('med').textContent=fmt(med);
  document.getElementById('add').textContent=fmt(add);
  document.getElementById('total').textContent=fmt(tot);
  out.textContent='Employee share only. Employer typically matches SS + base Medicare (not the 0.9% Additional Medicare Tax). Edit the wage base when the IRS publishes a new amount.';
  ${done}
};
document.getElementById('go').click();
</script>`,
    },
    {
      path: "/self-employment-tax-calculator.html",
      file: "self-employment-tax-calculator.html",
      category: "calculators",
      title: "Self-Employment Tax Calculator US — SE Tax Estimate",
      desc: "Estimate US self-employment tax on net earnings (Social Security + Medicare). Free SE tax calculator for freelancers and sole props.",
      card: "Self-employment tax",
      cardDesc: "SE tax on net earnings.",
      body: `<h1>Self-employment tax calculator (US)</h1>
<p class="prose" style="font-size:0.9rem">SE tax ≈ <strong>15.3%</strong> on 92.35% of net earnings (12.4% Social Security + 2.9% Medicare), with SS capped at the wage base. Illustration for Schedule SE planning—confirm IRS rules.</p>
${ad}
<div class="tool-panel" data-share-calc data-copy-summary>
<label for="net">Net earnings from self-employment ($)</label><input id="net" type="number" min="0" value="60000" />
<label for="base">Social Security wage base ($): $184,500 for 2026, $192,300 for 2027</label><input id="base" type="number" min="0" value="184500" />
<button type="button" class="primary" id="go">Estimate SE tax</button>
<div class="stats" style="margin-top:12px">
<div class="stat"><strong id="baseAmt">—</strong>SE tax base (92.35%)</div>
<div class="stat"><strong id="ss">—</strong>Social Security</div>
<div class="stat"><strong id="med">—</strong>Medicare</div>
<div class="stat"><strong id="total">—</strong>Total SE tax</div>
</div>
<p id="out" class="prose" style="margin-top:12px;font-size:0.9rem"></p>
</div>
<script>
function fmt(n){ return '$'+n.toLocaleString('en-US',{maximumFractionDigits:2}); }
document.getElementById('go').onclick=function(){
  const net=+document.getElementById('net').value;
  const wageBase=+document.getElementById('base').value;
  const out=document.getElementById('out');
  if(!(net>=0)||!(wageBase>0)){ out.textContent='Enter net earnings and wage base.'; return; }
  const seBase=net*0.9235;
  const ss=Math.min(seBase,wageBase)*0.124;
  const med=seBase*0.029;
  document.getElementById('baseAmt').textContent=fmt(seBase);
  document.getElementById('ss').textContent=fmt(ss);
  document.getElementById('med').textContent=fmt(med);
  document.getElementById('total').textContent=fmt(ss+med);
  out.textContent='You may deduct half of SE tax when computing income tax. Additional Medicare Tax may apply at higher incomes—use a tax pro for filing.';
  ${done}
};
document.getElementById('go').click();
</script>`,
    },
    {
      path: "/nigeria-paye-calculator.html",
      file: "nigeria-paye-calculator.html",
      category: "calculators",
      title: "Nigeria PAYE Calculator 2026 — New Tax Bands",
      desc: "Estimate Nigeria PAYE from annual taxable income using 2026 Tax Act bands (0%–25%). Free Nigerian salary tax calculator—illustration only.",
      card: "Nigeria PAYE",
      cardDesc: "2026 PAYE bands (₦).",
      body: `<h1>Nigeria PAYE calculator (2026)</h1>
<p class="prose" style="font-size:0.9rem">Uses progressive annual bands under the Nigeria Tax Act 2025 (from 1 Jan 2026): 0% / 15% / 18% / 21% / 23% / 25%. Enter <strong>taxable</strong> income after allowed deductions. Not FIRS advice.</p>
${ad}
<div class="tool-panel" data-share-calc data-copy-summary>
<label for="mode">Input</label>
<select id="mode"><option value="annual" selected>Annual taxable (₦)</option><option value="monthly">Monthly taxable (₦)</option></select>
<label for="inc">Amount (₦)</label><input id="inc" type="number" min="0" value="3600000" />
<button type="button" class="primary" id="go">Calculate PAYE</button>
<div class="stats" style="margin-top:12px">
<div class="stat"><strong id="tax">—</strong>Annual PAYE</div>
<div class="stat"><strong id="mTax">—</strong>Monthly PAYE</div>
<div class="stat"><strong id="net">—</strong>Net (annual)</div>
<div class="stat"><strong id="eff">—</strong>Effective rate</div>
</div>
<p id="out" class="prose" style="margin-top:12px;font-size:0.9rem"></p>
</div>
<script>
function fmt(n){ return '₦'+Math.round(n).toLocaleString('en-NG'); }
function paye(annual){
  const bands=[[800000,0],[2200000,0.15],[9000000,0.18],[13000000,0.21],[25000000,0.23],[Infinity,0.25]];
  let left=annual, tax=0;
  for(const [w,r] of bands){ const slice=Math.min(Math.max(left,0),w); tax+=slice*r; left-=slice; if(left<=0) break; }
  return tax;
}
document.getElementById('go').onclick=function(){
  let inc=+document.getElementById('inc').value;
  if(document.getElementById('mode').value==='monthly') inc*=12;
  const out=document.getElementById('out');
  if(!(inc>=0)){ out.textContent='Enter a non-negative amount.'; return; }
  const tax=paye(inc);
  document.getElementById('tax').textContent=fmt(tax);
  document.getElementById('mTax').textContent=fmt(tax/12);
  document.getElementById('net').textContent=fmt(inc-tax);
  document.getElementById('eff').textContent=(inc? (tax/inc*100):0).toFixed(2)+'%';
  out.textContent='Bands are annual. Pension, rent relief and other deductions must be applied before this step. Minimum-wage exemptions may apply—confirm with your state tax authority.';
  ${done}
};
document.getElementById('go').click();
</script>`,
    },
    {
      path: "/kenya-paye-calculator.html",
      file: "kenya-paye-calculator.html",
      category: "calculators",
      title: "Kenya PAYE Calculator — NSSF, SHIF & Housing Levy",
      desc: "Estimate Kenya net pay after NSSF, SHIF, Affordable Housing Levy and PAYE. Free Kenyan salary calculator—illustration for 2026 rates.",
      card: "Kenya PAYE",
      cardDesc: "PAYE + NSSF + SHIF + AHL.",
      body: `<h1>Kenya PAYE calculator</h1>
<p class="prose" style="font-size:0.9rem">Deducts employee <strong>NSSF (6% capped)</strong>, <strong>SHIF 2.75%</strong>, <strong>Housing Levy 1.5%</strong>, then PAYE bands with KES 2,400 personal relief. Illustration—confirm KRA/NSSF notices.</p>
${ad}
<div class="tool-panel" data-share-calc data-copy-summary>
<label for="gross">Gross monthly pay (KES)</label><input id="gross" type="number" min="0" value="50000" />
<button type="button" class="primary" id="go">Calculate net pay</button>
<div class="stats" style="margin-top:12px">
<div class="stat"><strong id="nssf">—</strong>NSSF</div>
<div class="stat"><strong id="shif">—</strong>SHIF</div>
<div class="stat"><strong id="ahl">—</strong>Housing levy</div>
<div class="stat"><strong id="paye">—</strong>PAYE</div>
<div class="stat"><strong id="net">—</strong>Net pay</div>
</div>
<p id="out" class="prose" style="margin-top:12px;font-size:0.9rem"></p>
</div>
<script>
function fmt(n){ return 'KES '+Math.round(n).toLocaleString('en-KE'); }
function payeTax(taxable){
  const bands=[[24000,0.10],[8333,0.25],[467667,0.30],[300000,0.325],[Infinity,0.35]];
  let left=taxable, tax=0;
  for(const [w,r] of bands){ const slice=Math.min(Math.max(left,0),w); tax+=slice*r; left-=slice; if(left<=0) break; }
  return Math.max(0, tax-2400);
}
document.getElementById('go').onclick=function(){
  const g=+document.getElementById('gross').value;
  const out=document.getElementById('out');
  if(!(g>=0)){ out.textContent='Enter gross pay.'; return; }
  const nssf=Math.min(g,108000)*0.06;
  const shif=Math.max(300, g*0.0275);
  const ahl=g*0.015;
  const taxable=Math.max(0, g-nssf-shif-ahl);
  const paye=payeTax(taxable);
  const net=g-nssf-shif-ahl-paye;
  document.getElementById('nssf').textContent=fmt(nssf);
  document.getElementById('shif').textContent=fmt(shif);
  document.getElementById('ahl').textContent=fmt(ahl);
  document.getElementById('paye').textContent=fmt(paye);
  document.getElementById('net').textContent=fmt(net);
  out.textContent='Employer also remits matching NSSF and Housing Levy on top of gross. Pension relief caps and mortgage interest are not modelled.';
  ${done}
};
document.getElementById('go').click();
</script>`,
    },
    {
      path: "/south-africa-paye-calculator.html",
      file: "south-africa-paye-calculator.html",
      category: "calculators",
      title: "South Africa PAYE Calculator 2026/27 — SARS Tax",
      desc: "Estimate South African income tax / PAYE from taxable income using SARS 2026/27 brackets and age rebates. Free SA tax calculator.",
      card: "South Africa PAYE",
      cardDesc: "SARS brackets + rebates.",
      body: `<h1>South Africa PAYE / income tax calculator</h1>
<p class="prose" style="font-size:0.9rem">Uses SARS individual rates for the <strong>2027 tax year (1 Mar 2026 – 28 Feb 2027)</strong> with primary/secondary/tertiary rebates. UIF and medical tax credits not included—illustration only.</p>
${ad}
<div class="tool-panel" data-share-calc data-copy-summary>
<label for="mode">Input</label>
<select id="mode"><option value="annual" selected>Annual taxable (R)</option><option value="monthly">Monthly taxable (R)</option></select>
<label for="inc">Taxable income (R)</label><input id="inc" type="number" min="0" value="450000" />
<label for="age">Age band (rebate)</label>
<select id="age">
<option value="17820" selected>Under 65 — primary R17,820</option>
<option value="27585">65–74 — primary + secondary</option>
<option value="30834">75+ — all three rebates</option>
</select>
<button type="button" class="primary" id="go">Calculate tax</button>
<div class="stats" style="margin-top:12px">
<div class="stat"><strong id="grossTax">—</strong>Tax before rebate</div>
<div class="stat"><strong id="rebate">—</strong>Rebate</div>
<div class="stat"><strong id="tax">—</strong>Annual tax</div>
<div class="stat"><strong id="mTax">—</strong>Monthly PAYE ≈</div>
</div>
<p id="out" class="prose" style="margin-top:12px;font-size:0.9rem"></p>
</div>
<script>
function fmt(n){ return 'R'+Math.round(n).toLocaleString('en-ZA'); }
function sarsTax(ti){
  if(ti<=245100) return ti*0.18;
  if(ti<=383100) return 44118+(ti-245100)*0.26;
  if(ti<=530200) return 79998+(ti-383100)*0.31;
  if(ti<=695800) return 125599+(ti-530200)*0.36;
  if(ti<=887000) return 185215+(ti-695800)*0.39;
  if(ti<=1878600) return 259783+(ti-887000)*0.41;
  return 666339+(ti-1878600)*0.45;
}
document.getElementById('go').onclick=function(){
  let inc=+document.getElementById('inc').value;
  if(document.getElementById('mode').value==='monthly') inc*=12;
  const rebate=+document.getElementById('age').value;
  const out=document.getElementById('out');
  if(!(inc>=0)){ out.textContent='Enter taxable income.'; return; }
  const gross=sarsTax(inc);
  const tax=Math.max(0, gross-rebate);
  document.getElementById('grossTax').textContent=fmt(gross);
  document.getElementById('rebate').textContent=fmt(rebate);
  document.getElementById('tax').textContent=fmt(tax);
  document.getElementById('mTax').textContent=fmt(tax/12);
  out.textContent='Does not model UIF (1%), medical scheme credits, or retirement fund deductions. Confirm on SARS eFiling.';
  ${done}
};
document.getElementById('go').click();
</script>`,
    },
    {
      path: "/africa-vat-calculator.html",
      file: "africa-vat-calculator.html",
      category: "calculators",
      title: "Africa VAT Calculator — Nigeria, Kenya, South Africa, Ghana, Egypt",
      desc: "Add or remove VAT for Nigeria (7.5%), Kenya (16%), South Africa (15%), Ghana (15%), Egypt (14%). Free Africa VAT calculator.",
      card: "Africa VAT",
      cardDesc: "NG / KE / ZA / GH / EG rates.",
      body: `<h1>Africa VAT calculator</h1>
<p class="prose" style="font-size:0.9rem">Standard-rate presets for common markets. Some supplies are zero-rated or exempt—confirm with your revenue authority.</p>
${ad}
<div class="tool-panel" data-share-calc data-copy-summary>
<label for="country">Country / rate</label>
<select id="country">
<option value="7.5">Nigeria — 7.5%</option>
<option value="16" selected>Kenya — 16%</option>
<option value="15">South Africa — 15%</option>
<option value="15g">Ghana — 15%</option>
<option value="20g">Ghana — 20%</option>
<option value="14">Egypt — 14%</option>
<option value="custom">Custom %</option>
</select>
<label for="rate">VAT rate (%)</label><input id="rate" type="number" step="0.1" value="16" />
<label for="mode">Amount type</label>
<select id="mode"><option value="ex" selected>Amount excludes VAT</option><option value="in">Amount includes VAT</option></select>
<label for="amt">Amount</label><input id="amt" type="number" min="0" value="10000" />
<button type="button" class="primary" id="go">Calculate VAT</button>
<div class="stats" style="margin-top:12px">
<div class="stat"><strong id="base">—</strong>Net / taxable</div>
<div class="stat"><strong id="vat">—</strong>VAT</div>
<div class="stat"><strong id="total">—</strong>Gross total</div>
</div>
<p id="out" class="prose" style="margin-top:12px;font-size:0.9rem"></p>
</div>
<script>
const map={'7.5':7.5,'16':16,'15':15,'15g':15,'20g':20,'14':14};
document.getElementById('country').onchange=function(){
  if(this.value!=='custom') document.getElementById('rate').value=map[this.value];
};
function fmt(n){ return n.toLocaleString(undefined,{maximumFractionDigits:2}); }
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
  out.textContent='Currency follows your invoice (₦, KES, R, GHS, EGP, etc.). Rates are standard-rate presets only.';
  ${done}
};
document.getElementById('go').click();
</script>`,
    },
    {
      path: "/mpesa-fee-calculator.html",
      file: "mpesa-fee-calculator.html",
      category: "calculators",
      title: "M-Pesa Fee Calculator Kenya — Send Money Charges",
      desc: "Estimate Safaricom M-Pesa customer-to-customer send fees by amount tier (KES). Free M-Pesa charges calculator—confirm live tariff.",
      card: "M-Pesa fee calculator",
      cardDesc: "Send-money tariff estimate.",
      body: `<h1>M-Pesa fee calculator (Kenya)</h1>
<p class="prose" style="font-size:0.9rem">Approximate <strong>customer-to-customer send</strong> charges by common tariff bands. Safaricom updates tariffs—treat as planning only and check the app for the live fee.</p>
${ad}
<div class="tool-panel" data-share-calc data-copy-summary>
<label for="amt">Amount to send (KES)</label><input id="amt" type="number" min="1" value="5000" />
<button type="button" class="primary" id="go">Estimate fee</button>
<div class="stats" style="margin-top:12px">
<div class="stat"><strong id="fee">—</strong>Est. send fee</div>
<div class="stat"><strong id="recv">—</strong>Recipient gets</div>
<div class="stat"><strong id="total">—</strong>You need in wallet</div>
</div>
<p id="out" class="prose" style="margin-top:12px;font-size:0.9rem"></p>
</div>
<script>
function fmt(n){ return 'KES '+Math.round(n).toLocaleString('en-KE'); }
// Illustrative C2C send bands commonly published (verify live)
function feeFor(a){
  const tiers=[
    [49,0],[100,0],[500,7],[1000,13],[1500,23],[2500,33],[3500,53],[5000,57],
    [7500,78],[10000,90],[15000,100],[20000,105],[35000,108],[50000,108],[250000,108]
  ];
  for(const [max,fee] of tiers){ if(a<=max) return fee; }
  return 108;
}
document.getElementById('go').onclick=function(){
  const a=+document.getElementById('amt').value;
  const out=document.getElementById('out');
  if(!(a>0)){ out.textContent='Enter an amount greater than zero.'; return; }
  const fee=feeFor(a);
  document.getElementById('fee').textContent=fmt(fee);
  document.getElementById('recv').textContent=fmt(a);
  document.getElementById('total').textContent=fmt(a+fee);
  out.textContent='Agent deposits, till payments, and business tariffs differ. Always confirm the fee shown in M-Pesa before sending.';
  ${done}
};
document.getElementById('go').click();
</script>`,
    },
  ];
}
