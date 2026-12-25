/** Batch 54 — Philippines (BIR, SSS, PhilHealth, Pag-IBIG, 13th month). */

const done =
  "window.__toolCompleteFired=true;document.dispatchEvent(new CustomEvent('tool:complete'));";

export function batch54Tools(ad) {
  return [
    {
      path: "/philippines-salary-calculator.html",
      file: "philippines-salary-calculator.html",
      category: "calculators",
      title: "Philippines Salary Calculator 2026 — Net Pay After Tax",
      desc: "Estimate PH take-home pay after SSS, PhilHealth, Pag-IBIG and BIR withholding tax. Free Philippines net salary / sweldo calculator.",
      card: "Philippines salary",
      cardDesc: "Net pay after SSS & BIR.",
      body: `<h1>Philippines salary calculator (2026)</h1>
<p class="prose" style="font-size:0.9rem">Private-employee illustration: deduct <strong>SSS</strong>, <strong>PhilHealth</strong>, <strong>Pag-IBIG</strong>, then <strong>BIR withholding tax</strong> (TRAIN monthly table). Not BIR advice—confirm your payslip.</p>
${ad}
<div class="tool-panel" data-share-calc data-copy-summary>
<label for="gross">Monthly gross compensation (₱)</label><input id="gross" type="number" min="0" value="30000" />
<label for="basic">Monthly basic for PhilHealth (₱)</label><input id="basic" type="number" min="0" value="30000" />
<button type="button" class="primary" id="go">Calculate net pay</button>
<div class="stats" style="margin-top:12px">
<div class="stat"><strong id="sss">—</strong>SSS</div>
<div class="stat"><strong id="ph">—</strong>PhilHealth</div>
<div class="stat"><strong id="hdmf">—</strong>Pag-IBIG</div>
<div class="stat"><strong id="tax">—</strong>Withholding tax</div>
<div class="stat"><strong id="net">—</strong>Net take-home</div>
</div>
<p id="out" class="prose" style="margin-top:12px;font-size:0.9rem"></p>
</div>
<script>
function fmt(n){ return '₱'+n.toLocaleString('en-PH',{minimumFractionDigits:2,maximumFractionDigits:2}); }
function sssEmp(g){ const msc=Math.min(35000,Math.max(5000,Math.floor((g+250)/500)*500)); return Math.min(1750,msc*0.05); }
function philhealthEmp(b){ const base=Math.min(100000,Math.max(10000,b)); return base*0.025; }
function pagibigEmp(g){ if(g<=1500) return g*0.01; return Math.min(200,Math.min(g,10000)*0.02); }
function birMonthly(t){
  if(t<=20833) return 0;
  if(t<=33332) return (t-20833)*0.15;
  if(t<=66666) return 1875+(t-33333)*0.20;
  if(t<=166666) return 8541.80+(t-66667)*0.25;
  if(t<=666666) return 33541.80+(t-166667)*0.30;
  return 183541.80+(t-666667)*0.35;
}
document.getElementById('go').onclick=function(){
  const g=+document.getElementById('gross').value;
  const b=+document.getElementById('basic').value||g;
  const out=document.getElementById('out');
  if(!(g>=0)){ out.textContent='Enter monthly gross.'; return; }
  const sss=sssEmp(g), ph=philhealthEmp(b), hdmf=pagibigEmp(g);
  const taxable=Math.max(0,g-sss-ph-hdmf);
  const tax=birMonthly(taxable);
  const net=g-sss-ph-hdmf-tax;
  document.getElementById('sss').textContent=fmt(sss);
  document.getElementById('ph').textContent=fmt(ph);
  document.getElementById('hdmf').textContent=fmt(hdmf);
  document.getElementById('tax').textContent=fmt(tax);
  document.getElementById('net').textContent=fmt(net);
  out.textContent='Taxable compensation ₱'+taxable.toLocaleString('en-PH',{maximumFractionDigits:2})+'. Employer shares and 13th-month year-end adjustments are separate.';
  ${done}
};
document.getElementById('go').click();
</script>`,
    },
    {
      path: "/bir-withholding-tax-calculator.html",
      file: "bir-withholding-tax-calculator.html",
      category: "calculators",
      title: "BIR Withholding Tax Calculator 2026 — TRAIN Table",
      desc: "Compute Philippines BIR monthly withholding tax from taxable compensation using the TRAIN law table. Free BIR tax calculator.",
      card: "BIR withholding tax",
      cardDesc: "TRAIN monthly tax table.",
      body: `<h1>BIR withholding tax calculator</h1>
<p class="prose" style="font-size:0.9rem">Uses the BIR <strong>monthly</strong> withholding tax table under the TRAIN Law (RA 10963), still the published schedule for 2026. Enter <strong>taxable compensation</strong> after SSS/PhilHealth/Pag-IBIG.</p>
${ad}
<div class="tool-panel" data-share-calc data-copy-summary>
<label for="taxable">Monthly taxable compensation (₱)</label><input id="taxable" type="number" min="0" value="27550" />
<button type="button" class="primary" id="go">Calculate withholding</button>
<div class="stats" style="margin-top:12px">
<div class="stat"><strong id="tax">—</strong>Withholding tax</div>
<div class="stat"><strong id="annual">—</strong>Annualized ≈</div>
<div class="stat"><strong id="eff">—</strong>Effective rate</div>
</div>
<p id="out" class="prose" style="margin-top:12px;font-size:0.9rem"></p>
</div>
<script>
function fmt(n){ return '₱'+n.toLocaleString('en-PH',{minimumFractionDigits:2,maximumFractionDigits:2}); }
function birMonthly(t){
  if(t<=20833) return 0;
  if(t<=33332) return (t-20833)*0.15;
  if(t<=66666) return 1875+(t-33333)*0.20;
  if(t<=166666) return 8541.80+(t-66667)*0.25;
  if(t<=666666) return 33541.80+(t-166667)*0.30;
  return 183541.80+(t-666667)*0.35;
}
document.getElementById('go').onclick=function(){
  const t=+document.getElementById('taxable').value;
  const out=document.getElementById('out');
  if(!(t>=0)){ out.textContent='Enter taxable compensation.'; return; }
  const tax=birMonthly(t);
  document.getElementById('tax').textContent=fmt(tax);
  document.getElementById('annual').textContent=fmt(tax*12);
  document.getElementById('eff').textContent=(t?(tax/t*100):0).toFixed(2)+'%';
  out.textContent='Brackets: 0% to ₱20,833; then 15%/20%/25%/30%/35% with fixed amounts per BIR table. Semi-monthly payroll uses half-period tables.';
  ${done}
};
document.getElementById('go').click();
</script>`,
    },
    {
      path: "/sss-contribution-calculator.html",
      file: "sss-contribution-calculator.html",
      category: "calculators",
      title: "SSS Contribution Calculator 2026 — Employee & Employer",
      desc: "Estimate Philippines SSS employee (5% of MSC) and employer shares with ₱35,000 MSC cap. Free SSS contribution calculator.",
      card: "SSS contribution",
      cardDesc: "5% MSC employee share.",
      body: `<h1>SSS contribution calculator (2026)</h1>
<p class="prose" style="font-size:0.9rem">Employee share ≈ <strong>5%</strong> of Monthly Salary Credit (MSC). MSC commonly ranges <strong>₱5,000–₱35,000</strong> (employee max ₱1,750). Employer share is illustrated at ~10% of MSC—confirm the live SSS table for WISP and exact brackets.</p>
${ad}
<div class="tool-panel" data-share-calc data-copy-summary>
<label for="salary">Monthly salary / compensation (₱)</label><input id="salary" type="number" min="0" value="30000" />
<button type="button" class="primary" id="go">Estimate SSS</button>
<div class="stats" style="margin-top:12px">
<div class="stat"><strong id="msc">—</strong>MSC used</div>
<div class="stat"><strong id="ee">—</strong>Employee</div>
<div class="stat"><strong id="er">—</strong>Employer ≈</div>
<div class="stat"><strong id="total">—</strong>Total ≈</div>
</div>
<p id="out" class="prose" style="margin-top:12px;font-size:0.9rem"></p>
</div>
<script>
function fmt(n){ return '₱'+n.toLocaleString('en-PH',{minimumFractionDigits:2,maximumFractionDigits:2}); }
document.getElementById('go').onclick=function(){
  const s=+document.getElementById('salary').value;
  const out=document.getElementById('out');
  if(!(s>=0)){ out.textContent='Enter salary.'; return; }
  const msc=s>0?Math.min(35000,Math.max(5000,Math.floor((s+250)/500)*500)):0;
  const ee=Math.min(1750,msc*0.05);
  const er=msc*0.10+(msc?(msc<15000?10:30):0); // with Employees' Compensation
  document.getElementById('msc').textContent=fmt(msc);
  document.getElementById('ee').textContent=fmt(ee);
  document.getElementById('er').textContent=fmt(er);
  document.getElementById('total').textContent=fmt(ee+er);
  out.textContent='The employer amount includes ₱10 or ₱30 for Employees\\' Compensation. Self-employed and voluntary members pay both shares.';
  ${done}
};
document.getElementById('go').click();
</script>`,
    },
    {
      path: "/philhealth-contribution-calculator.html",
      file: "philhealth-contribution-calculator.html",
      category: "calculators",
      title: "PhilHealth Contribution Calculator 2026 — 5% Premium",
      desc: "Estimate PhilHealth premium at 5% of monthly basic (₱10k–₱100k base), employee 2.5%. Free PhilHealth calculator.",
      card: "PhilHealth contribution",
      cardDesc: "5% premium, EE 2.5%.",
      body: `<h1>PhilHealth contribution calculator</h1>
<p class="prose" style="font-size:0.9rem">Premium rate <strong>5%</strong> of monthly basic salary, with contribution base floored at <strong>₱10,000</strong> and capped at <strong>₱100,000</strong>. Employee share is typically <strong>half (2.5%)</strong>.</p>
${ad}
<div class="tool-panel" data-share-calc data-copy-summary>
<label for="basic">Monthly basic salary (₱)</label><input id="basic" type="number" min="0" value="30000" />
<button type="button" class="primary" id="go">Estimate PhilHealth</button>
<div class="stats" style="margin-top:12px">
<div class="stat"><strong id="base">—</strong>Premium base</div>
<div class="stat"><strong id="ee">—</strong>Employee 2.5%</div>
<div class="stat"><strong id="er">—</strong>Employer 2.5%</div>
<div class="stat"><strong id="total">—</strong>Total 5%</div>
</div>
<p id="out" class="prose" style="margin-top:12px;font-size:0.9rem"></p>
</div>
<script>
function fmt(n){ return '₱'+n.toLocaleString('en-PH',{minimumFractionDigits:2,maximumFractionDigits:2}); }
document.getElementById('go').onclick=function(){
  const b=+document.getElementById('basic').value;
  const out=document.getElementById('out');
  if(!(b>=0)){ out.textContent='Enter basic salary.'; return; }
  const base=Math.min(100000,Math.max(10000,b||0));
  const total=base*0.05;
  const ee=total/2;
  document.getElementById('base').textContent=fmt(base);
  document.getElementById('ee').textContent=fmt(ee);
  document.getElementById('er').textContent=fmt(ee);
  document.getElementById('total').textContent=fmt(total);
  out.textContent='Employee share ranges ₱250–₱2,500 at these floors/ceilings. Confirm PhilHealth circulars for your membership type.';
  ${done}
};
document.getElementById('go').click();
</script>`,
    },
    {
      path: "/pag-ibig-contribution-calculator.html",
      file: "pag-ibig-contribution-calculator.html",
      category: "calculators",
      title: "Pag-IBIG Contribution Calculator — HDMF (₱)",
      desc: "Estimate Pag-IBIG / HDMF employee contribution (1% or 2%, capped at ₱200). Free Pag-IBIG calculator Philippines.",
      card: "Pag-IBIG contribution",
      cardDesc: "HDMF EE share (max ₱200).",
      body: `<h1>Pag-IBIG contribution calculator</h1>
<p class="prose" style="font-size:0.9rem">Employee share: <strong>1%</strong> if monthly compensation ≤ ₱1,500; otherwise <strong>2%</strong> of compensation up to a <strong>₱10,000</strong> fund salary base (max <strong>₱200</strong>). Employer usually matches—confirm HDMF rules.</p>
${ad}
<div class="tool-panel" data-share-calc data-copy-summary>
<label for="salary">Monthly compensation (₱)</label><input id="salary" type="number" min="0" value="30000" />
<button type="button" class="primary" id="go">Estimate Pag-IBIG</button>
<div class="stats" style="margin-top:12px">
<div class="stat"><strong id="ee">—</strong>Employee</div>
<div class="stat"><strong id="er">—</strong>Employer ≈</div>
<div class="stat"><strong id="total">—</strong>Total ≈</div>
</div>
<p id="out" class="prose" style="margin-top:12px;font-size:0.9rem"></p>
</div>
<script>
function fmt(n){ return '₱'+n.toLocaleString('en-PH',{minimumFractionDigits:2,maximumFractionDigits:2}); }
document.getElementById('go').onclick=function(){
  const s=+document.getElementById('salary').value;
  const out=document.getElementById('out');
  if(!(s>=0)){ out.textContent='Enter compensation.'; return; }
  const ee=s<=1500?s*0.01:Math.min(200,Math.min(s,10000)*0.02);
  const er=Math.min(200,Math.min(s,10000)*0.02); // employer pays 2% even when the employee pays 1%
  document.getElementById('ee').textContent=fmt(ee);
  document.getElementById('er').textContent=fmt(er);
  document.getElementById('total').textContent=fmt(ee+er);
  out.textContent='Voluntary higher contributions and MP2 are not modelled. Confirm with Pag-IBIG Fund / your payroll.';
  ${done}
};
document.getElementById('go').click();
</script>`,
    },
    {
      path: "/13th-month-pay-calculator.html",
      file: "13th-month-pay-calculator.html",
      category: "calculators",
      title: "13th Month Pay Calculator Philippines — Tax-Free ₱90,000",
      desc: "Estimate Philippines 13th month pay (1/12 of basic) and tax-free ceiling of ₱90,000 with other benefits. Free 13th month calculator.",
      card: "13th month pay",
      cardDesc: "1/12 basic + ₱90k ceiling.",
      body: `<h1>13th month pay calculator (Philippines)</h1>
<p class="prose" style="font-size:0.9rem">Statutory 13th month is typically <strong>1/12 of basic salary</strong> earned in the calendar year. Together with other benefits, the first <strong>₱90,000</strong> is income-tax exempt under the TRAIN Law; excess may be taxable.</p>
${ad}
<div class="tool-panel" data-share-calc data-copy-summary>
<label for="basic">Total basic salary earned in the year (₱)</label><input id="basic" type="number" min="0" value="360000" />
<label for="other">Other 13th-month-type benefits (₱)</label><input id="other" type="number" min="0" value="0" />
<label for="ceiling">Tax-free ceiling (₱)</label><input id="ceiling" type="number" min="0" value="90000" />
<button type="button" class="primary" id="go">Calculate</button>
<div class="stats" style="margin-top:12px">
<div class="stat"><strong id="thirteenth">—</strong>13th month ≈</div>
<div class="stat"><strong id="total">—</strong>Total benefits</div>
<div class="stat"><strong id="exempt">—</strong>Tax-exempt</div>
<div class="stat"><strong id="taxable">—</strong>Taxable excess</div>
</div>
<p id="out" class="prose" style="margin-top:12px;font-size:0.9rem"></p>
</div>
<script>
function fmt(n){ return '₱'+n.toLocaleString('en-PH',{minimumFractionDigits:2,maximumFractionDigits:2}); }
document.getElementById('go').onclick=function(){
  const basic=+document.getElementById('basic').value;
  const other=+document.getElementById('other').value||0;
  const ceil=+document.getElementById('ceiling').value||90000;
  const out=document.getElementById('out');
  if(!(basic>=0)){ out.textContent='Enter basic salary earned.'; return; }
  const thirteenth=basic/12;
  const total=thirteenth+other;
  const exempt=Math.min(total,ceil);
  const taxable=Math.max(0,total-ceil);
  document.getElementById('thirteenth').textContent=fmt(thirteenth);
  document.getElementById('total').textContent=fmt(total);
  document.getElementById('exempt').textContent=fmt(exempt);
  document.getElementById('taxable').textContent=fmt(taxable);
  out.textContent='Prorate if you did not work the full year. Company Christmas bonuses may count toward the ₱90,000 ceiling.';
  ${done}
};
document.getElementById('go').click();
</script>`,
    },
    {
      path: "/philippines-income-tax-calculator.html",
      file: "philippines-income-tax-calculator.html",
      category: "calculators",
      title: "Philippines Income Tax Calculator — Annual TRAIN Brackets",
      desc: "Estimate annual Philippines income tax on taxable income using TRAIN law brackets (0%–35%). Free BIR income tax calculator.",
      card: "PH income tax",
      cardDesc: "Annual TRAIN brackets.",
      body: `<h1>Philippines income tax calculator</h1>
<p class="prose" style="font-size:0.9rem">Annual graduated income tax under the TRAIN Law. Enter <strong>annual taxable income</strong> (after deductions). For monthly payroll withholding, use the <a href="/bir-withholding-tax-calculator/">BIR withholding tax calculator</a>.</p>
${ad}
<div class="tool-panel" data-share-calc data-copy-summary>
<label for="inc">Annual taxable income (₱)</label><input id="inc" type="number" min="0" value="500000" />
<button type="button" class="primary" id="go">Estimate tax</button>
<div class="stats" style="margin-top:12px">
<div class="stat"><strong id="tax">—</strong>Annual tax</div>
<div class="stat"><strong id="mTax">—</strong>Monthly ≈</div>
<div class="stat"><strong id="eff">—</strong>Effective rate</div>
</div>
<p id="out" class="prose" style="margin-top:12px;font-size:0.9rem"></p>
</div>
<script>
function fmt(n){ return '₱'+n.toLocaleString('en-PH',{maximumFractionDigits:2}); }
function annualTax(a){
  if(a<=250000) return 0;
  if(a<=400000) return (a-250000)*0.15;
  if(a<=800000) return 22500+(a-400000)*0.20;
  if(a<=2000000) return 102500+(a-800000)*0.25;
  if(a<=8000000) return 402500+(a-2000000)*0.30;
  return 2202500+(a-8000000)*0.35;
}
document.getElementById('go').onclick=function(){
  const a=+document.getElementById('inc').value;
  const out=document.getElementById('out');
  if(!(a>=0)){ out.textContent='Enter annual taxable income.'; return; }
  const tax=annualTax(a);
  document.getElementById('tax').textContent=fmt(tax);
  document.getElementById('mTax').textContent=fmt(tax/12);
  document.getElementById('eff').textContent=(a?(tax/a*100):0).toFixed(2)+'%';
  out.textContent='First ₱250,000 annual taxable income is taxed at 0%. Optional standard deduction and 8% freelancers tax are not modelled.';
  ${done}
};
document.getElementById('go').click();
</script>`,
    },
  ];
}
