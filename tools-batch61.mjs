/** Batch 61 — device tests (speaker, gamepad, mouse, touch screen, tone) and media tools (audio cutter, GIF maker, blur, rotate, collage), daily currency and metal prices.
 *  Messages sit in the page as hidden text ([data-k]), so translated pages show them in their own language. */

const LIB = String.raw`
const $=id=>document.getElementById(id);
const CDN='https://cdn.jsdelivr.net/npm/';
const T=(k,o)=>document.querySelector('[data-k="'+k+'"]').textContent.replace(/\{(\w+)\}/g,(m,x)=>o&&x in o?o[x]:m);
const kb=n=>n>=1048576?(n/1048576).toFixed(2)+' MB':n>=10240?Math.round(n/1024)+' KB':(n/1024).toFixed(1)+' KB';
function msg(t,c){ const s=$('status'); s.className='tool-feedback '+(c||''); s.textContent=t; }
function save(blob,name){ const a=document.createElement('a'); a.href=URL.createObjectURL(blob); a.download=name; document.body.appendChild(a); a.click(); a.remove(); setTimeout(()=>URL.revokeObjectURL(a.href),10000); }
function done(){ window.__toolCompleteFired=true; document.dispatchEvent(new CustomEvent('tool:complete')); }
function toBlob(c,type,q){ return new Promise((res,rej)=>c.toBlob(b=>b?res(b):rej(new Error('blob')),type,q)); }
function loadImg(f){ return new Promise((res,rej)=>{ const u=URL.createObjectURL(f), i=new Image(); i.onload=()=>{ URL.revokeObjectURL(u); res(i); }; i.onerror=()=>{ URL.revokeObjectURL(u); rej(new Error('image')); }; i.src=u; }); }
const stem=f=>f.name.replace(/[.][^.]+$/,'')||'file';
`;
/** Daily reference rates (USD base). Second address is the source's own fallback. */
const RATES = String.raw`
const CODES='AED AFN ALL AMD AOA ARS AUD AWG AZN BAM BBD BDT BHD BIF BMD BND BOB BRL BSD BTN BWP BYN BZD CAD CDF CHF CLP CNY COP CRC CUP CVE CZK DJF DKK DOP DZD EGP ERN ETB EUR FJD GBP GEL GHS GIP GMD GNF GTQ GYD HKD HNL HTG HUF IDR ILS INR IQD IRR ISK JMD JOD JPY KES KGS KHR KMF KRW KWD KYD KZT LAK LBP LKR LRD LSL LYD MAD MDL MGA MKD MMK MNT MOP MRU MUR MVR MWK MXN MYR MZN NAD NGN NIO NOK NPR NZD OMR PAB PEN PGK PHP PKR PLN PYG QAR RON RSD RUB RWF SAR SBD SCR SDG SEK SGD SOS SRD SSP STN SYP SZL THB TJS TMT TND TOP TRY TTD TWD TZS UAH UGX USD UYU UZS VES VND VUV WST XAF XCD XOF XPF YER ZAR ZMW'.split(' ');
const LANG=document.documentElement.lang||'en';
const REGION={IN:'INR',ID:'IDR',JP:'JPY',KR:'KRW',BR:'BRL',CN:'CNY',TW:'TWD',HK:'HKD',RU:'RUB',TR:'TRY',VN:'VND',BD:'BDT',PK:'PKR',LK:'LKR',NP:'NPR',GB:'GBP',AU:'AUD',CA:'CAD',NZ:'NZD',SG:'SGD',MY:'MYR',PH:'PHP',TH:'THB',AE:'AED',SA:'SAR',QA:'QAR',KW:'KWD',EG:'EGP',MA:'MAD',DZ:'DZD',NG:'NGN',KE:'KES',GH:'GHS',ZA:'ZAR',MX:'MXN',AR:'ARS',CO:'COP',CL:'CLP',PE:'PEN',CH:'CHF',PL:'PLN',UA:'UAH',KZ:'KZT',SE:'SEK',NO:'NOK',DK:'DKK',US:'USD'}, HOME={hi:'INR',bn:'BDT',id:'IDR',ja:'JPY',ko:'KRW',pt:'BRL',ru:'RUB',tr:'TRY',vi:'VND',zh:'CNY',de:'EUR',fr:'EUR',es:'EUR',ar:'EGP'};
async function rates(){ for(const u of [CDN+'@fawazahmed0/currency-api@latest/v1/currencies/usd.min.json','https://latest.currency-api.pages.dev/v1/currencies/usd.min.json']){ try{ const r=await fetch(u,{cache:'no-cache'}); if(!r.ok) continue; const d=await r.json(), o={}; Object.entries(d.usd).forEach(([k,v])=>{ if(v>0) o[k.toUpperCase()]=v; }); o.USD=1; if(!o.EUR) continue; return {rates:o,day:new Date(d.date+'T12:00:00Z').toLocaleDateString(LANG,{day:'numeric',month:'long',year:'numeric',timeZone:'UTC'})}; }catch(e){} } throw new Error('rates'); }
function fill(sel,R){ let n=null; try{ n=new Intl.DisplayNames([LANG],{type:'currency'}); }catch(e){} sel.replaceChildren(...CODES.filter(c=>R[c]).map(c=>{ let t=c; try{ t=n?n.of(c):c; }catch(e){} return new Option(t===c?c:c+' – '+t,c); })); }
function local(R){ const n=(navigator.language||'').split('-'), g=REGION[(n[n.length-1]||'').toUpperCase()], h=HOME[LANG.slice(0,2)], c=(!h||n[0]===LANG.slice(0,2)?g||h:h)||'USD'; return R[c]?c:'USD'; }
function money(v,c,fine){ const s=Math.abs(v); return v.toLocaleString(LANG,{minimumFractionDigits:!fine&&s>=1&&Math.abs(v-Math.round(v))>.004?2:0,maximumFractionDigits:fine?(s<.01?8:s<1?6:4):(s&&s<1?4:2)})+' '+c; }
`;
const texts = (o) => `<div hidden>${Object.entries(o).map(([k, v]) => `<p data-k="${k}">${v}</p>`).join("")}</div>`;
const run = (js) => `<script type="module">\n${LIB}${js}</script>`;
const status = '<p id="status" class="tool-feedback" role="status" aria-live="polite"></p>';
const stat = (id, label, v = "0") => `<div class="stat"><strong id="${id}">${v}</strong>${label}</div>`;
const BADIMG = "This image could not be opened. Try a JPG or PNG file.";

