/** Batch 47 — India growth calculators (NPS, capital gains matrix, FD vs liquid). */
import { INDIA_INCOME_TAX_FY } from "./india-tax-fy.mjs";
import { CII_BY_FY } from "./india-cii.mjs";

const FY = INDIA_INCOME_TAX_FY.fyLabel;
const done =
  "window.__toolCompleteFired=true;document.dispatchEvent(new CustomEvent('tool:complete'));";

export function batch47Tools(ad) {
  return [
    {
      path: "/nps-tier-1-calculator.html",
      file: "nps-tier-1-calculator.html",
      category: "india",
      title: `NPS Tier 1 Calculator India — 80CCD(1B) & 80CCD(2) FY ${FY}`,
      desc: "Estimate NPS Tier 1 tax benefit: extra ₹50k under 80CCD(1B) in the old regime and employer contribution under 80CCD(2) in the new regime (up to 14% of salary).",
      card: "NPS Tier 1 tax",
      cardDesc: "80CCD(1B) & employer NPS.",
      body: `<h1>NPS Tier 1 tax benefit calculator</h1>
<p class="prose" style="font-size:0.9rem">Illustration for salaried NPS—not account opening or PRAN validation. FY ${FY}.</p>
${ad}
<div class="tool-panel" data-share-calc>
<label for="salary">Annual basic + DA (₹)</label><input id="salary" type="number" value="720000" step="1000" />
<label for="self">Your Tier 1 contribution (₹/year)</label><input id="self" type="number" value="50000" />
<label for="emplPct">Employer NPS % of basic (80CCD(2))</label><input id="emplPct" type="number" value="10" step="0.5" min="0" max="14" />
<label for="regime">Regime for benefit view</label>
<select id="regime"><option value="new">New regime (employer NPS only)</option><option value="old">Old regime (80CCD(1B) + employer)</option></select>
<button type="button" class="primary" id="go">Estimate benefit</button>
<div id="out" class="prose" style="margin-top:12px"></div>
</div>
<script src="/assets/india-tax.js"></script>
<script>
function fmt(n){ return '₹'+Math.round(n).toLocaleString('en-IN'); }
function slabRate(taxable){
  const slabs=[[400000,0],[800000,0.05],[1200000,0.1],[1600000,0.15],[2000000,0.2],[2400000,0.25],[Infinity,0.3]];
  let lower=0;
  for(const [u,r] of slabs){
    if(taxable<=lower) break;
    if(taxable<=u) return r;
    lower=u;
  }
  return 0.3;
}
document.getElementById('go').onclick=()=>{
  const basic=+document.getElementById('salary').value;
  const self=Math.min(50000, Math.max(0,+document.getElementById('self').value));
  const emplPct=Math.min(14, Math.max(0,+document.getElementById('emplPct').value))/100;
  const regime=document.getElementById('regime').value;
  const empNps=basic*emplPct;
  let deduct=0, note='';
  if(regime==='old'){
    deduct=self+empNps;
    note='Old regime: extra self NPS under 80CCD(1B) (capped ₹50k) plus employer NPS under 80CCD(2) reduce taxable salary.';
  } else {
    deduct=empNps;
    note='New regime: only employer contribution up to 14% of salary (80CCD(2)) is deductible—not your 80CCD(1B) top-up.';
  }
  const gross=basic*1.4;
  const base=IndiaTax.fromGross(gross, regime, regime==='old'?{c80c:150000,hra:120000,d80d:25000,nps:self}:{emplNps:0});
  const withDed=IndiaTax.fromGross(gross, regime, regime==='old'?{c80c:150000,hra:120000,d80d:25000,nps:self,emplNps:empNps}:{emplNps:empNps});
  const saved=base.total-withDed.total;
  const rate=slabRate(withDed.taxable);
  document.getElementById('out').innerHTML='<p class="ok"><strong>Est. annual tax saved: '+fmt(saved)+'</strong> (~'+fmt(saved/12)+'/month)</p>'
    +'<ul><li>Employer NPS modeled: '+fmt(empNps)+'/year</li><li>Self Tier 1 counted: '+fmt(self)+'</li><li>Marginal rate used (illustrative): '+(rate*100).toFixed(0)+'% + 4% cess</li></ul>'
    +'<p style="font-size:0.85rem">'+note+'</p>';
  ${done}
};
document.getElementById('go').click();
</script>`,
    },
    {
      path: "/india-capital-gains-tax-calculator.html",
      file: "india-capital-gains-tax-calculator.html",
      category: "india",
      title: "India Capital Gains & Indexation Comparator — 12.5% vs 20% CII",
      desc: "Compare 12.5% LTCG without indexation vs 20% with official CII for pre-July 2024 property, plus equity LTCG (₹1.25L exemption) and STCG 20%.",
      card: "Capital gains (India)",
      cardDesc: "12.5% vs 20% CII indexation.",
      body: `<h1>India capital gains &amp; indexation comparator</h1>
<p class="prose" style="font-size:0.9rem">FY ${FY} illustration. For property bought before 23 Jul 2024, resident individuals may compare <strong>12.5% without indexation</strong> vs <strong>20% with CII</strong>. Not filing software.</p>
${ad}
<div class="tool-panel" data-share-calc data-copy-summary>
<label for="asset">Asset type</label>
<select id="asset">
<option value="property">Real estate — 12.5% flat vs 20% with CII</option>
<option value="eq-ltcg" selected>Listed equity / equity MF — LTCG (₹1.25L exempt, 12.5%)</option>
<option value="eq-stcg">Listed equity / equity MF — STCG (20%)</option>
<option value="debt">Debt MF — taxed at slab + cess</option>
</select>
<label for="buy">Purchase / cost (₹)</label><input id="buy" type="number" value="5000000" />
<label for="sell">Sale value (₹)</label><input id="sell" type="number" value="12000000" />
<label for="fyBuy">CII year of purchase (property)</label>
<select id="fyBuy">${Object.keys(CII_BY_FY).map((y) => `<option value="${y}"${y === "2014-15" ? " selected" : ""}>${y} (CII ${CII_BY_FY[y]})</option>`).join("")}</select>
<label for="fySell">CII year of transfer</label>
<select id="fySell">${Object.keys(CII_BY_FY).map((y) => `<option value="${y}"${y === "2026-27" ? " selected" : ""}>${y} (CII ${CII_BY_FY[y]})</option>`).join("")}</select>
<label for="slab">Income-tax slab if debt/STCG as income (%)</label><input id="slab" type="number" value="30" min="0" max="40" />
<button type="button" class="primary" id="go">Compare tax</button>
<div class="stats" id="stats" style="margin-top:12px"></div>
<p id="out" class="ok" style="margin-top:12px"></p>
</div>
<script>
const CII=${JSON.stringify(CII_BY_FY)};
function fmt(n){ return '₹'+Math.round(n).toLocaleString('en-IN'); }
document.getElementById('go').onclick=()=>{
  const buy=+document.getElementById('buy').value, sell=+document.getElementById('sell').value;
  const kind=document.getElementById('asset').value;
  const slab=Math.max(0,+document.getElementById('slab').value)/100;
  const stats=document.getElementById('stats'), out=document.getElementById('out');
  const cess=1.04;
  if(kind==='eq-ltcg'){
    const gain=Math.max(0,sell-buy), taxable=Math.max(0,gain-125000), tax=taxable*0.125*cess;
    stats.innerHTML='<div class="stat"><strong>'+fmt(gain)+'</strong>Gain</div><div class="stat"><strong>'+fmt(taxable)+'</strong>After ₹1.25L exemption</div><div class="stat"><strong>'+fmt(tax)+'</strong>LTCG 12.5% + cess</div>';
    out.textContent='Listed equity LTCG: 12.5% on gains above ₹1.25 lakh, plus 4% cess.';
  } else if(kind==='eq-stcg'){
    const gain=Math.max(0,sell-buy), tax=gain*0.20*cess;
    stats.innerHTML='<div class="stat"><strong>'+fmt(gain)+'</strong>Gain</div><div class="stat"><strong>'+fmt(tax)+'</strong>STCG 20% + cess</div>';
    out.textContent='Listed equity STCG at 20% plus 4% cess (simplified).';
  } else if(kind==='debt'){
    const gain=Math.max(0,sell-buy), tax=gain*slab*cess;
    stats.innerHTML='<div class="stat"><strong>'+fmt(gain)+'</strong>Gain</div><div class="stat"><strong>'+fmt(tax)+'</strong>Slab + cess</div>';
    out.textContent='Debt fund gains are generally taxed at your income slab after recent law changes.';
  } else {
    const ciiB=CII[document.getElementById('fyBuy').value], ciiS=CII[document.getElementById('fySell').value];
    if(!ciiB||!ciiS||ciiS<ciiB){ stats.innerHTML=''; out.textContent='Pick a sale FY with CII ≥ purchase FY.'; return; }
    const costIdx=buy*ciiS/ciiB, gainFlat=Math.max(0,sell-buy), gainIdx=Math.max(0,sell-costIdx);
    const taxFlat=gainFlat*0.125*cess, taxIdx=gainIdx*0.20*cess;
    const better=taxIdx<taxFlat?'20% with indexation':'12.5% without indexation';
    stats.innerHTML='<div class="stat"><strong>'+fmt(taxFlat)+'</strong>12.5% without indexation</div><div class="stat"><strong>'+fmt(taxIdx)+'</strong>20% with CII</div><div class="stat"><strong>'+fmt(costIdx)+'</strong>Indexed cost</div><div class="stat"><strong>'+better+'</strong>Lower tax path</div>';
    out.textContent='Indexed cost = purchase × CII(sale) ÷ CII(purchase). Eligible pre-23 Jul 2024 property for resident individuals/HUF — confirm with a CA.';
  }
  ${done}
};
document.getElementById('go').click();
</script>`,
    },
    {
      path: "/fd-vs-liquid-fund-calculator.html",
      file: "fd-vs-liquid-fund-calculator.html",
      category: "india",
      title: "FD vs Liquid / Arbitrage Fund Post-Tax Return — India",
      desc: "Compare a bank FD with a liquid or arbitrage fund after tax. FD interest and liquid fund gains are taxed at your slab rate, arbitrage funds at the lower rates for shares.",
      card: "FD vs liquid fund",
      cardDesc: "Post-tax yield compare.",
      body: `<h1>FD vs liquid / arbitrage fund (post-tax)</h1>
${ad}
<div class="tool-panel" data-share-calc data-copy-summary data-compare-calc>
<label for="kind">Fund type</label><select id="kind"><option value="liquid" selected>Liquid fund (taxed at your slab)</option><option value="arb">Arbitrage fund (taxed like shares)</option></select>
<label><input type="checkbox" id="compare" /> Compare two scenarios (A vs B)</label>
<div class="compare-grid">
<div>
<h2 class="prose" style="font-size:1rem">Scenario A</h2>
<label for="principal">Amount (₹)</label><input id="principal" type="number" value="500000" />
<label for="rate">Annual return % (FD)</label><input id="rate" type="number" value="7" step="0.1" />
<label for="lf">Mutual / liquid / arbitrage return %</label><input id="lf" type="number" value="6.5" step="0.1" />
<label for="years">Holding (years)</label><input id="years" type="number" value="1" min="0.25" step="0.25" />
<label for="slab">Your income tax slab %</label><input id="slab" type="number" value="30" />
</div>
<div id="scene-b" hidden>
<h2 class="prose" style="font-size:1rem">Scenario B</h2>
<label for="principal2">Amount (₹)</label><input id="principal2" type="number" value="500000" />
<label for="rate2">FD return %</label><input id="rate2" type="number" value="7" step="0.1" />
<label for="lf2">MF return %</label><input id="lf2" type="number" value="8" step="0.1" />
<label for="years2">Holding (years)</label><input id="years2" type="number" value="3" min="0.25" step="0.25" />
<label for="slab2">Income tax slab %</label><input id="slab2" type="number" value="30" />
</div>
</div>
<button type="button" class="primary" id="go">Compare post-tax</button>
<div class="stats" style="margin-top:12px" id="stats"></div>
</div>
<script>
function fmt(n){ return '₹'+Math.round(n).toLocaleString('en-IN'); }
function net(P,r,lf,y,slab){
  const fdGross=P*Math.pow(1+r,y), fdNet=P+(fdGross-P)*(1-slab*1.04);
  const liqGross=P*Math.pow(1+lf,y), liqGain=liqGross-P;
  // Liquid funds bought since April 2023: slab rate. Arbitrage funds: 20% up to 12 months, then 12.5% above ₹1.25 lakh.
  const arb=document.getElementById('kind').value==='arb';
  const liqNet=P+liqGain-(arb?(y>1?Math.max(0,liqGain-125000)*0.125:liqGain*0.2):liqGain*slab)*1.04;
  return {fdNet, liqNet, diff:liqNet-fdNet};
}
document.getElementById('kind').onchange=()=>document.getElementById('go').click();
document.getElementById('compare').onchange=()=>{ document.getElementById('scene-b').hidden=!document.getElementById('compare').checked; document.getElementById('go').click(); };
document.getElementById('go').onclick=()=>{
  const A=net(+document.getElementById('principal').value,+document.getElementById('rate').value/100,+document.getElementById('lf').value/100,+document.getElementById('years').value,+document.getElementById('slab').value/100);
  let html='<div class="stat"><strong>'+fmt(A.fdNet)+'</strong>A · FD post-tax</div><div class="stat"><strong>'+fmt(A.liqNet)+'</strong>A · MF post-tax</div><div class="stat"><strong>'+fmt(A.diff)+'</strong>A · MF − FD</div>';
  if(document.getElementById('compare').checked){
    const B=net(+document.getElementById('principal2').value,+document.getElementById('rate2').value/100,+document.getElementById('lf2').value/100,+document.getElementById('years2').value,+document.getElementById('slab2').value/100);
    html+='<div class="stat"><strong>'+fmt(B.fdNet)+'</strong>B · FD post-tax</div><div class="stat"><strong>'+fmt(B.liqNet)+'</strong>B · MF post-tax</div><div class="stat"><strong>'+fmt(B.diff)+'</strong>B · MF − FD</div>';
  }
  document.getElementById('stats').innerHTML=html;
  ${done}
};
document.getElementById('go').click();
</script>`,
    },
  ];
}