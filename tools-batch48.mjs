/** Batch 48 — visa lookup for Indian ordinary passports. */

const done =
  "window.__toolCompleteFired=true;document.dispatchEvent(new CustomEvent('tool:complete'));";

/** Short-stay tourist snapshot, Nov 2026. Confirm with the destination embassy before booking. */
const ROWS = [
  { c: "Nepal", r: "Asia", t: "free", s: "Unlimited", n: "Passport or voter ID. Live and work under the 1950 treaty.", a: "kathmandu" },
  { c: "Bhutan", r: "Asia", t: "free", s: "Permit + levy", n: "Passport or voter ID. Permit and SDF beyond border towns.", a: "thimphu" },
  { c: "Maldives", r: "Asia", t: "free", s: "90 days", n: "Visa-free for tourism.", a: "male" },
  { c: "Thailand", r: "Asia", t: "free", s: "30 days", n: "Visa-free + TDAC before arrival. Cut from 60 days on 15 Sep 2026.", a: "bangkok phuket" },
  { c: "Malaysia", r: "Asia", t: "free", s: "30 days", n: "Visa-free + MDAC until 31 Dec 2026, then visa expected.", a: "kuala lumpur kl" },
  { c: "Philippines", r: "Asia", t: "free", s: "14 days", n: "Tourism only. 30 days if you hold a valid US, UK, Schengen, AU, CA, JP, or SG visa.", a: "manila" },
  { c: "Kazakhstan", r: "Asia", t: "free", s: "14 days", n: "Visa-free short stay.", a: "almaty astana" },
  { c: "Macao", r: "Asia", t: "free", s: "30 days", n: "Visa-free for tourism.", a: "macau china" },
  { c: "Qatar", r: "Middle East", t: "free", s: "30 days", n: "Return ticket plus hotel booked via Discover Qatar (min. 2 nights).", a: "doha" },
  { c: "Mauritius", r: "Africa", t: "free", s: "90 days", n: "Visa-free; stay granted at immigration.", a: "" },
  { c: "Fiji", r: "Oceania", t: "free", s: "4 months", n: "Visitor permit on arrival.", a: "" },
  { c: "Indonesia", r: "Asia", t: "voa", s: "30 days", n: "Visa on arrival or e-VOA, about IDR 500,000. Bali levy extra.", a: "bali jakarta" },
  { c: "Cambodia", r: "Asia", t: "voa", s: "30 days", n: "Visa on arrival or eVisa (~USD 30).", a: "phnom penh siem reap" },
  { c: "Laos", r: "Asia", t: "voa", s: "30 days", n: "Visa on arrival or eVisa at listed airports and borders.", a: "vientiane luang prabang" },
  { c: "Myanmar", r: "Asia", t: "voa", s: "28–30 days", n: "eVisa or VOA at Yangon, Nay Pyi Taw, Mandalay airports.", a: "burma yangon" },
  { c: "Jordan", r: "Middle East", t: "voa", s: "30 days", n: "Visa on arrival or eVisa. Jordan Pass can waive the fee.", a: "amman petra" },
  { c: "Rwanda", r: "Africa", t: "voa", s: "30 days", n: "Arrival visa fee waived for Indian nationals.", a: "kigali" },
  { c: "Hong Kong", r: "Asia", t: "evisa", s: "14 days", n: "Free pre-arrival registration (PAR) online before you fly.", a: "hongkong china" },
  { c: "Sri Lanka", r: "Asia", t: "evisa", s: "30 days", n: "Free ETA online before travel.", a: "colombo" },
  { c: "Vietnam", r: "Asia", t: "evisa", s: "90 days", n: "Multiple-entry eVisa.", a: "hanoi ho chi minh saigon" },
  { c: "Japan", r: "Asia", t: "evisa", s: "Short tourism", n: "Single-entry eVisa via VFS in India.", a: "tokyo osaka" },
  { c: "Kenya", r: "Africa", t: "evisa", s: "90 days", n: "eTA (~USD 32.50). Apply at least 3 days ahead.", a: "nairobi" },
  { c: "South Africa", r: "Africa", t: "evisa", s: "90 days", n: "Electronic travel authorisation at listed airports.", a: "cape town johannesburg" },
  { c: "Seychelles", r: "Africa", t: "evisa", s: "3 months", n: "Electronic Border System (~EUR 10) plus hotel bookings.", a: "" },
  { c: "Egypt", r: "Africa", t: "evisa", s: "30 days", n: "eVisa. VOA possible for GCC residents or some tour groups.", a: "cairo" },
  { c: "Israel", r: "Middle East", t: "evisa", s: "90 days", n: "eVisa for Indian residents (from Jan 2025).", a: "tel aviv" },
  { c: "Russia", r: "Europe", t: "evisa", s: "30 days", n: "Apply online 40 to 4 days before entry.", a: "moscow" },
  { c: "Georgia", r: "Europe", t: "evisa", s: "30 days", n: "90 days visa-free if you hold a valid US, UK, Schengen, or similar visa.", a: "tbilisi" },
  { c: "Uzbekistan", r: "Asia", t: "evisa", s: "30 days", n: "eVisa. Visa-free access was announced in 2026—confirm before travel.", a: "tashkent" },
  { c: "Australia", r: "Oceania", t: "evisa", s: "Visitor 600", n: "Apply online (e600). Transit visa also required.", a: "sydney melbourne" },
  { c: "United Arab Emirates", r: "Middle East", t: "cond", s: "14-day VOA or pre-visa", n: "14-day VOA if you hold a valid US/UK/EU visa or listed residence (SG, JP, KR, AU, NZ, CA). Else airline or sponsor visa.", a: "uae dubai abu dhabi" },
  { c: "Saudi Arabia", r: "Middle East", t: "cond", s: "Up to 90 days", n: "eVisa, or VOA if you hold a used US, UK, or Schengen visa.", a: "riyadh jeddah mecca" },
  { c: "Oman", r: "Middle East", t: "cond", s: "14 days", n: "VOA if you hold a valid AU, CA, JP, UK, US, or Schengen visa.", a: "muscat" },
  { c: "Bahrain", r: "Middle East", t: "cond", s: "14 days", n: "eVisa, or VOA with a valid US, UK, Schengen, or UAE visa.", a: "manama" },
  { c: "Turkey", r: "Europe", t: "cond", s: "30 days", n: "Conditional eVisa only with a valid US, UK, Schengen, or Ireland visa.", a: "turkiye istanbul" },
  { c: "Taiwan", r: "Asia", t: "cond", s: "14 days", n: "Free TAC if you hold (or held) AU, CA, JP, NZ, Schengen, UK, or US visa.", a: "taipei" },
  { c: "Mexico", r: "Americas", t: "cond", s: "Tourism", n: "Visa required unless you hold a valid US, UK, Canada, Japan, or Schengen visa.", a: "" },
  { c: "Singapore", r: "Asia", t: "visa", s: "As granted", n: "Visa plus SG Arrival Card. 96-hour visa-free transit possible with a valid US/UK/AU/CA/JP visa.", a: "" },
  { c: "China", r: "Asia", t: "visa", s: "As granted", n: "Visa required. Limited 24-hour airport transit.", a: "beijing shanghai" },
  { c: "South Korea", r: "Asia", t: "visa", s: "As granted", n: "Visa required. Short tourist visa possible when transiting with US/AU/CA/NZ/Schengen visa.", a: "seoul korea" },
  { c: "Kuwait", r: "Middle East", t: "visa", s: "As granted", n: "eVisa possible if you hold UK, US, or Schengen visa.", a: "" },
  { c: "United Kingdom", r: "Europe", t: "visa", s: "Visitor", n: "Apply for a visitor visa (issued as eVisa). Transit visa usually required.", a: "uk britain england london" },
  { c: "France", r: "Europe", t: "visa", s: "90/180 days", n: "Schengen Type C visa. Airport transit visa not required as of Apr 2026.", a: "schengen eu paris" },
  { c: "Germany", r: "Europe", t: "visa", s: "90/180 days", n: "Schengen Type C visa. Airport transit visa not required as of Jun 2026.", a: "schengen eu berlin" },
  { c: "Italy", r: "Europe", t: "visa", s: "90/180 days", n: "Schengen Type C visa. Airport transit visa not required.", a: "schengen eu rome" },
  { c: "Spain", r: "Europe", t: "visa", s: "90/180 days", n: "Schengen Type C visa. Airport transit visa not required as of Mar 2026.", a: "schengen eu barcelona madrid" },
  { c: "Netherlands", r: "Europe", t: "visa", s: "90/180 days", n: "Schengen Type C visa. Airport transit visa not required.", a: "schengen eu amsterdam" },
  { c: "Switzerland", r: "Europe", t: "visa", s: "90/180 days", n: "Schengen Type C visa. Airport transit visa not required.", a: "schengen eu zurich" },
  { c: "United States", r: "Americas", t: "visa", s: "As granted", n: "B1/B2 visa interview. Transit visa also required.", a: "usa america us" },
  { c: "Canada", r: "Americas", t: "visa", s: "As granted", n: "Visitor visa. Transit visa required. US green-card holders follow a different path.", a: "" },
  { c: "Brazil", r: "Americas", t: "visa", s: "As granted", n: "Visa required in advance.", a: "" },
  { c: "New Zealand", r: "Oceania", t: "visa", s: "As granted", n: "Visitor visa required.", a: "nz auckland" },
];

