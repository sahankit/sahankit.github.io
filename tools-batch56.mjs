/** Batch 56 — US high-intent personal finance: HELOC, life insurance need, dividend yield. */

const done =
  "window.__toolCompleteFired=true;document.dispatchEvent(new CustomEvent('tool:complete'));";

export function batch56Tools(ad) {
  return [
    {
      path: "/heloc-calculator.html",
      file: "heloc-calculator.html",
      category: "calculators",
      title: "HELOC Calculator — Credit Line, Payments & Payment Shock",
      desc: "Estimate your HELOC credit limit from home value, mortgage balance and CLTV, then see interest-only draw payments and the repayment-period jump.",
      card: "HELOC calculator",
      cardDesc: "Credit line, draw & repayment payments.",
      body: `<h1>HELOC calculator</h1>
<p class="prose" style="font-size:0.9rem">Find how much you can borrow against your home and what a <strong>home equity line of credit</strong> costs: interest-only payments during the draw period, the fully amortizing payment after it, and the <strong>payment shock</strong> between the two. HELOC rates are usually variable (the prime rate plus a lender margin), so treat results as a snapshot at today's rate.</p>
${ad}
<div class="tool-panel" data-share-calc data-copy-summary>
<label for="home">Home value ($)</label><input id="home" type="number" min="0" step="1000" value="500000" />
<label for="bal">Current mortgage balance ($)</label><input id="bal" type="number" min="0" step="1000" value="300000" />
<label for="cltv">Maximum combined loan-to-value, CLTV (%)</label><input id="cltv" type="number" min="1" max="100" step="1" value="85" />
<label for="want">Credit limit you want ($, capped at available equity; blank = maximum)</label><input id="want" type="number" min="0" step="1000" value="100000" />
<label for="rate">HELOC interest rate (% APR, variable: prime + margin)</label><input id="rate" type="number" min="0" max="30" step="0.01" value="8.0" />
<label for="draw">Draw period (years)</label><input id="draw" type="number" min="0" max="30" step="1" value="10" />
<label for="repay">Repayment period (years)</label><input id="repay" type="number" min="1" max="40" step="1" value="20" />
<label for="drawn">Amount drawn (balance owed) ($)</label><input id="drawn" type="number" min="0" step="1000" value="50000" />
<button type="button" class="primary" id="go">Calculate HELOC</button>
<div class="stats" style="margin-top:12px">
<div class="stat"><strong id="maxl">—</strong>Maximum credit line</div>
<div class="stat"><strong id="line">—</strong>Your credit line</div>
<div class="stat"><strong id="io">—</strong>Interest-only payment (draw)</div>
<div class="stat"><strong id="rp">—</strong>Repayment-period payment</div>
<div class="stat"><strong id="shock">—</strong>Payment shock</div>
<div class="stat"><strong id="tint">—</strong>Total interest</div>
</div>
<p id="out" class="prose" style="margin-top:12px;font-size:0.9rem"></p>
</div>
<script>
(function(){
function usd(n,d){ if(d===undefined) d=2; return '$'+n.toLocaleString('en-US',{minimumFractionDigits:d,maximumFractionDigits:d}); }
function val(id){ var v=document.getElementById(id).value; if(v===''||v===null) return NaN; return Number(v); }
function pmt(p,r,n){ if(n<=0) return 0; if(!r) return p/n; return p*r/(1-Math.pow(1+r,-n)); }
function set(id,t){ document.getElementById(id).textContent=t; }
var ids=['maxl','line','io','rp','shock','tint'];
function fail(msg){ ids.forEach(function(i){ set(i,'—'); }); set('out',msg); }
document.getElementById('go').onclick=function(){
  var home=val('home'), bal=val('bal'), cltv=val('cltv'), want=val('want'), rate=val('rate');
  var draw=val('draw'), repay=val('repay'), drawn=val('drawn');
  if(!(home>0)) return fail('Enter a home value greater than $0.');
  if(!(bal>=0)) return fail('Enter your mortgage balance ($0 if the home is paid off).');
  if(!(cltv>0&&cltv<=100)) return fail('Enter a maximum CLTV between 1% and 100% (most lenders allow 80%–90%).');
  if(!(rate>=0&&rate<=30)) return fail('Enter an interest rate between 0% and 30%.');
  if(!(draw>=0&&draw<=30)) return fail('Enter a draw period between 0 and 30 years.');
  if(!(repay>0&&repay<=40)) return fail('Enter a repayment period between 1 and 40 years.');
  if(!(drawn>=0)) drawn=0;
  var maxLine=Math.max(0,home*cltv/100-bal);
  var line=(want>0)?Math.min(want,maxLine):maxLine;
  var use=Math.min(drawn,line);
  var r=rate/100/12;
  var io=use*r;
  var nDraw=Math.round(draw*12), nRep=Math.round(repay*12);
  var rp=pmt(use,r,nRep);
  var drawInt=io*nDraw;
  var repInt=Math.max(0,rp*nRep-use);
  var tint=drawInt+repInt;
  var shock=rp-io;
  set('maxl',usd(maxLine,0));
  set('line',usd(line,0));
  set('io',usd(io)+'/mo');
  set('rp',usd(rp)+'/mo');
  set('shock',(shock>=0?'+':'')+usd(shock)+'/mo'+(io>0?' ('+Math.round(shock/io*100)+'%)':''));
  set('tint',usd(tint,0));
  var notes=[];
  if(maxLine<=0) notes.push('At '+cltv+'% CLTV there is no equity available to borrow: your mortgage already uses '+(bal/home*100).toFixed(1)+'% of the home value.');
  if(want>maxLine&&maxLine>0) notes.push('The limit you asked for was capped at your available equity of '+usd(maxLine,0)+'.');
  if(drawn>line&&line>0) notes.push('The amount drawn was capped at your credit line of '+usd(line,0)+'.');
  notes.push('Combined LTV after drawing '+usd(use,0)+': '+((bal+use)/home*100).toFixed(1)+'%.');
  notes.push('Interest during the '+draw+'-year draw: '+usd(drawInt,0)+'; interest during the '+repay+'-year repayment: '+usd(repInt,0)+'.');
  notes.push('Assumes the rate stays at '+rate+'% and the balance stays at '+usd(use,0)+' through the draw period. A 1-point rate rise adds '+usd(use*0.01/12)+'/mo to the interest-only payment.');
  set('out',notes.join(' '));
  ${done}
};
document.getElementById('go').click();
})();
</script>`,
    },
    {
      path: "/life-insurance-calculator.html",
      file: "life-insurance-calculator.html",
      category: "calculators",
      title: "Life Insurance Calculator — How Much Do I Need? (DIME)",
      desc: "How much life insurance do you need? Use the DIME method (debt, income, mortgage, education), compare the 10–12× income rule and pick a term length.",
      card: "Life insurance calculator",
      cardDesc: "Coverage need with DIME + term length.",
      body: `<h1>Life insurance calculator: how much do I need?</h1>
<p class="prose" style="font-size:0.9rem">Uses the <strong>DIME method</strong>: <strong>D</strong>ebts and final expenses + <strong>I</strong>ncome × years to replace + <strong>M</strong>ortgage + <strong>E</strong>ducation, minus life insurance you already have and savings your family could use. It also shows the quick 10–12× income rule and a suggested term length. An estimate for planning, not a quote.</p>
${ad}
<div class="tool-panel" data-share-calc data-copy-summary>
<label for="inc">Annual income to replace ($)</label><input id="inc" type="number" min="0" step="1000" value="75000" />
<label for="yrs">Years of income to replace</label><input id="yrs" type="number" min="0" max="50" step="1" value="10" />
<label for="debt">Non-mortgage debts: car, student, credit card ($)</label><input id="debt" type="number" min="0" step="500" value="15000" />
<label for="fin">Final expenses: funeral, medical, estate ($)</label><input id="fin" type="number" min="0" step="500" value="15000" />
<label for="mort">Mortgage balance ($)</label><input id="mort" type="number" min="0" step="1000" value="250000" />
<label for="mortyrs">Years left on the mortgage</label><input id="mortyrs" type="number" min="0" max="40" step="1" value="25" />
<label for="kids">Number of children</label><input id="kids" type="number" min="0" max="20" step="1" value="2" />
<label for="young">Age of youngest child</label><input id="young" type="number" min="0" max="30" step="1" value="4" />
<label for="edu">Education cost per child ($)</label><input id="edu" type="number" min="0" step="1000" value="100000" />
<label for="cov">Existing life insurance, including work coverage ($)</label><input id="cov" type="number" min="0" step="1000" value="100000" />
<label for="sav">Savings and investments your family could use ($)</label><input id="sav" type="number" min="0" step="1000" value="50000" />
<button type="button" class="primary" id="go">Calculate coverage</button>
<div class="stats" style="margin-top:12px">
<div class="stat"><strong id="need">—</strong>Additional coverage needed</div>
<div class="stat"><strong id="dime">—</strong>Total DIME need</div>
<div class="stat"><strong id="rule">—</strong>10–12× income rule</div>
<div class="stat"><strong id="term">—</strong>Suggested term length</div>
</div>
<p id="out" class="prose" style="margin-top:12px;font-size:0.9rem"></p>
</div>
<script>
(function(){
function usd(n){ return '$'+Math.round(n).toLocaleString('en-US'); }
function val(id){ var v=document.getElementById(id).value; if(v===''||v===null) return 0; return Number(v); }
function set(id,t){ document.getElementById(id).textContent=t; }
function fail(msg){ ['need','dime','rule','term'].forEach(function(i){ set(i,'—'); }); set('out',msg); }
document.getElementById('go').onclick=function(){
  var inc=val('inc'), yrs=val('yrs'), debt=val('debt'), fin=val('fin'), mort=val('mort'), mortyrs=val('mortyrs');
  var kids=Math.floor(val('kids')), young=val('young'), edu=val('edu'), cov=val('cov'), sav=val('sav');
  var all=[inc,yrs,debt,fin,mort,mortyrs,kids,young,edu,cov,sav];
  for(var i=0;i<all.length;i++){ if(!isFinite(all[i])||all[i]<0) return fail('Enter zero or a positive number in every field.'); }
  if(yrs>50) return fail('Enter 50 or fewer years of income to replace.');
  if(kids>20) return fail('Enter 20 or fewer children.');
  var D=debt+fin, I=inc*yrs, M=mort, E=kids*edu;
  var dime=D+I+M+E;
  var offsets=cov+sav;
  var need=Math.max(0,dime-offsets);
  var kidYears=kids>0?Math.max(0,22-young):0;
  var base=Math.max(kidYears,mortyrs);
  var why=kidYears>=mortyrs&&kidYears>0?'until your youngest turns 22':(mortyrs>0?'until the mortgage is paid off':'');
  if(base<=0){ base=yrs; why='for the years of income you want to replace'; }
  var terms=[10,15,20,25,30], term=30;
  for(var t=0;t<terms.length;t++){ if(base<=terms[t]){ term=terms[t]; break; } }
  set('need',usd(need));
  set('dime',usd(dime));
  set('rule',usd(inc*10)+'–'+usd(inc*12));
  set('term',base>0?term+' years':'—');
  var msg='DIME breakdown: debts and final expenses '+usd(D)+' + income '+usd(I)+' + mortgage '+usd(M)+' + education '+usd(E)+' = '+usd(dime)+'. Minus existing coverage and savings of '+usd(offsets)+'.';
  if(need===0) msg+=' Your current coverage and savings already meet the DIME estimate.';
  if(base>0) msg+=' A '+term+'-year term covers about '+Math.round(base)+' years '+why+(base>30?' (30 years is the longest common term; consider laddering or reviewing later).':'.');
  if(inc>0) msg+=' Need as a multiple of income: '+(need/inc).toFixed(1)+'×.';
  set('out',msg);
  ${done}
};
document.getElementById('go').click();
})();
</script>`,
    },
    {
      path: "/dividend-yield-calculator.html",
      file: "dividend-yield-calculator.html",
      category: "calculators",
      title: "Dividend Yield Calculator — Income, Yield on Cost & DRIP",
      desc: "Calculate dividend yield, annual and monthly dividend income, yield on cost and payout ratio, then project income growth with dividend reinvestment (DRIP).",
      card: "Dividend yield calculator",
      cardDesc: "Yield, income, yield on cost & DRIP.",
      body: `<h1>Dividend yield calculator</h1>
<p class="prose" style="font-size:0.9rem">Dividend yield = <strong>annual dividend per share ÷ share price</strong>. Enter the dividend as paid (quarterly or monthly) and the calculator annualizes it, then shows your income, <strong>yield on cost</strong>, optional <strong>payout ratio</strong>, and a projection with dividend growth and reinvestment.</p>
${ad}
<div class="tool-panel" data-share-calc data-copy-summary>
<label for="price">Current share price ($)</label><input id="price" type="number" min="0" step="0.01" value="50" />
<label for="div">Dividend per share ($)</label><input id="div" type="number" min="0" step="0.01" value="0.50" />
<label for="freq">That dividend is paid</label><select id="freq"><option value="1">Annually (amount is per year)</option><option value="4" selected>Quarterly (× 4)</option><option value="12">Monthly (× 12)</option><option value="2">Semi-annually (× 2)</option></select>
<label for="shares">Shares owned</label><input id="shares" type="number" min="0" step="1" value="200" />
<label for="cost">Your purchase price per share ($, optional, for yield on cost)</label><input id="cost" type="number" min="0" step="0.01" value="40" />
<label for="eps">Earnings per share, EPS ($, optional, for payout ratio)</label><input id="eps" type="number" step="0.01" value="4" />
<label for="growth">Dividend growth per year (%)</label><input id="growth" type="number" min="-50" max="50" step="0.1" value="5" />
<label for="years">Projection years</label><input id="years" type="number" min="0" max="60" step="1" value="10" />
<label style="display:flex;gap:8px;align-items:center"><input id="drip" type="checkbox" checked style="width:auto" /> Reinvest dividends (DRIP)</label>
<button type="button" class="primary" id="go">Calculate dividend yield</button>
<div class="stats" style="margin-top:12px">
<div class="stat"><strong id="yield">—</strong>Dividend yield</div>
<div class="stat"><strong id="annual">—</strong>Annual income</div>
<div class="stat"><strong id="monthly">—</strong>Monthly income</div>
<div class="stat"><strong id="yoc">—</strong>Yield on cost</div>
<div class="stat"><strong id="payout">—</strong>Payout ratio</div>
<div class="stat"><strong id="fshares">—</strong>Shares after projection</div>
<div class="stat"><strong id="fincome">—</strong>Annual income after projection</div>
<div class="stat"><strong id="cum">—</strong>Total dividends received</div>
</div>
<p id="out" class="prose" style="margin-top:12px;font-size:0.9rem"></p>
</div>
<script>
(function(){
function usd(n){ return '$'+n.toLocaleString('en-US',{minimumFractionDigits:2,maximumFractionDigits:2}); }
function val(id){ var v=document.getElementById(id).value; if(v===''||v===null) return NaN; return Number(v); }
function set(id,t){ document.getElementById(id).textContent=t; }
var ids=['yield','annual','monthly','yoc','payout','fshares','fincome','cum'];
function fail(msg){ ids.forEach(function(i){ set(i,'—'); }); set('out',msg); }
document.getElementById('go').onclick=function(){
  var price=val('price'), div=val('div'), freq=Number(document.getElementById('freq').value)||1;
  var shares=val('shares'), cost=val('cost'), eps=val('eps'), g=val('growth'), years=val('years');
  var drip=document.getElementById('drip').checked;
  if(!(price>0)) return fail('Enter a share price greater than $0.');
  if(!(div>=0)) return fail('Enter a dividend per share of $0 or more.');
  if(!(shares>=0)) shares=0;
  if(!isFinite(g)) g=0;
  if(g<-50||g>50) return fail('Enter dividend growth between -50% and 50% a year.');
  if(!(years>=0)) years=0;
  years=Math.min(60,Math.round(years));
  var annualDiv=div*freq;
  var y=annualDiv/price*100;
  var income=annualDiv*shares;
  set('yield',y.toFixed(2)+'%');
  set('annual',usd(income));
  set('monthly',usd(income/12));
  set('yoc',cost>0?(annualDiv/cost*100).toFixed(2)+'%':'—');
  set('payout',eps>0?(annualDiv/eps*100).toFixed(1)+'%':(isFinite(eps)&&eps<=0&&document.getElementById('eps').value!==''?'n/a (no earnings)':'—'));
  var s=shares, d=annualDiv, cum=0;
  for(var k=0;k<years;k++){
    var paid=s*d;
    cum+=paid;
    if(drip) s+=paid/price;
    d*=1+g/100;
  }
  var fIncome=s*d;
  set('fshares',s.toLocaleString('en-US',{maximumFractionDigits:2}));
  set('fincome',usd(fIncome));
  set('cum',usd(cum));
  var msg='Annual dividend per share '+usd(annualDiv)+' on a '+usd(price)+' share price.';
  if(cost>0) msg+=' Bought at '+usd(cost)+', your yield on cost is '+(annualDiv/cost*100).toFixed(2)+'%.';
  msg+=' After '+years+' years at '+g+'% dividend growth'+(drip?' with dividends reinvested':' without reinvesting')+', you would hold '+s.toLocaleString('en-US',{maximumFractionDigits:2})+' shares earning about '+usd(fIncome)+' a year ('+usd(fIncome/12)+'/mo). Projection assumes the share price stays at '+usd(price)+' and ignores taxes; real prices and dividends change.';
  if(y>8) msg+=' A yield above 8% is unusually high: check whether the dividend is covered by earnings or cash flow before relying on it.';
  set('out',msg);
  ${done}
};
document.getElementById('go').click();
})();
</script>`,
    },
  ];
}