export function batch61Tools(ad) {
  return [
    {
      path: "/speaker-test.html", file: "speaker-test.html", category: "tests",
      title: "Speaker Test — Left and Right Sound Check Online",
      desc: "Test your speakers or headphones online. Play a sound on the left, the right or both sides, and run a sweep from low to high tones. Free, no app needed.",
      card: "Speaker test", cardDesc: "Left, right and bass sound check.",
      body: String.raw`<h1>Speaker test</h1>${ad}
<div class="tool-panel" data-no-live>
<p class="tool-hint">Turn the volume down first, then raise it slowly.</p>
<div class="two-col">
<div class="stat" id="boxL"><strong>L</strong>Left</div>
<div class="stat" id="boxR"><strong>R</strong>Right</div>
</div>
<div class="row"><button type="button" class="primary" id="left">Play left</button><button type="button" class="primary" id="right">Play right</button><button type="button" class="primary" id="both">Play both</button></div>
<div class="row"><button type="button" class="btn-link" id="auto">Left, then right</button><button type="button" class="btn-link" id="bass">Bass test</button><button type="button" class="btn-link" id="sweep">Low to high sweep</button><button type="button" class="btn-link" id="stop">Stop</button></div>
<label for="vol">Volume</label><input id="vol" type="range" min="1" max="100" value="30" />
${status}
${texts({ l: "Playing on the left. You should hear it only on the left side.", r: "Playing on the right. You should hear it only on the right side.", b: "Playing on both sides.", bass: "Bass: {n} Hz", sweep: "Sweep: {n} Hz", end: "Finished. If you missed a sound, read the tips below.", none: "Your browser cannot play this test." })}
</div>
${run(String.raw`
let ctx=null, live=[], timer=0, raf=0;
function lit(l,r){ $('boxL').style.outline=l?'3px solid var(--brand)':''; $('boxR').style.outline=r?'3px solid var(--brand)':''; }
function stop(){ clearTimeout(timer); cancelAnimationFrame(raf); live.forEach(o=>{ try{ o.gain.gain.cancelScheduledValues(0); o.gain.gain.setTargetAtTime(0,ctx.currentTime,.015); o.osc.stop(ctx.currentTime+.1); }catch(e){} }); live=[]; lit(0,0); }
function tone(pan,from,to,sec){ const A=window.AudioContext||window.webkitAudioContext; if(!A){ msg(T('none'),'error'); return null; } ctx=ctx||new A(); ctx.resume(); const osc=ctx.createOscillator(), gain=ctx.createGain(), p=ctx.createStereoPanner(), t=ctx.currentTime; osc.frequency.setValueAtTime(from,t); if(to!==from) osc.frequency.exponentialRampToValueAtTime(to,t+sec); p.pan.value=pan; gain.gain.setValueAtTime(0,t); gain.gain.linearRampToValueAtTime(($('vol').value/100)**2,t+.04); osc.connect(gain).connect(p).connect(ctx.destination); osc.start(); live.push({osc,gain}); return t; }
function side(k,sec,next){ stop(); const pan=k==='l'?-1:k==='r'?1:0; if(tone(pan,440,440,sec)===null) return; lit(k!=='r',k!=='l'); msg(T(k)); timer=setTimeout(()=>{ stop(); if(next) next(); else { msg(T('end'),'ok'); done(); } },sec*1000); }
function glide(k,from,to,sec){ stop(); const t=tone(0,from,to,sec); if(t===null) return; lit(1,1); (function show(){ const x=Math.min(1,(ctx.currentTime-t)/sec); msg(T(k,{n:Math.round(from*(to/from)**x)})); if(x<1) raf=requestAnimationFrame(show); })(); timer=setTimeout(()=>{ stop(); msg(T('end'),'ok'); done(); },sec*1000); }
$('left').onclick=()=>side('l',2); $('right').onclick=()=>side('r',2); $('both').onclick=()=>side('b',2); $('auto').onclick=()=>side('l',1.5,()=>side('r',1.5));
$('bass').onclick=()=>glide('bass',120,25,8); $('sweep').onclick=()=>glide('sweep',30,16000,14); $('stop').onclick=()=>{ stop(); msg(''); };
$('vol').oninput=()=>live.forEach(o=>o.gain.gain.setTargetAtTime(($('vol').value/100)**2,ctx.currentTime,.03));
`)}`,
    },
    {
      path: "/gamepad-tester.html", file: "gamepad-tester.html", category: "tests",
      title: "Gamepad Tester — Controller Buttons and Stick Drift",
      desc: "Test a PS5, PS4, Xbox, Switch or USB controller in your browser. See every button and trigger, check the sticks for drift and try the vibration. Free.",
      card: "Gamepad tester", cardDesc: "Buttons, triggers and stick drift.",
      body: String.raw`<h1>Gamepad tester</h1>${ad}
<div class="tool-panel" data-no-live>
${status}
<label for="pick">Controller</label><select id="pick" disabled></select>
<div class="two-col"><div><canvas id="s0" width="220" height="220" style="width:100%;max-width:180px" aria-label="Left stick"></canvas><p id="d0" class="tool-hint"></p></div><div><canvas id="s1" width="220" height="220" style="width:100%;max-width:180px" aria-label="Right stick"></canvas><p id="d1" class="tool-hint"></p></div></div>
<div class="stats" id="btns" style="grid-template-columns:repeat(auto-fill,minmax(64px,1fr))"></div>
<div class="row"><button type="button" class="primary" id="drift" disabled>Check stick drift</button><button type="button" class="btn-link" id="rumble" disabled>Test vibration</button></div>
${texts({ wait: "Connect your controller by USB or Bluetooth and press any button on it.", on: "Connected: {n}. Press each button and move both sticks.", off: "The controller was disconnected.", none: "Your browser cannot read game controllers. Try Chrome, Edge or Firefox on a computer.", rest: "Let go of both sticks. Measuring for 3 seconds…", good: "No clear drift: {a}% on the left stick and {b}% on the right stick.", bad: "Possible drift: {a}% on the left stick and {b}% on the right stick. A game needs a dead zone larger than this.", novib: "This browser or controller does not support the vibration test.", stick: "X {x} · Y {y}" })}
</div>
${run(String.raw`
const NAMES=['A / ✕','B / ○','X / □','Y / △','LB / L1','RB / R1','LT / L2','RT / R2','Back','Start','L3','R3','↑','↓','←','→','Home']; let known='', shown=0, meas=null;
const list=()=>[...(navigator.getGamepads?navigator.getGamepads():[])].filter(Boolean);
function stick(i,x,y){ const c=$('s'+i), g=c.getContext('2d'); g.clearRect(0,0,220,220); g.strokeStyle='#8aa'; g.lineWidth=2; g.beginPath(); g.arc(110,110,100,0,7); g.moveTo(10,110); g.lineTo(210,110); g.moveTo(110,10); g.lineTo(110,210); g.stroke(); g.fillStyle='#0f9f8f'; g.beginPath(); g.arc(110+x*100,110+y*100,11,0,7); g.fill(); $('d'+i).textContent=T('stick',{x:x.toFixed(3),y:y.toFixed(3)}); }
function build(p){ $('btns').replaceChildren(...p.buttons.map((b,i)=>{ const d=document.createElement('div'), s=document.createElement('strong'); d.className='stat'; s.textContent='0'; d.append(s,p.mapping==='standard'&&NAMES[i]||String(i+1)); return d; })); shown=p.buttons.length; }
function tick(){ const all=list(), key=all.map(p=>p.index+p.id).join('|'); if(key!==known){ const had=known; known=key; const old=$('pick').value; $('pick').replaceChildren(...all.map(p=>new Option(p.id.replace(/\s*\(.*?(Vendor|STANDARD).*$/i,'')||'Gamepad '+(p.index+1),p.index))); if(all.some(p=>String(p.index)===old)) $('pick').value=old; $('pick').disabled=$('drift').disabled=$('rumble').disabled=!all.length; shown=0; if(all.length){ msg(T('on',{n:$('pick').selectedOptions[0].text}),'ok'); done(); } else { $('btns').replaceChildren(); meas=null; msg(T(had?'off':'wait')); } }
  const p=all.find(q=>String(q.index)===$('pick').value); if(p){ if(shown!==p.buttons.length) build(p); p.buttons.forEach((b,i)=>{ const d=$('btns').children[i]; d.firstChild.textContent=b.value.toFixed(b.value%1?2:0); d.style.outline=b.pressed||b.value>.05?'3px solid var(--brand)':''; if(b.pressed) d.dataset.seen=1; d.style.opacity=d.dataset.seen?1:.6; }); const a=p.axes; stick(0,a[0]||0,a[1]||0); stick(1,a[2]||0,a[3]||0);
    if(meas){ meas.a=Math.max(meas.a,Math.hypot(a[0]||0,a[1]||0)); meas.b=Math.max(meas.b,Math.hypot(a[2]||0,a[3]||0)); if(performance.now()>meas.end){ const v={a:(meas.a*100).toFixed(1),b:(meas.b*100).toFixed(1)}; msg(T(Math.max(meas.a,meas.b)>.08?'bad':'good',v),Math.max(meas.a,meas.b)>.08?'error':'ok'); meas=null; } } } requestAnimationFrame(tick); }
$('pick').onchange=()=>{ shown=0; }; $('drift').onclick=()=>{ meas={a:0,b:0,end:performance.now()+3000}; msg(T('rest')); };
$('rumble').onclick=async()=>{ const p=list().find(q=>String(q.index)===$('pick').value), v=p&&p.vibrationActuator; try{ if(!v) throw 0; await v.playEffect('dual-rumble',{duration:800,strongMagnitude:1,weakMagnitude:1}); }catch(e){ msg(T('novib'),'error'); } };
stick(0,0,0); stick(1,0,0); if(!navigator.getGamepads) msg(T('none'),'error'); else { msg(T('wait')); tick(); }
`)}`,
    },
    {
      path: "/mouse-test.html", file: "mouse-test.html", category: "tests",
      title: "Mouse Test — Buttons, Scroll Wheel and Double Click",
      desc: "Test your mouse online. Check the left, right, middle and side buttons and the scroll wheel, and find out if one click is counted as a double click.",
      card: "Mouse test", cardDesc: "Buttons, wheel and double-click fault.",
      body: String.raw`<h1>Mouse test</h1>${ad}
<div class="tool-panel" data-no-live>
<div id="area" tabindex="0" style="min-height:190px;border:2px dashed var(--brand);border-radius:12px;display:flex;align-items:center;justify-content:center;text-align:center;padding:16px;user-select:none;touch-action:none">Press every mouse button and turn the wheel inside this box</div>
<div class="stats" style="margin-top:12px">
${stat("b0", "Left")}${stat("b1", "Middle (wheel)")}${stat("b2", "Right")}${stat("b3", "Side: back")}${stat("b4", "Side: forward")}${stat("up", "Scroll up")}${stat("down", "Scroll down")}${stat("gap", "Shortest gap (ms)", "—")}${stat("rate", "Mouse reports per second", "—")}
</div>
<label for="limit">Count as a fault if two clicks are closer than (ms)</label><input id="limit" type="number" min="20" max="200" value="80" />
<div class="row"><button type="button" class="primary" id="reset">Start again</button></div>
${status}
${texts({ start: "Click slowly, about once per second, to look for a double-click fault.", ok: "No double-click fault so far.", bad: "Possible fault: {n} clicks came within {m} ms of the click before.", all: "The left, right and middle buttons and the wheel all work." })}
</div>
${run(String.raw`
const area=$('area'), v={}; let last={}, bad=0, gap=Infinity, moves=[], best=0;
function reset(){ ['b0','b1','b2','b3','b4','up','down'].forEach(k=>{ v[k]=0; $(k).textContent='0'; $(k).parentElement.style.outline=''; }); last={}; bad=0; gap=Infinity; moves=[]; best=0; $('gap').textContent=$('rate').textContent='—'; msg(T('start')); }
function add(k){ v[k]++; $(k).textContent=v[k]; $(k).parentElement.style.outline='2px solid var(--brand)'; }
function tell(){ const lim=Math.min(200,Math.max(20,+$('limit').value||80)); if(bad) return msg(T('bad',{n:bad,m:lim}),'error'); if(v.b0&&v.b1&&v.b2&&(v.up||v.down)){ msg(T('all')+' '+T('ok'),'ok'); done(); } else if(v.b0+v.b1+v.b2>4) msg(T('ok'),'ok'); }
area.addEventListener('mousedown',e=>{ e.preventDefault(); area.focus({preventScroll:true}); if(e.button>4) return; add('b'+e.button); const d=e.timeStamp-(last[e.button]??-1e9); last[e.button]=e.timeStamp; if(d<gap){ gap=d; if(d<5000) $('gap').textContent=Math.round(d); } if(d<Math.min(200,Math.max(20,+$('limit').value||80))) bad++; tell(); });
['mouseup','auxclick','click'].forEach(t=>area.addEventListener(t,e=>{ if(e.button) e.preventDefault(); })); area.addEventListener('contextmenu',e=>e.preventDefault());
area.addEventListener('wheel',e=>{ e.preventDefault(); if(e.deltaY) add(e.deltaY<0?'up':'down'); tell(); },{passive:false});
area.addEventListener('pointermove',e=>{ if(e.pointerType!=='mouse') return; const ev=e.getCoalescedEvents?e.getCoalescedEvents():[e], now=performance.now(); moves.push([now,Math.max(1,ev.length)]); while(moves[0][0]<now-500) moves.shift(); if(now-moves[0][0]>350){ const r=moves.slice(1).reduce((a,m)=>a+m[1],0)/(now-moves[0][0])*1000; if(r>best){ best=r; $('rate').textContent=Math.round(r); } } });
$('reset').onclick=reset; reset();
`)}`,
    },
    {
      path: "/touch-screen-test.html", file: "touch-screen-test.html", category: "tests",
      title: "Touch Screen Test — Find Dead Zones on Your Phone",
      desc: "Test the touch screen of a phone or tablet. Colour every square with your finger to find dead zones, and see how many fingers the screen can follow at once.",
      card: "Touch screen test", cardDesc: "Find dead zones, count fingers.",
      body: String.raw`<h1>Touch screen test</h1>${ad}
<div class="tool-panel" data-no-live>
<p class="tool-hint">Open the full screen and slide a finger over every square. A square that stays empty may be a dead zone.</p>
<div id="stage" style="background:#fff;touch-action:none;user-select:none;-webkit-user-select:none"><canvas id="cv" style="display:block;width:100%;height:320px;border:1px solid var(--line);touch-action:none" aria-label="Touch area"></canvas></div>
<div class="stats" style="margin-top:12px">${stat("pct", "Covered", "0%")}${stat("now", "Fingers now")}${stat("max", "Most fingers at once")}</div>
<div class="row"><button type="button" class="primary" id="full">Open full screen</button><button type="button" class="btn-link" id="clear">Clear</button></div>
${status}
${texts({ all: "Every square reacted. No dead zone was found.", part: "{n} squares have not reacted yet.", tip: "Press the back button or Esc to leave the full screen." })}
</div>
${run(String.raw`
const cv=$('cv'), g=cv.getContext('2d'), C=34, on=new Map(); let cols=1, rows=1, hit=new Set(), most=0, W=0, H=0;
function size(){ const r=cv.getBoundingClientRect(), k=devicePixelRatio||1; if(Math.round(r.width)===W&&Math.round(r.height)===H) return; W=Math.round(r.width); H=Math.round(r.height); cv.width=W*k; cv.height=H*k; g.setTransform(k,0,0,k,0,0); cols=Math.max(1,Math.round(W/C)); rows=Math.max(1,Math.round(H/C)); hit=new Set(); draw(); }
function draw(){ const w=W/cols, h=H/rows; g.fillStyle='#fff'; g.fillRect(0,0,W,H); g.fillStyle='#19b5a5'; hit.forEach(i=>g.fillRect((i%cols)*w,Math.floor(i/cols)*h,w,h)); g.strokeStyle='#cfdcda'; g.lineWidth=1; g.beginPath(); for(let i=1;i<cols;i++){ g.moveTo(i*w,0); g.lineTo(i*w,H); } for(let i=1;i<rows;i++){ g.moveTo(0,i*h); g.lineTo(W,i*h); } g.stroke(); g.fillStyle='rgba(20,50,160,.55)'; on.forEach(p=>{ g.beginPath(); g.arc(p[0],p[1],24,0,7); g.fill(); }); $('pct').textContent=Math.floor(hit.size/(cols*rows)*100)+'%'; $('now').textContent=on.size; $('max').textContent=most; }
function mark(a,b){ const n=Math.max(1,Math.ceil(Math.hypot(b[0]-a[0],b[1]-a[1])/8)); for(let i=0;i<=n;i++){ const x=a[0]+(b[0]-a[0])*i/n, y=a[1]+(b[1]-a[1])*i/n; if(x>=0&&y>=0&&x<W&&y<H) hit.add(Math.min(rows-1,Math.floor(y/H*rows))*cols+Math.min(cols-1,Math.floor(x/W*cols))); } }
const at=e=>{ const r=cv.getBoundingClientRect(); return [e.clientX-r.left,e.clientY-r.top]; };
function tell(){ const left=cols*rows-hit.size; if(!left){ msg(T('all'),'ok'); done(); } else if(hit.size) msg(T('part',{n:left})); }
cv.addEventListener('pointerdown',e=>{ e.preventDefault(); try{ cv.setPointerCapture(e.pointerId); }catch(x){} const p=at(e); on.set(e.pointerId,p); most=Math.max(most,on.size); mark(p,p); draw(); });
cv.addEventListener('pointermove',e=>{ if(!on.has(e.pointerId)) return; (e.getCoalescedEvents&&e.getCoalescedEvents().length?e.getCoalescedEvents():[e]).forEach(v=>{ const p=at(v); mark(on.get(e.pointerId),p); on.set(e.pointerId,p); }); draw(); });
['pointerup','pointercancel'].forEach(t=>cv.addEventListener(t,e=>{ on.delete(e.pointerId); draw(); tell(); }));
cv.addEventListener('contextmenu',e=>e.preventDefault()); cv.addEventListener('touchstart',e=>e.preventDefault(),{passive:false});
function big(b){ $('stage').style.cssText+=b?';position:fixed;inset:0;z-index:99999':';position:static;z-index:auto'; cv.style.height=b?'100%':'320px'; $('stage').style.height=b?'100%':'auto'; document.documentElement.style.overflow=b?'hidden':''; size(); }
$('full').onclick=async()=>{ msg(T('tip')); try{ await $('stage').requestFullscreen(); }catch(e){ history.pushState({t:1},''); big(true); } };
document.addEventListener('fullscreenchange',()=>big(!!document.fullscreenElement)); addEventListener('popstate',()=>big(false)); addEventListener('keydown',e=>{ if(e.key==='Escape') big(false); });
$('clear').onclick=()=>{ hit=new Set(); most=0; draw(); msg(''); }; addEventListener('resize',size); size();
`)}`,
    },
    {
      path: "/tone-generator.html", file: "tone-generator.html", category: "tests",
      title: "Online Tone Generator — Play Any Frequency in Hz",
      desc: "Play a pure tone from 1 to 20,000 Hz in your browser. Choose a sine, square, triangle or sawtooth wave, set the volume and side, and download it as WAV.",
      card: "Tone generator", cardDesc: "Play any frequency from 1 to 20,000 Hz.",
      body: String.raw`<h1>Tone generator</h1>${ad}
<div class="tool-panel" data-no-live>
<label for="hz">Frequency (Hz)</label><input id="hz" type="number" min="1" max="20000" step="any" value="440" />
<input id="slide" type="range" min="0" max="1000" value="600" aria-label="Frequency slider" />
<div class="row"><button type="button" class="btn-link" data-hz="100">100 Hz</button><button type="button" class="btn-link" data-hz="440">440 Hz</button><button type="button" class="btn-link" data-hz="1000">1 kHz</button><button type="button" class="btn-link" data-hz="8000">8 kHz</button><button type="button" class="btn-link" data-hz="15000">15 kHz</button></div>
<div class="two-col">
<div><label for="wave">Wave</label><select id="wave"><option value="sine">Sine</option><option value="square">Square</option><option value="triangle">Triangle</option><option value="sawtooth">Sawtooth</option></select></div>
<div><label for="pan">Side</label><select id="pan"><option value="0">Both</option><option value="-1">Left</option><option value="1">Right</option></select></div>
<div><label for="vol">Volume</label><input id="vol" type="range" min="1" max="100" value="25" /></div>
<div><label for="sec">Length of the download (seconds)</label><input id="sec" type="number" min="1" max="60" value="5" /></div>
</div>
<div class="row"><button type="button" class="primary" id="go">Play</button><button type="button" class="primary" id="stop" disabled>Stop</button><button type="button" class="btn-link" id="wav">Download WAV</button></div>
${status}
${texts({ play: "Playing {n} Hz.", bad: "Type a frequency from 1 to 20,000 Hz.", low: "Playing {n} Hz. Most small speakers cannot play such a low tone.", high: "Playing {n} Hz. Many adults cannot hear such a high tone.", saved: "Saved a WAV file." })}
</div>
${run(String.raw`
let ctx=null, osc=null, gain=null, pan=null; const LO=20, HI=20000, f=()=>+$('hz').value, okHz=()=>f()>=1&&f()<=20000, vol=()=>($('vol').value/100)**2;
const toSlide=()=>{ $('slide').value=Math.log(Math.max(LO,f())/LO)/Math.log(HI/LO)*1000; };
function tell(){ msg(T(f()<40?'low':f()>14000?'high':'play',{n:f().toLocaleString(document.documentElement.lang||'en',{maximumFractionDigits:2})})); }
function off(){ if(!osc) return; gain.gain.setTargetAtTime(0,ctx.currentTime,.015); osc.stop(ctx.currentTime+.12); osc=null; $('stop').disabled=true; $('go').disabled=false; }
$('go').onclick=()=>{ if(!okHz()) return msg(T('bad'),'error'); ctx=ctx||new (window.AudioContext||window.webkitAudioContext)(); ctx.resume(); osc=ctx.createOscillator(); gain=ctx.createGain(); pan=ctx.createStereoPanner(); osc.type=$('wave').value; osc.frequency.value=f(); pan.pan.value=+$('pan').value; gain.gain.value=0; gain.gain.setTargetAtTime(vol(),ctx.currentTime,.02); osc.connect(gain).connect(pan).connect(ctx.destination); osc.start(); $('go').disabled=true; $('stop').disabled=false; tell(); done(); };
$('stop').onclick=()=>{ off(); msg(''); };
function live(){ if(!okHz()){ if(osc) off(); return msg(T('bad'),'error'); } if(osc){ osc.frequency.setTargetAtTime(f(),ctx.currentTime,.01); tell(); } else msg(''); }
$('hz').oninput=()=>{ if(okHz()) toSlide(); live(); }; $('slide').oninput=()=>{ const v=LO*(HI/LO)**($('slide').value/1000); $('hz').value=v<100?v.toFixed(1):Math.round(v); live(); };
document.querySelectorAll('[data-hz]').forEach(b=>{ b.onclick=()=>{ $('hz').value=b.dataset.hz; toSlide(); live(); }; });
$('wave').onchange=()=>{ if(osc) osc.type=$('wave').value; }; $('pan').onchange=()=>{ if(osc) pan.pan.value=+$('pan').value; }; $('vol').oninput=()=>{ if(osc) gain.gain.setTargetAtTime(vol(),ctx.currentTime,.02); };
$('wav').onclick=async()=>{ if(!okHz()) return msg(T('bad'),'error'); const R=44100, s=Math.min(60,Math.max(1,+$('sec').value||5)), o=new OfflineAudioContext(2,R*s,R), a=o.createOscillator(), h=o.createGain(), p=o.createStereoPanner(); a.type=$('wave').value; a.frequency.value=f(); p.pan.value=+$('pan').value; h.gain.setValueAtTime(0,0); h.gain.linearRampToValueAtTime(.8,.01); h.gain.setValueAtTime(.8,s-.01); h.gain.linearRampToValueAtTime(0,s); a.connect(h).connect(p).connect(o.destination); a.start(); const b=await o.startRendering(), n=b.length, v=new DataView(new ArrayBuffer(44+n*4)), w=(q,t)=>[...t].forEach((c,i)=>v.setUint8(q+i,c.charCodeAt(0))); w(0,'RIFF'); v.setUint32(4,36+n*4,true); w(8,'WAVEfmt '); v.setUint32(16,16,true); v.setUint16(20,1,true); v.setUint16(22,2,true); v.setUint32(24,R,true); v.setUint32(28,R*4,true); v.setUint16(32,4,true); v.setUint16(34,16,true); w(36,'data'); v.setUint32(40,n*4,true); const l=b.getChannelData(0), r=b.getChannelData(1); for(let i=0;i<n;i++){ v.setInt16(44+i*4,Math.max(-1,Math.min(1,l[i]))*32767,true); v.setInt16(46+i*4,Math.max(-1,Math.min(1,r[i]))*32767,true); } save(new Blob([v],{type:'audio/wav'}),'tone-'+f()+'hz.wav'); msg(T('saved'),'ok'); done(); };
toSlide();
`)}`,
    },
    {
      path: "/audio-cutter.html", file: "audio-cutter.html", category: "productivity",
      title: "Audio Cutter — Trim MP3 Online and Make a Ringtone",
      desc: "Cut an MP3, WAV or M4A file in your browser. Drag the start and end on the waveform, add a fade and save the part as MP3 or WAV. Free, with no upload.",
      card: "Audio cutter", cardDesc: "Trim MP3s, add fades, make ringtones.",
      body: String.raw`<h1>Audio cutter</h1>${ad}
<div class="tool-panel" data-no-live>
<label for="file">Choose an audio file</label><input id="file" type="file" accept="audio/*,video/mp4,.mp3,.wav,.m4a,.ogg,.flac,.aac" />
<div id="edit" hidden>
<canvas id="wave" style="display:block;width:100%;height:130px;margin:12px 0;touch-action:none;cursor:ew-resize;border:1px solid var(--line)" aria-label="Waveform. Drag the edges of the selection."></canvas>
<div class="two-col">
<div><label for="a">Start (seconds)</label><input id="a" type="number" min="0" step="0.1" /></div>
<div><label for="b">End (seconds)</label><input id="b" type="number" min="0" step="0.1" /></div>
<div><label for="fi">Fade in (seconds)</label><input id="fi" type="number" min="0" max="20" step="0.5" value="0" /></div>
<div><label for="fo">Fade out (seconds)</label><input id="fo" type="number" min="0" max="20" step="0.5" value="0" /></div>
<div><label for="fmt">Save as</label><select id="fmt"><option value="mp3">MP3</option><option value="wav">WAV</option></select></div>
</div>
<div class="row"><button type="button" class="btn-link" id="play">Play selection</button><button type="button" class="btn-link" id="stop">Stop</button><button type="button" class="primary" id="go">Cut and download</button></div>
</div>
<div class="progress" id="prog" hidden><span id="bar"></span></div>
${status}
${texts({ load: "Reading the audio…", len: "Length: {n} seconds. Selected: {s} seconds.", bad: "This file could not be read as audio. Try MP3, WAV or M4A.", order: "The end must be later than the start.", work: "Creating the file…", ok: "Saved {s} seconds, {k}.", lib: "The MP3 encoder could not be loaded. Check your connection or save as WAV." })}
</div>
${run(String.raw`
let ctx=null, buf=null, file=null, peaks=[], A=0, B=0, node=null, grab='', turn=0; const cv=$('wave');
const num=(i,lo,hi)=>Math.min(hi,Math.max(lo,+$(i).value||0));
function tell(){ msg(T('len',{n:buf.duration.toFixed(1),s:(B-A).toFixed(1)})); }
function draw(){ if(!buf) return; const w=cv.width=Math.round(cv.clientWidth*2), h=cv.height=260, g=cv.getContext('2d'), n=peaks.length, x=t=>t/buf.duration*w; g.fillStyle='rgba(15,159,143,.14)'; g.fillRect(x(A),0,x(B)-x(A),h); for(let i=0;i<n;i++){ const t=i/n*buf.duration; g.fillStyle=t>=A&&t<=B?'#0f9f8f':'#a9bbb8'; const p=Math.max(2,peaks[i]*h*.94); g.fillRect(i/n*w,(h-p)/2,Math.max(1,w/n-.6),p); } g.fillStyle='#14507a'; g.fillRect(x(A)-3,0,6,h); g.fillRect(x(B)-3,0,6,h); }
function set(a,b,from){ A=Math.max(0,Math.min(a,buf.duration)); B=Math.max(0,Math.min(b,buf.duration)); if(from!=='a') $('a').value=A.toFixed(1); if(from!=='b') $('b').value=B.toFixed(1); draw(); if(B<=A) msg(T('order'),'error'); else tell(); }
function halt(){ if(node){ try{ node.stop(); }catch(e){} node=null; } }
$('file').onchange=async()=>{ const mine=++turn; halt(); file=$('file').files[0]; buf=null; $('edit').hidden=true; if(!file) return msg(''); msg(T('load')); try{ ctx=ctx||new (window.AudioContext||window.webkitAudioContext)(); const d=await ctx.decodeAudioData(await file.arrayBuffer()); if(mine!==turn) return; buf=d; const c=buf.getChannelData(0), n=Math.min(500,c.length), s=c.length/n; peaks=Array.from({length:n},(_,i)=>{ let m=0; const e=Math.floor((i+1)*s), q=Math.max(1,Math.floor(s/300)); for(let j=Math.floor(i*s);j<e;j+=q) m=Math.max(m,Math.abs(c[j])); return m; }); const top=Math.max(.01,...peaks); peaks=peaks.map(p=>p/top); $('edit').hidden=false; set(0,buf.duration); }catch(e){ if(mine===turn) msg(T('bad'),'error'); } };
$('a').oninput=()=>set(num('a',0,buf.duration),B,'a'); $('b').oninput=()=>set(A,num('b',0,buf.duration),'b');
const at=e=>{ const r=cv.getBoundingClientRect(); return Math.min(1,Math.max(0,(e.clientX-r.left)/r.width))*buf.duration; };
cv.addEventListener('pointerdown',e=>{ cv.setPointerCapture(e.pointerId); const t=at(e); grab=Math.abs(t-A)<=Math.abs(t-B)?'a':'b'; grab==='a'?set(t,B):set(A,t); });
cv.addEventListener('pointermove',e=>{ if(grab) grab==='a'?set(Math.min(at(e),B-.05),B):set(A,Math.max(at(e),A+.05)); }); ['pointerup','pointercancel'].forEach(t=>cv.addEventListener(t,()=>{ grab=''; }));
async function part(){ const sr=buf.sampleRate, ch=Math.min(2,buf.numberOfChannels), len=B-A, o=new OfflineAudioContext(ch,Math.max(1,Math.round(len*sr)),sr), s=o.createBufferSource(), g=o.createGain(), fi=num('fi',0,len), fo=num('fo',0,len-fi); s.buffer=buf; if(fi){ g.gain.setValueAtTime(0,0); g.gain.linearRampToValueAtTime(1,fi); } if(fo){ g.gain.setValueAtTime(1,len-fo); g.gain.linearRampToValueAtTime(0,len); } s.connect(g).connect(o.destination); s.start(0,A,len); return o.startRendering(); }
$('play').onclick=async()=>{ halt(); if(B<=A) return msg(T('order'),'error'); ctx.resume(); const p=await part(); halt(); node=ctx.createBufferSource(); node.buffer=p; node.connect(ctx.destination); node.start(); }; $('stop').onclick=halt;
const pcm=f=>{ const o=new Int16Array(f.length); for(let i=0;i<f.length;i++) o[i]=Math.max(-1,Math.min(1,f[i]))*32767; return o; };
function wav(p){ const ch=p.numberOfChannels, n=p.length, v=new DataView(new ArrayBuffer(44+n*ch*2)), w=(q,t)=>[...t].forEach((c,i)=>v.setUint8(q+i,c.charCodeAt(0))), R=p.sampleRate; w(0,'RIFF'); v.setUint32(4,36+n*ch*2,true); w(8,'WAVEfmt '); v.setUint32(16,16,true); v.setUint16(20,1,true); v.setUint16(22,ch,true); v.setUint32(24,R,true); v.setUint32(28,R*ch*2,true); v.setUint16(32,ch*2,true); v.setUint16(34,16,true); w(36,'data'); v.setUint32(40,n*ch*2,true); const d=Array.from({length:ch},(_,c)=>pcm(p.getChannelData(c))); for(let i=0,q=44;i<n;i++) for(let c=0;c<ch;c++,q+=2) v.setInt16(q,d[c][i],true); return new Blob([v],{type:'audio/wav'}); }
async function mp3(p){ let m; try{ m=await import(CDN+'@breezystack/lamejs@1.2.7/+esm'); }catch(e){ throw new Error('lib'); } const ch=p.numberOfChannels, enc=new m.Mp3Encoder(ch,p.sampleRate,192), l=pcm(p.getChannelData(0)), r=ch>1?pcm(p.getChannelData(1)):null, out=[]; for(let i=0,k=0;i<l.length;i+=1152,k++){ const b=r?enc.encodeBuffer(l.subarray(i,i+1152),r.subarray(i,i+1152)):enc.encodeBuffer(l.subarray(i,i+1152)); if(b.length) out.push(new Uint8Array(b)); if(k%400===0){ $('bar').style.width=Math.round(i/l.length*100)+'%'; await new Promise(q=>setTimeout(q)); } } const e=enc.flush(); if(e.length) out.push(new Uint8Array(e)); return new Blob(out,{type:'audio/mpeg'}); }
$('go').onclick=async()=>{ if(B<=A) return msg(T('order'),'error'); $('go').disabled=true; $('prog').hidden=false; $('bar').style.width='0%'; msg(T('work')); try{ let p=await part(); const f=$('fmt').value; if(f==='mp3'&&![48000,44100,32000,24000,22050,16000].includes(p.sampleRate)){ const o=new OfflineAudioContext(p.numberOfChannels,Math.ceil(p.duration*44100),44100), s=o.createBufferSource(); s.buffer=p; s.connect(o.destination); s.start(); p=await o.startRendering(); } const b=f==='mp3'?await mp3(p):wav(p); save(b,stem(file)+'-cut.'+f); msg(T('ok',{s:p.duration.toFixed(1),k:kb(b.size)}),'ok'); done(); }catch(e){ msg(T(e.message==='lib'?'lib':'bad'),'error'); } $('prog').hidden=true; $('go').disabled=false; };
addEventListener('resize',draw);
`)}`,
    },
    {
      path: "/gif-maker.html", file: "gif-maker.html", category: "design",
      title: "GIF Maker — Turn Photos or a Video into a GIF",
      desc: "Make an animated GIF from photos or from part of a video. Set the speed, the size and the length, preview it and download. No watermark and no upload.",
      card: "GIF maker", cardDesc: "Photos or video to animated GIF.",
      body: String.raw`<h1>GIF maker</h1>${ad}
<div class="tool-panel" data-no-live>
<label for="file">Choose two or more photos, or one video</label><input id="file" type="file" accept="image/*,video/*" multiple />
<div class="two-col">
<div><label for="w">Width (px)</label><input id="w" type="number" min="50" max="800" value="400" /></div>
<div data-for="photo"><label for="ms">Time per photo (seconds)</label><input id="ms" type="number" min="0.05" max="10" step="0.05" value="0.5" /></div>
<div data-for="video" hidden><label for="from">Start in the video (seconds)</label><input id="from" type="number" min="0" step="0.1" value="0" /></div>
<div data-for="video" hidden><label for="len">Length (seconds, up to 15)</label><input id="len" type="number" min="0.5" max="15" step="0.5" value="4" /></div>
<div data-for="video" hidden><label for="fps">Pictures per second</label><select id="fps"><option value="5">5</option><option value="10" selected>10</option><option value="15">15</option></select></div>
<div data-for="photo"><label for="order">Order</label><select id="order"><option value="name">By file name</option><option value="date">By date</option><option value="back">There and back</option></select></div>
</div>
<label><input type="checkbox" id="loop" checked /> Repeat forever</label>
<div class="row"><button type="button" class="primary" id="go" disabled>Make GIF</button><a class="btn-link" id="dl" download hidden>Download GIF</a></div>
<div class="progress" id="prog" hidden><span id="bar"></span></div>
${status}
<img id="out" alt="Your GIF" hidden style="max-width:100%;margin-top:12px" />
${texts({ photos: "{n} photos chosen.", video: "Video: {n} seconds.", few: "Choose at least two photos, or one video.", bad: "One of the files could not be opened. Try JPG, PNG or MP4.", work: "Making picture {i} of {n}…", ok: "Your GIF is ready: {w} × {h} px, {n} pictures, {k}.", past: "The start is after the end of the video." })}
</div>
${run(String.raw`
let files=[], vid=null, url='', vurl=''; const isV=f=>/^video/.test(f.type)||/[.](mp4|mov|webm|m4v)$/i.test(f.name);
$('file').onchange=async()=>{ files=[...$('file').files]; vid=null; $('go').disabled=true; $('dl').hidden=true; $('out').hidden=true; const v=files.length===1&&isV(files[0]); document.querySelectorAll('[data-for]').forEach(e=>{ e.hidden=(e.dataset.for==='video')!==v; }); if(!files.length) return msg(''); if(v){ if(vurl) URL.revokeObjectURL(vurl); vurl=URL.createObjectURL(files[0]); const m=document.createElement('video'); m.muted=true; m.playsInline=true; m.preload='auto'; try{ await new Promise((r,j)=>{ m.onloadeddata=r; m.onerror=j; m.src=vurl; }); vid=m; $('go').disabled=false; msg(T('video',{n:isFinite(m.duration)?m.duration.toFixed(1):'?'})); }catch(e){ msg(T('bad'),'error'); } } else if(files.length<2||files.some(isV)) msg(T('few'),'error'); else { $('go').disabled=false; msg(T('photos',{n:files.length})); } };
const seek=t=>new Promise((r,j)=>{ if(Math.abs(vid.currentTime-t)<.001&&vid.readyState>1) return r(); const k=setTimeout(j,8000); vid.onseeked=()=>{ clearTimeout(k); r(); }; vid.currentTime=t; });
$('go').onclick=async()=>{ $('go').disabled=true; $('prog').hidden=false; $('dl').hidden=$('out').hidden=true; try{ const { GIFEncoder, quantize, applyPalette }=await import(CDN+'gifenc@1.0.3/dist/gifenc.esm.js'); let shots=[], delay, W=Math.min(800,Math.max(50,Math.round(+$('w').value)||400)), H;
  if(vid){ const st=Math.max(0,+$('from').value||0), fps=+$('fps').value, end=isFinite(vid.duration)?vid.duration:1e9; if(st>=end) throw new Error('past'); const len=Math.min(15,Math.max(.5,+$('len').value||4),end-st), n=Math.max(1,Math.floor(len*fps)); delay=1000/fps; H=Math.round(W*vid.videoHeight/vid.videoWidth); for(let i=0;i<n;i++) shots.push(async()=>{ await seek(Math.min(end-.01,st+i/fps)); return [vid,vid.videoWidth,vid.videoHeight]; }); }
  else { const o=$('order').value, f=[...files].sort((a,b)=>o==='date'?a.lastModified-b.lastModified:a.name.localeCompare(b.name,undefined,{numeric:true})), im=[]; for(const x of f) im.push(await loadImg(x)); delay=Math.min(10,Math.max(.05,+$('ms').value||.5))*1000; H=Math.round(W*im[0].naturalHeight/im[0].naturalWidth); const all=o==='back'?[...im,...im.slice(1,-1).reverse()]:im; shots=all.map(x=>async()=>[x,x.naturalWidth,x.naturalHeight]); }
  H=Math.min(1600,Math.max(1,H)); const c=document.createElement('canvas'); c.width=W; c.height=H; const g=c.getContext('2d',{willReadFrequently:true}), gif=GIFEncoder(); g.imageSmoothingQuality='high';
  for(let i=0;i<shots.length;i++){ msg(T('work',{i:i+1,n:shots.length})); $('bar').style.width=Math.round(i/shots.length*100)+'%'; const [s,w,h]=await shots[i](), k=Math.min(W/w,H/h); g.fillStyle='#fff'; g.fillRect(0,0,W,H); g.drawImage(s,(W-w*k)/2,(H-h*k)/2,w*k,h*k); const d=g.getImageData(0,0,W,H).data, p=quantize(d,256); gif.writeFrame(applyPalette(d,p),W,H,{palette:p,delay,repeat:$('loop').checked?0:-1}); await new Promise(r=>setTimeout(r)); }
  gif.finish(); const b=new Blob([gif.bytes()],{type:'image/gif'}); if(url) URL.revokeObjectURL(url); url=URL.createObjectURL(b); $('out').src=url; $('out').hidden=false; $('dl').href=url; $('dl').download=stem(files[0])+'.gif'; $('dl').hidden=false; msg(T('ok',{w:W,h:H,n:shots.length,k:kb(b.size)}),'ok'); done(); }catch(e){ msg(T(e&&e.message==='past'?'past':'bad'),'error'); } $('prog').hidden=true; $('go').disabled=false; };
`)}`,
    },
    {
      path: "/blur-image.html", file: "blur-image.html", category: "design",
      title: "Blur Part of a Photo — Hide Faces, Text and Numbers",
      desc: "Blur, pixelate or black out part of a photo in your browser. Drag over a face, name or number plate and download the picture. Your photo is not uploaded.",
      card: "Blur part of a photo", cardDesc: "Hide faces, names and numbers.",
      body: String.raw`<h1>Blur part of a photo</h1>${ad}
<div class="tool-panel" data-no-live>
<label for="file">Choose a photo</label><input id="file" type="file" accept="image/*" />
<div class="two-col">
<div><label for="how">How to hide</label><select id="how"><option value="black">Black box (safest)</option><option value="pixel">Pixelate</option><option value="blur">Blur</option></select></div>
<div><label for="power">Strength of the effect</label><input id="power" type="range" min="1" max="10" value="6" /></div>
</div>
<canvas id="cv" style="display:none;max-width:100%;margin:12px 0;touch-action:none;cursor:crosshair;border:1px solid var(--line)" aria-label="Photo. Drag over the part you want to hide."></canvas>
<div class="row"><button type="button" class="btn-link" id="undo" disabled>Undo</button><button type="button" class="btn-link" id="clear" disabled>Remove all</button><button type="button" class="primary" id="go" disabled>Download photo</button></div>
${status}
${texts({ drag: "Drag over the part you want to hide.", n: "Hidden areas: {n}.", bad: BADIMG, ok: "Saved. Check the file before you share it.", first: "Drag over at least one area first." })}
</div>
${run(String.raw`
let img=null, file=null, list=[], cur=null; const cv=$('cv'), g=cv.getContext('2d');
function hide(r){ const x=Math.max(0,Math.floor(Math.min(r.a,r.c))), y=Math.max(0,Math.floor(Math.min(r.b,r.d))), w=Math.min(cv.width-x,Math.ceil(Math.abs(r.c-r.a))), h=Math.min(cv.height-y,Math.ceil(Math.abs(r.d-r.b))); if(w<2||h<2) return; if(r.how==='black'){ g.fillStyle='#000'; g.fillRect(x,y,w,h); return; }
  const cell=Math.max(4,Math.round(Math.min(w,h)*(.05+r.power*.03))), t=document.createElement('canvas'); t.width=Math.max(1,Math.round(w/cell)); t.height=Math.max(1,Math.round(h/cell)); const q=t.getContext('2d'); q.imageSmoothingQuality='high'; let s=document.createElement('canvas'); s.width=w; s.height=h; s.getContext('2d').drawImage(cv,x,y,w,h,0,0,w,h); while(s.width>t.width*2&&s.height>t.height*2){ const n=document.createElement('canvas'); n.width=Math.ceil(s.width/2); n.height=Math.ceil(s.height/2); n.getContext('2d').drawImage(s,0,0,n.width,n.height); s=n; } q.drawImage(s,0,0,t.width,t.height); g.save(); g.imageSmoothingEnabled=r.how==='blur'; g.imageSmoothingQuality='high'; g.drawImage(t,0,0,t.width,t.height,x,y,w,h); g.restore(); }
function draw(){ if(!img) return; g.drawImage(img,0,0); list.forEach(hide); if(cur){ g.save(); g.strokeStyle='#e11d48'; g.lineWidth=Math.max(2,cv.width/300); g.strokeRect(Math.min(cur.a,cur.c),Math.min(cur.b,cur.d),Math.abs(cur.c-cur.a),Math.abs(cur.d-cur.b)); g.restore(); } $('undo').disabled=$('clear').disabled=$('go').disabled=!list.length; }
$('file').onchange=async()=>{ file=$('file').files[0]; img=null; list=[]; cv.style.display='none'; $('undo').disabled=$('clear').disabled=$('go').disabled=true; if(!file) return msg(''); try{ img=await loadImg(file); cv.width=img.naturalWidth; cv.height=img.naturalHeight; cv.style.display='block'; draw(); msg(T('drag')); }catch(e){ msg(T('bad'),'error'); } };
const at=e=>{ const r=cv.getBoundingClientRect(); return [Math.min(cv.width,Math.max(0,(e.clientX-r.left)/r.width*cv.width)),Math.min(cv.height,Math.max(0,(e.clientY-r.top)/r.height*cv.height))]; };
cv.addEventListener('pointerdown',e=>{ cv.setPointerCapture(e.pointerId); const p=at(e); cur={a:p[0],b:p[1],c:p[0],d:p[1],how:$('how').value,power:+$('power').value}; });
cv.addEventListener('pointermove',e=>{ if(cur){ [cur.c,cur.d]=at(e); draw(); } });
cv.addEventListener('pointerup',()=>{ if(!cur) return; const r=cur; cur=null; if(Math.abs(r.c-r.a)>3&&Math.abs(r.d-r.b)>3) list.push(r); draw(); msg(list.length?T('n',{n:list.length}):T('drag')); }); cv.addEventListener('pointercancel',()=>{ cur=null; draw(); });
['how','power'].forEach(i=>$(i).addEventListener('input',()=>{ const r=list[list.length-1]; if(r){ r.how=$('how').value; r.power=+$('power').value; draw(); } }));
$('undo').onclick=()=>{ list.pop(); draw(); msg(T('n',{n:list.length})); }; $('clear').onclick=()=>{ list=[]; draw(); msg(T('drag')); };
$('go').onclick=async()=>{ if(!list.length) return msg(T('first'),'error'); cur=null; draw(); const png=file.type==='image/png'; save(await toBlob(cv,png?'image/png':'image/jpeg',.93),stem(file)+'-hidden.'+(png?'png':'jpg')); msg(T('ok'),'ok'); done(); };
`)}`,
    },
    {
      path: "/rotate-image.html", file: "rotate-image.html", category: "design",
      title: "Rotate Image Online — Turn, Flip or Mirror a Photo",
      desc: "Rotate a photo by 90 degrees, straighten it by any angle, or flip and mirror it. Work on several photos at once and download them. Free, with no upload.",
      card: "Rotate or flip image", cardDesc: "Turn, mirror and straighten photos.",
      body: String.raw`<h1>Rotate or flip an image</h1>${ad}
<div class="tool-panel" data-no-live>
<label for="file">Choose one or more photos</label><input id="file" type="file" accept="image/*" multiple />
<div class="row"><button type="button" class="btn-link" id="l">Turn left</button><button type="button" class="btn-link" id="r">Turn right</button><button type="button" class="btn-link" id="h">Mirror left to right</button><button type="button" class="btn-link" id="v">Flip upside down</button></div>
<div class="two-col">
<div><label for="deg">Straighten (degrees)</label><input id="deg" type="number" min="-45" max="45" step="0.5" value="0" /></div>
<div><label for="edge">Corners after straightening</label><select id="edge"><option value="crop">Cut them off</option><option value="fill">Fill with white</option></select></div>
</div>
<canvas id="cv" style="display:none;max-width:100%;max-height:420px;margin:12px 0;border:1px solid var(--line)" aria-label="Preview"></canvas>
<div class="row"><button type="button" class="primary" id="go" disabled>Download</button><button type="button" class="btn-link" id="reset">Start again</button></div>
${status}
${texts({ one: "New size: {w} × {h} px.", many: "{n} photos. The preview shows the first one; all get the same change.", bad: BADIMG, ok: "Saved {n} of {m} photos." })}
</div>
${run(String.raw`
let files=[], img=null, m=[1,0,0,1]; const cv=$('cv');
const mul=(a,b)=>[a[0]*b[0]+a[2]*b[1],a[1]*b[0]+a[3]*b[1],a[0]*b[2]+a[2]*b[3],a[1]*b[2]+a[3]*b[3]];
function paint(im,c,max){ const d=Math.min(45,Math.max(-45,+$('deg').value||0))*Math.PI/180, w=im.naturalWidth, h=im.naturalHeight, side=m[0]===0, W=side?h:w, H=side?w:h, s=Math.abs(Math.sin(d)), k=Math.cos(d); let ow=W, oh=H; if(d&&$('edge').value==='fill'){ ow=W*k+H*s; oh=W*s+H*k; } else if(d){ const z=Math.min(W/(W*k+H*s),H/(W*s+H*k)); ow=W*z; oh=H*z; } const f=max?Math.min(1,max/Math.max(ow,oh)):1; c.width=Math.max(1,Math.round(ow*f)); c.height=Math.max(1,Math.round(oh*f)); const g=c.getContext('2d'); g.imageSmoothingQuality='high'; if(d&&$('edge').value==='fill'){ g.fillStyle='#fff'; g.fillRect(0,0,c.width,c.height); } g.translate(c.width/2,c.height/2); g.scale(f,f); g.rotate(d); g.transform(m[0],m[1],m[2],m[3],0,0); g.drawImage(im,-w/2,-h/2); return [Math.round(ow),Math.round(oh)]; }
function show(){ if(!img) return; const z=paint(img,cv,900); cv.style.display='block'; msg(files.length>1?T('many',{n:files.length}):T('one',{w:z[0],h:z[1]})); }
function step(t){ m=mul(t,m).map(Math.round); show(); }
$('l').onclick=()=>step([0,-1,1,0]); $('r').onclick=()=>step([0,1,-1,0]); $('h').onclick=()=>step([-1,0,0,1]); $('v').onclick=()=>step([1,0,0,-1]); $('deg').oninput=$('edge').onchange=show;
$('reset').onclick=()=>{ m=[1,0,0,1]; $('deg').value=0; show(); };
$('file').onchange=async()=>{ files=[...$('file').files]; img=null; cv.style.display='none'; $('go').disabled=true; if(!files.length) return msg(''); try{ img=await loadImg(files[0]); $('go').disabled=false; show(); }catch(e){ msg(T('bad'),'error'); } };
$('go').onclick=async()=>{ $('go').disabled=true; const out=[], c=document.createElement('canvas'); for(const f of files){ try{ paint(await loadImg(f),c); const t=/png|webp/.exec(f.type), y=t?t[0]:'jpeg'; let b=await toBlob(c,'image/'+y,.94); out.push([stem(f)+'-rotated.'+(b.type==='image/png'?'png':b.type==='image/webp'?'webp':'jpg'),b]); }catch(e){} } try{ if(out.length===1) save(out[0][1],out[0][0]); else if(out.length){ if(!window.JSZip) await new Promise((r,j)=>{ const s=document.createElement('script'); s.src=CDN+'jszip@3.10.1/dist/jszip.min.js'; s.onload=r; s.onerror=j; document.head.append(s); }); const z=new window.JSZip(); out.forEach((o,i)=>z.file(z.file(o[0])?(i+1)+'-'+o[0]:o[0],o[1])); save(await z.generateAsync({type:'blob'}),'rotated-photos.zip'); } msg(T('ok',{n:out.length,m:files.length}),out.length===files.length?'ok':'error'); if(out.length) done(); }catch(e){ msg(T('ok',{n:0,m:files.length}),'error'); } $('go').disabled=false; };
`)}`,
    },
    {
      path: "/photo-collage-maker.html", file: "photo-collage-maker.html", category: "design",
      title: "Photo Collage Maker — Combine Photos into One Image",
      desc: "Combine photos into one picture: side by side, in a column or in a grid. Set the gap, the colour, the shape and the size. Free, no watermark, no upload.",
      card: "Photo collage maker", cardDesc: "Combine photos, no watermark.",
      body: String.raw`<h1>Photo collage maker</h1>${ad}
<div class="tool-panel" data-no-live>
<label for="file">Choose 2 to 30 photos</label><input id="file" type="file" accept="image/*" multiple />
<div class="two-col">
<div><label for="lay">Layout</label><select id="lay"><option value="grid">Grid</option><option value="row">Side by side</option><option value="col">One below the other</option></select></div>
<div><label for="shape">Shape of each photo</label><select id="shape"><option value="1">Square</option><option value="1.3333">Landscape 4:3</option><option value="0.75">Portrait 3:4</option><option value="0">Keep the whole photo</option></select></div>
<div><label for="cols">Photos per row</label><input id="cols" type="number" min="1" max="10" value="2" /></div>
<div><label for="gap">Gap (px)</label><input id="gap" type="number" min="0" max="200" value="20" /></div>
<div><label for="bg">Background colour</label><input id="bg" type="color" value="#ffffff" /></div>
<div><label for="w">Width of the collage (px)</label><input id="w" type="number" min="200" max="6000" value="1600" /></div>
</div>
<div class="thumbs" id="list"></div>
<canvas id="cv" style="display:none;max-width:100%;margin:12px 0;border:1px solid var(--line)" aria-label="Preview of the collage"></canvas>
<div class="row"><button type="button" class="primary" id="go" disabled>Download collage</button></div>
${status}
${texts({ few: "Choose at least two photos.", ok: "Collage: {w} × {h} px. Use the arrows to change the order.", bad: "Some files could not be opened and were left out.", big: "This collage is too large. Choose a smaller width or fewer photos.", saved: "Saved {k}.", back: "Move this photo forward", del: "Remove this photo" })}
</div>
${run(String.raw`
let ims=[]; const cv=$('cv'), n=(i,a,b,d)=>{ const v=Math.round(+$(i).value); return $(i).value!==''&&isFinite(v)?Math.min(b,Math.max(a,v)):d; };
function plan(){ const lay=$('lay').value, sh=+$('shape').value, gap=n('gap',0,200,20), W=n('w',200,6000,1600), c=lay==='row'?ims.length:lay==='col'?1:Math.min(ims.length,n('cols',1,10,2)), ar=i=>sh||i.naturalWidth/i.naturalHeight, box=[]; let y=gap; for(let i=0;i<ims.length;i+=c){ const row=ims.slice(i,i+c); if(sh){ const w=(W-gap*(c+1))/c, h=w/sh; row.forEach((m,k)=>box.push([m,gap+k*(w+gap),y,w,h])); y+=h+gap; } else { const s=row.reduce((a,m)=>a+ar(m),0), full=row.length===c, h=full?(W-gap*(row.length+1))/s:Math.min((W-gap*(row.length+1))/s,box.length?box[0][4]:1e9); let x=gap; row.forEach(m=>{ const w=h*ar(m); box.push([m,x,y,w,h]); x+=w+gap; }); y+=h+gap; } } return {W,H:Math.round(y),box}; }
function paint(c,k){ const p=plan(); c.width=Math.max(1,Math.round(p.W*k)); c.height=Math.max(1,Math.round(p.H*k)); const g=c.getContext('2d'); g.imageSmoothingQuality='high'; g.fillStyle=$('bg').value; g.fillRect(0,0,c.width,c.height); p.box.forEach(([m,x,y,w,h])=>{ const a=m.naturalWidth, b=m.naturalHeight, z=Math.min(a/w,b/h), sw=w*z, shh=h*z; g.drawImage(m,(a-sw)/2,(b-shh)/2,sw,shh,x*k,y*k,w*k,h*k); }); return p; }
const tooBig=p=>p.H>16000||p.W*p.H>6e7||p.box.some(b=>b[3]<4||b[4]<4);
function show(){ const ok=ims.length>1; $('go').disabled=!ok; cv.style.display=ok?'block':'none'; $('list').replaceChildren(...ims.map((m,i)=>{ const f=document.createElement('figure'), t=document.createElement('canvas'), c=document.createElement('figcaption'); f.className='thumb'; t.width=t.height=120; t.style.cssText='width:100%;display:block'; const z=Math.min(m.naturalWidth,m.naturalHeight); t.getContext('2d').drawImage(m,(m.naturalWidth-z)/2,(m.naturalHeight-z)/2,z,z,0,0,120,120); [['←','back',()=>{ if(i){ ims.splice(i,1); ims.splice(i-1,0,m); show(); } }],['✕','del',()=>{ ims.splice(i,1); show(); }]].forEach(b=>{ const e=document.createElement('button'); e.type='button'; e.className='btn-link'; e.style.cssText='padding:2px 9px;margin:0'; e.textContent=b[0]; e.title=T(b[1]); e.setAttribute('aria-label',T(b[1])+' ('+(i+1)+')'); e.onclick=b[2]; c.append(e); }); f.append(t,c); return f; })); if(!ok) return msg(T('few'),'error'); const p=plan(); if(tooBig(p)){ $('go').disabled=true; cv.style.display='none'; return msg(T('big'),'error'); } paint(cv,Math.min(1,900/Math.max(p.W,p.H))); msg(T('ok',{w:p.W,h:p.H})); }
$('file').onchange=async()=>{ const f=[...$('file').files].slice(0,30), r=await Promise.all(f.map(x=>loadImg(x).catch(()=>null))); ims=r.filter(Boolean); if(!f.length){ $('list').replaceChildren(); cv.style.display='none'; $('go').disabled=true; return msg(''); } show(); if(ims.length<r.length) msg(T('bad'),'error'); };
['lay','shape','cols','gap','bg','w'].forEach(i=>$(i).addEventListener('input',()=>{ if(ims.length) show(); }));
$('go').onclick=async()=>{ const c=document.createElement('canvas'); paint(c,1); try{ const b=await toBlob(c,'image/jpeg',.93); save(b,'collage.jpg'); msg(T('saved',{k:kb(b.size)}),'ok'); done(); }catch(e){ msg(T('big'),'error'); } };
`)}`,
    },
    {
      path: "/live-currency-converter.html", file: "live-currency-converter.html", category: "calculators",
      title: "Live Currency Converter — Today's Exchange Rates",
      desc: "Convert dollars, euros, rupees, rupiah and about 150 other currencies at today's reference rate. See both directions and a table of common amounts. Free.",
      card: "Live currency converter", cardDesc: "Today's rate for about 150 currencies.",
      body: String.raw`<h1>Live currency converter</h1>${ad}
<div class="tool-panel" data-no-live>
<label for="amt">Amount</label><input id="amt" type="number" min="0" step="any" value="1" inputmode="decimal" />
<div class="two-col">
<div><label for="from">From</label><select id="from"></select></div>
<div><label for="to">To</label><select id="to"></select></div>
</div>
<label for="own">Your own rate (optional)</label><input id="own" type="number" min="0" step="any" inputmode="decimal" />
<p class="tool-hint">Type the rate from your bank or card. Leave the box empty to use today's reference rate.</p>
<div class="row"><button type="button" class="primary" id="swap">Swap currencies</button></div>
<p id="out" style="font-size:1.6rem;font-weight:700;margin:12px 0 4px" aria-live="polite"></p>
<p id="both" class="tool-hint"></p>
${status}
<div class="table-wrap"><table id="tab"></table></div>
${texts({ load: "Loading today's rates…", date: "Reference rates of {d}. Banks and cards add their own margin.", bad: "The rates could not be loaded. Check your connection and reload the page.", amt: "Type an amount of 0 or more.", own: "Calculated with your own rate." })}
</div>
${run(RATES + String.raw`
let R=null, day='', live=false; const f=$('from'), t=$('to');
function show(){ if(!R) return; const a=+$('amt').value; if($('amt').value===''||!(a>=0)){ $('out').textContent=''; return msg(T('amt'),'error'); } const own=+$('own').value; if(!live&&!(own>0)){ ['out','both'].forEach(i=>$(i).textContent=''); $('tab').replaceChildren(); return msg(T('bad'),'error'); } const x=own>0?own:R[t.value]/R[f.value]; $('out').textContent=money(a,f.value)+' = '+money(a*x,t.value); $('both').textContent=money(1,f.value)+' = '+money(x,t.value,1)+' · '+money(1,t.value)+' = '+money(1/x,f.value,1); const row=(c,h)=>{ const r=document.createElement('tr'); c.forEach(v=>{ const d=document.createElement(h); d.textContent=v; r.append(d); }); return r; }; $('tab').replaceChildren(row([f.value,t.value],'th'),...[1,5,10,50,100,500,1000,10000].map(n=>row([money(n,f.value),money(n*x,t.value)],'td'))); msg(own>0?T('own'):T('date',{d:day})); }
const flip=()=>{ const x=f.value; f.value=t.value; t.value=x; if(+$('own').value>0) $('own').value=+(1/+$('own').value).toPrecision(8); show(); done(); };
msg(T('load')); f.disabled=t.disabled=true;
rates().catch(()=>({rates:Object.fromEntries(CODES.map(c=>[c,1])),day:'',off:1})).then(d=>{ R=d.rates; day=d.day; live=!d.off; fill(f,R); fill(t,R); f.disabled=t.disabled=false; const q=new URLSearchParams(location.search), mine=local(R); f.value=R[(q.get('from')||'').toUpperCase()]?q.get('from').toUpperCase():'USD'; t.value=R[(q.get('to')||'').toUpperCase()]?q.get('to').toUpperCase():mine==='USD'?'EUR':mine; show(); });
$('amt').oninput=$('own').oninput=show; f.onchange=t.onchange=()=>{ $('own').value=''; show(); done(); }; $('swap').onclick=flip;
`)}`,
    },
    {
      path: "/gold-silver-price-today.html", file: "gold-silver-price-today.html", category: "calculators",
      title: "Gold and Silver Price Today — Per Gram, Tola, Ounce",
      desc: "See today's gold, silver and platinum reference price in your currency, per gram, tola, ounce or kilo. Work out the value for 24, 22, 21 or 18 karat gold.",
      card: "Gold and silver price today", cardDesc: "Per gram, tola or ounce, any currency.",
      body: String.raw`<h1>Gold and silver price today</h1>${ad}
<div class="tool-panel" data-no-live>
<div class="two-col">
<div><label for="metal">Metal</label><select id="metal"><option value="XAU">Gold</option><option value="XAG">Silver</option><option value="XPT">Platinum</option></select></div>
<div><label for="cur">Currency</label><select id="cur"></select></div>
<div><label for="wt">Weight</label><input id="wt" type="number" min="0" step="any" value="10" inputmode="decimal" /></div>
<div><label for="unit">Unit of weight</label><select id="unit"><option value="1">Gram</option><option value="11.6638038">Tola</option><option value="31.1034768">Troy ounce</option><option value="1000">Kilogram</option></select></div>
<div><label for="pure">Purity</label><select id="pure"></select></div>
</div>
<p id="out" style="font-size:1.6rem;font-weight:700;margin:12px 0 4px" aria-live="polite"></p>
${status}
<div class="table-wrap"><table id="tab"></table></div>
${texts({ load: "Loading today's prices…", date: "Reference prices of {d}, without tax, making charges or dealer margin.", bad: "The prices could not be loaded. Check your connection and reload the page.", amt: "Type a weight of 0 or more.", kt: "{n} karat", fine: "Purity {n}", g: "{n} g", tola: "1 tola", oz: "1 troy ounce", kg: "1 kg", w: "Weight" })}
</div>
${run(RATES + String.raw`
let R=null, day=''; const c=$('cur'), OZ=31.1034768, P={XAU:[[1,24],[22/24,22],[21/24,21],[.75,18],[14/24,14]],XAG:[[.999,999],[.925,925],[.9,900]],XPT:[[.95,950],[.9,900],[.85,850]]};
const gram=()=>R[c.value]/R[$('metal').value]/OZ, name=p=>T($('metal').value==='XAU'?'kt':'fine',{n:p[1]});
function purity(){ $('pure').replaceChildren(...P[$('metal').value].map(p=>new Option(name(p),p[0]))); }
function show(){ if(!R) return; const w=+$('wt').value; if($('wt').value===''||!(w>=0)){ $('out').textContent=''; return msg(T('amt'),'error'); } const g=gram(); $('out').textContent=money(w*$('unit').value*$('pure').value*g,c.value); const ps=P[$('metal').value].slice(0,4), row=(v,h)=>{ const r=document.createElement('tr'); v.forEach(x=>{ const d=document.createElement(h); d.textContent=x; r.append(d); }); return r; }; $('tab').replaceChildren(row([T('w'),...ps.map(name)],'th'),...[[1,T('g',{n:1})],[8,T('g',{n:8})],[10,T('g',{n:10})],[11.6638038,T('tola')],[OZ,T('oz')],[1000,T('kg')]].map(u=>row([u[1],...ps.map(p=>money(u[0]*p[0]*g,c.value))],'td'))); msg(T('date',{d:day})); }
msg(T('load')); c.disabled=true; purity();
rates().then(d=>{ R=d.rates; day=d.day; if(!R.XAU||!R.XAG||!R.XPT) throw 0; fill(c,R); c.disabled=false; c.value=local(R); show(); }).catch(()=>{ R=null; msg(T('bad'),'error'); });
$('metal').onchange=()=>{ purity(); show(); done(); }; [c,$('unit'),$('pure')].forEach(e=>{ e.onchange=()=>{ show(); done(); }; }); $('wt').oninput=show;
`)}`,
    },
  ];
}