const KIND_LABEL = {
  free: "Visa-free",
  voa: "Visa on arrival",
  evisa: "eVisa / eTA",
  cond: "Conditional",
  visa: "Visa required",
};

export function batch48Tools(ad) {
  return [
    {
      path: "/visa-requirements-india.html",
      file: "visa-requirements-india.html",
      category: "india",
      title: "Visa Requirements for Indian Passport — Visa-Free, VOA & eVisa 2026",
      desc: "Look up tourist visa rules for Indian ordinary passports: visa-free, visa on arrival, eVisa, and embassy visa for popular countries. Snapshot as of November 2026.",
      card: "Visa requirements (India)",
      cardDesc: "Visa-free, VOA & eVisa lookup.",
      body: `<h1>Visa requirements for Indian passport</h1>
<p class="prose" style="font-size:0.9rem">Short-stay tourist snapshot for <strong>ordinary Indian passports</strong> as of November 2026. Not official advice—confirm with the destination embassy or MEA before you book. Malaysia’s visa-free window currently ends 31 Dec 2026.</p>
${ad}
<div class="tool-panel" data-share-calc>
<label for="q">Destination</label>
<input id="q" type="search" placeholder="Thailand, USA, Dubai, Schengen" autocomplete="off" />
<label for="kind">Type</label>
<select id="kind">
<option value="all">All types</option>
<option value="free">Visa-free</option>
<option value="voa">Visa on arrival</option>
<option value="evisa">eVisa / eTA</option>
<option value="cond">Conditional</option>
<option value="visa">Visa required</option>
</select>
<button type="button" class="primary" id="go">Look up</button>
<div id="out" class="prose" style="margin-top:12px"></div>
<div id="list"></div>
</div>
<script>
const ROWS=${JSON.stringify(ROWS)};
const KIND=${JSON.stringify(KIND_LABEL)};
function esc(s){
  return String(s).replace(/[&<>"]/g, ch => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[ch]));
}
function hay(row){
  return (row.c+' '+row.r+' '+(row.a||'')+' '+KIND[row.t]+' '+row.n).toLowerCase();
}
function filterRows(){
  const q=document.getElementById('q').value.trim().toLowerCase();
  const kind=document.getElementById('kind').value;
  return ROWS.filter(row => {
    if(kind!=='all' && row.t!==kind) return false;
    if(!q) return true;
    return hay(row).includes(q);
  });
}
function draw(){
  const rows=filterRows();
  const q=document.getElementById('q').value.trim();
  const out=document.getElementById('out');
  const list=document.getElementById('list');
  if(!rows.length){
    out.innerHTML='<p class="error">No destination matched. Try a country name such as Thailand or USA.</p>';
    list.innerHTML='';
    ${done}
    return;
  }
  const hit=rows.length===1?rows[0]:rows.find(r => r.c.toLowerCase()===q.toLowerCase());
  if(hit){
    out.innerHTML='<p class="ok"><strong>'+esc(hit.c)+' — '+esc(KIND[hit.t])+'</strong> · stay '+esc(hit.s)+'</p><p style="font-size:0.9rem">'+esc(hit.n)+'</p>';
  } else {
    out.innerHTML='<p><strong>'+rows.length+' destinations</strong> match this filter.</p>';
  }
  let html='<table aria-label="Visa requirements for Indian passport"><thead><tr><th>Country</th><th>Type</th><th>Stay</th><th>Notes</th></tr></thead><tbody>';
  for(const row of rows){
    html+='<tr data-c="'+esc(row.c)+'" style="cursor:pointer"><td>'+esc(row.c)+'</td><td>'+esc(KIND[row.t])+'</td><td>'+esc(row.s)+'</td><td style="white-space:normal;max-width:280px">'+esc(row.n)+'</td></tr>';
  }
  html+='</tbody></table>';
  list.innerHTML=html;
  list.querySelectorAll('tr[data-c]').forEach(tr=>{
    tr.onclick=()=>{
      document.getElementById('q').value=tr.getAttribute('data-c');
      draw();
    };
  });
  ${done}
}
document.getElementById('go').onclick=draw;
document.getElementById('q').addEventListener('input', draw);
document.getElementById('kind').addEventListener('change', draw);
draw();
</script>`,
    },
  ];
}
