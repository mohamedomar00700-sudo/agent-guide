/* =====================================================================
   Navigation without getting lost (29 Nov 2026)
   Mohamed: "when I click something it takes me somewhere else and I
   can't find my way back to where I was".
   1) Quick look (peek): a link to an offer, a service, a branch, an
      objection, the doctors, Odoo stages… opens in a side panel (a sheet
      from the bottom on phones). The page under it does not move.
      Links inside the panel open inside it, with a back arrow.
      "Open in its page" goes there for real.
   2) Real Back: every page, tab, service or focus-offer change is a
      browser history step, so the browser / phone Back button (and the
      "Back" button here) returns to the same page, tab and scroll spot.
   3) "You are here" line on top of every page, and a floating
      "Back to …" pill after you jump from a link.
   Loaded LAST by index.html and en.html (after kb-admin.js).
   ===================================================================== */
(function(){
'use strict';
if(typeof VIEWS==='undefined'||typeof SEC==='undefined'||typeof go!=='function') return;
const EN=(typeof LANG!=='undefined'&&LANG==='en');
const L=(a,e)=>EN?e:a;
const E=s=>(typeof esc==='function'?esc(s):String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c])));
const BACK_AR=EN?'←':'→', FWD_AR=EN?'→':'←';
const RM=matchMedia('(prefers-reduced-motion: reduce)');
try{ history.scrollRestoration='manual'; }catch(e){}

const NAV={evt:0,src:null,full:false,silent:false,jump:false,after:null};
const lsGet=k=>{ try{ return localStorage.getItem(k)||''; }catch(e){ return ''; } };
const lsSet=(k,v)=>{ try{ localStorage.setItem(k,v); }catch(e){} };
const st=()=>{ const s=history.state; return s&&s.kb?s:null; };

/* ---------------- where am I ---------------- */
const clean=t=>String(t||'').replace(/^[^\p{L}\p{N}]+/u,'').trim();
const viewLabel=v=>{ const x=VIEWS.find(x=>x[0]===v); return x?clean(x[1]):v; };
function curSec(){ const b=document.querySelector('main .kn-tabs button.on'); return b?b.dataset.v:''; }
function curSecLabel(){ const b=document.querySelector('main .kn-tabs button.on'); return b?clean(b.textContent):''; }
function snap(){ const k=(window.KN_NAV&&KN_NAV.get())||{}; const s=st();
  return {kb:1,v:VIEW,sec:curSec(),prod:k.prod||'',fsvc:k.fsvc||'',ftab:k.ftab||'',y:Math.round(window.scrollY||0),h:location.hash,d:s?s.d||0:0,from:s?s.from||null:null,lbl:placeLabel()}; }
function placeLabel(){ const v=viewLabel(VIEW), s=curSecLabel(); let p='';
  if(VIEW==='services'&&window.KN_NAV){ const pid=KN_NAV.get().prod; const pr=(typeof PRODUCTS!=='undefined'?PRODUCTS:[]).find(x=>x.id===pid); if(pr&&(!s||/خدمات|Services/.test(s))) p=pr.name; }
  return [v,s&&s!==v?s:'',p].filter(Boolean).join(' › '); }
function same(a,b){ if(!a||!b) return false; if(a.v!==b.v) return false; if((a.sec||'')!==(b.sec||'')) return false;
  if(a.v==='services'&&a.prod!==b.prod) return false; if(a.v==='focus'&&a.fsvc!==b.fsvc) return false; return true; }

// called after any click / Enter: if the place changed, record it as a history step
function commit(before){
  if(NAV.silent||!before) return; const after=snap(); const jump=NAV.jump; NAV.jump=false;
  if(same(before,after)){ return; }
  const newHash=location.hash;
  try{ history.replaceState(Object.assign({},before,{pk:null}),'',before.h||location.pathname+location.search);
       history.pushState(Object.assign({},after,{d:(before.d||0)+1,from:jump?{lbl:before.lbl}:null,pk:null}),'',newHash||before.h); }catch(e){}
  paintCrumb(); paintPill();
}
let BEFORE=null;
function mark(e){ NAV.evt=Date.now(); NAV.src=e.target; if(PK.open&&pk.contains(e.target)) return; BEFORE=snap(); const b=BEFORE; setTimeout(()=>{ if(BEFORE===b){ commit(b); BEFORE=null; } },0); }
window.addEventListener('click',mark,true);
window.addEventListener('keydown',e=>{ if(e.key==='Enter') mark(e); },true);
const userNow=()=>Date.now()-NAV.evt<900;

function restore(s){
  if(!s) return; const cur=snap();
  if(!same(cur,s)){
    if(s.sec) lsSet('kn-sec-'+s.v,s.sec);
    if(window.KN_NAV) KN_NAV.set({prod:s.prod||null,fsvc:s.fsvc||null,ftab:s.ftab||null});
    NAV.silent=true; const keep=history.state;
    try{ if(typeof setView==='function') setView(s.v,true); else { VIEW=s.v; renderMain(); } }catch(e){ VIEW=s.v; renderMain(); }
    try{ history.replaceState(keep,'',location.hash); }catch(e){}
    NAV.silent=false;
    const y=s.y||0; requestAnimationFrame(()=>requestAnimationFrame(()=>window.scrollTo({top:y,behavior:'auto'})));
  }
  paintCrumb(); paintPill();
}

/* ---------------- quick look panel ---------------- */
const pk=document.createElement('div'); pk.className='kn-pk'; pk.dir=EN?'ltr':'rtl'; pk.hidden=true; document.body.appendChild(pk);
const PK={open:false,stack:[],ret:null,openIds:new Set()};
const PEEK_IDS=['prep','stages','tags','doctors','regular'];
const peekable=t=>!!t&&(/^(o|p|br|obj)-/.test(t)||PEEK_IDS.includes(t));
function secLabelOf(node){ const h=node&&node.querySelector('h2'); return h?clean(h.textContent).slice(0,40):''; }
function build(t){
  try{
    if(/^o-/.test(t)&&typeof offerHtml==='function'&&typeof OPEN!=='undefined'){
      const id=t.slice(2), o=OFFERS.find(x=>x.id===id); if(!o) return null;
      const had=OPEN.has(id), want=!PK.openIds.has('x'+id); if(want) OPEN.add(id); else OPEN.delete(id);
      let h; try{ h=offerHtml(o); }finally{ if(had) OPEN.add(id); else OPEN.delete(id); }
      const box=document.createElement('div'); box.innerHTML=h; const el=box.firstElementChild;
      return el?{el,crumb:viewLabel('offers'),title:o.ar&&!EN?o.ar:(o.en||o.ar)}:null; }
    const v=typeof viewOf==='function'?viewOf(t):null; const vv=VIEWS.find(x=>x[0]===v); if(!vv) return null;
    for(const k of vv[2]){ if(typeof SEC[k]!=='function') continue; const box=document.createElement('div'); box.innerHTML=SEC[k]();
      const el=k===t?box.querySelector('section')||box:box.querySelector('#'+CSS.escape(t)); if(!el) continue;
      const sec=box.querySelector('section'); const h=el.querySelector('h3,h2,h4');
      return {el,crumb:[viewLabel(v),secLabelOf(sec)].filter((x,i,a)=>x&&a.indexOf(x)===i).join(' › '),title:h?clean(h.textContent):''}; }
  }catch(e){ console.warn('peek',e); }
  return null;
}
function paintPeek(){
  const t=PK.stack[PK.stack.length-1]; const r=build(t); if(!r){ return false; }
  const el=r.el; el.removeAttribute('id'); el.querySelectorAll('[id]').forEach(x=>x.removeAttribute('id'));
  [el,...el.querySelectorAll('.kn-off,.kf-hide')].forEach(x=>x.classList.remove('kn-off','kf-hide','flash'));
  const back=PK.stack.length>1;
  pk.innerHTML=`<div class="kn-pk-bg" data-kn-pk="x"></div>
  <aside class="kn-pk-in" role="dialog" aria-modal="true" aria-label="${E(r.title||L('نظرة سريعة','Quick look'))}">
    <div class="kn-pk-grab" aria-hidden="true"></div>
    <header class="kn-pk-h">
      ${back?`<button class="kn-pk-ib" data-kn-pk="back" title="${L('رجوع','Back')}" aria-label="${L('رجوع','Back')}">${BACK_AR}</button>`:''}
      <div class="kn-pk-t"><small>👁 ${L('نظرة سريعة','Quick look')} · ${E(r.crumb)}</small><b>${E(r.title)}</b></div>
      <button class="kn-pk-ib" data-kn-pk="x" title="${L('اقفل (Esc)','Close (Esc)')}" aria-label="${L('اقفل','Close')}">×</button>
    </header>
    <div class="kn-pk-b"></div>
    <footer class="kn-pk-f"><span>${L('الصفحة اللي وراك زي ما هي. اقفل وكمّل من نفس المكان.','The page behind stays as it was. Close to carry on where you were.')}</span><button class="kn-pk-open" data-kn-pk="full">${L('افتح في صفحته','Open in its page')} ${FWD_AR}</button></footer>
  </aside>`;
  pk.querySelector('.kn-pk-b').appendChild(el);
  return true;
}
function lock(on){ document.documentElement.classList.toggle('kn-lock',on); }
function showPeek(stack){
  PK.stack=stack.slice(); if(!paintPeek()){ return false; }
  if(!PK.open){ PK.ret=document.activeElement; }
  pk.hidden=false; PK.open=true; lock(true);
  requestAnimationFrame(()=>{ pk.classList.add('on'); const x=pk.querySelector('[data-kn-pk="x"].kn-pk-ib'); if(x) x.focus({preventScroll:true}); });
  return true;
}
function hidePeek(){ if(!PK.open) return; PK.open=false; PK.stack=[]; pk.classList.remove('on'); lock(false);
  const done=()=>{ if(!PK.open){ pk.hidden=true; pk.innerHTML=''; } }; if(RM.matches) done(); else setTimeout(done,220);
  const r=PK.ret; PK.ret=null; if(r&&r.isConnected&&r.focus) try{ r.focus({preventScroll:true}); }catch(e){} }
function openPeek(t){
  const res=document.getElementById('res'); if(res) res.hidden=true;
  const stack=PK.open?PK.stack.concat(t):[t];
  if(!showPeek(stack)) return false;
  try{ if(!st()||!(st().pk)){ history.replaceState(Object.assign(snap(),{pk:null}),'',location.hash); }
       history.pushState(Object.assign(snap(),{pk:stack,d:(st()?st().d:0)}),'',location.hash); }catch(e){}
  return true;
}
function closePeek(){ if(!PK.open) return; const s=st(); if(s&&s.pk) history.back(); else hidePeek(); }
pk.addEventListener('click',e=>{
  const b=e.target.closest('[data-kn-pk]');
  if(b){ e.preventDefault(); e.stopPropagation(); const a=b.dataset.knPk;
    if(a==='x') closePeek();
    else if(a==='back') history.back();
    else if(a==='full') openFull(PK.stack[PK.stack.length-1]);
    return; }
  const tg=e.target.closest('[data-a="toggle"]');
  if(tg){ e.preventDefault(); e.stopPropagation(); const id=tg.dataset.v; PK.openIds.has('x'+id)?PK.openIds.delete('x'+id):PK.openIds.add('x'+id); const y=pk.querySelector('.kn-pk-b').scrollTop; paintPeek(); pk.querySelector('.kn-pk-b').scrollTop=y; }
});
// "Open in its page": leave the panel, then go there as a real step (Back returns here)
function openFull(t){ const n=PK.stack.length; const s=st();
  const run=()=>{ const before=snap(); NAV.full=true; NAV.jump=true; try{ go(t); }finally{ NAV.full=false; } commit(before); };
  if(s&&s.pk&&n){ NAV.after=run; history.go(-n); } else { hidePeek(); run(); } }

window.addEventListener('popstate',e=>{
  BEFORE=null; const s=e.state&&e.state.kb?e.state:null;
  if(s&&s.pk&&s.pk.length){ restore(s); showPeek(s.pk); return; }
  hidePeek();
  if(s) restore(s);
  if(NAV.after){ const f=NAV.after; NAV.after=null; setTimeout(f,0); }
});
document.addEventListener('keydown',e=>{ if(e.key==='Escape'&&PK.open){ const pal=document.querySelector('.kp-pal:not([hidden])'); if(pal) return; e.preventDefault(); e.stopPropagation(); closePeek(); } },true);

/* ---------------- "you are here" + back ---------------- */
const pill=document.createElement('button'); pill.className='kn-pill'; pill.dir=EN?'ltr':'rtl'; pill.hidden=true; pill.type='button'; document.body.appendChild(pill);
pill.addEventListener('click',()=>history.back());
function paintPill(){ const s=st(); const f=s&&s.from; if(!f||!f.lbl){ pill.hidden=true; return; }
  pill.innerHTML=`<span aria-hidden="true">${BACK_AR}</span> ${L('ارجع لـ','Back to')} <b>${E(f.lbl)}</b>`; pill.hidden=false; }
function paintCrumb(){ const m=document.querySelector('main'); if(!m) return; let c=m.querySelector(':scope > .kn-crumb');
  if(!c){ c=document.createElement('nav'); c.className='kn-crumb'; c.setAttribute('aria-label',L('إنت فين','Where you are')); m.insertBefore(c,m.firstChild); }
  const s=st(); const canBack=!!(s&&s.d>0);
  const parts=placeLabel().split(' › ');
  c.innerHTML=`${canBack?`<button type="button" class="kn-back" data-kn-back="1">${BACK_AR} ${L('رجوع','Back')}</button>`:''}<span class="kn-here">📍 <span class="kn-path">${parts.map((p,i)=>i===parts.length-1?`<b>${E(p)}</b>`:`<span>${E(p)}</span>`).join('<i>›</i>')}</span></span>`; }
document.addEventListener('click',e=>{ if(e.target.closest('[data-kn-back]')){ e.preventDefault(); history.back(); } });

/* ---------------- hook into the page ---------------- */
function install(){
  const _go=go;
  window.go=go=function(t){
    try{
      const src=NAV.src, fromPk=!!(src&&PK.open&&pk.contains(src));
      if(!NAV.full&&userNow()&&peekable(t)){
        const inPlace=!fromPk&&src&&src.closest&&src.closest('.filters,.kn-tabs,[role="tablist"],.kf-tiles');
        if(!inPlace&&openPeek(t)) return;
      }
      if(fromPk){ openFull(t); return; }
      if(userNow()&&typeof viewOf==='function'){ const tv=viewOf(t); if(tv&&tv!==VIEW&&!VIEWS.some(x=>x[0]===t)) NAV.jump=true; }
    }catch(e){ console.warn('nav',e); }
    return _go.apply(this,arguments);
  };
  const _rm=renderMain; window.renderMain=renderMain=function(){ const r=_rm.apply(this,arguments); try{ paintCrumb(); }catch(e){} return r; };
  if(!st()){ try{ history.replaceState(Object.assign(snap(),{d:0,from:null,pk:null}),'',location.hash); }catch(e){} }
  else if(st().pk){ try{ history.replaceState(Object.assign(snap(),{pk:null}),'',location.hash); }catch(e){} }
  paintCrumb(); paintPill();
}
if(document.readyState==='loading') document.addEventListener('DOMContentLoaded',()=>setTimeout(install,0)); else setTimeout(install,0);

/* ---------------- styles ---------------- */
const css=`
html.kn-lock{overflow:hidden}
.kn-crumb{display:flex;align-items:center;gap:10px;flex-wrap:wrap;margin:0 0 -22px;font-size:13.5px;color:var(--muted);min-width:0}
.kn-here{display:flex;align-items:center;gap:6px;min-width:0}
.kn-path{display:flex;align-items:center;gap:6px;flex-wrap:wrap;min-width:0}.kn-path i{font-style:normal;opacity:.6}.kn-path b{color:var(--ink)}
.kn-back{display:inline-flex;align-items:center;gap:6px;border:1px solid var(--line);background:var(--paper);color:var(--ink);border-radius:999px;padding:5px 12px;font:inherit;font-size:13.5px;font-weight:700;cursor:pointer;min-height:34px}
.kn-back:hover{border-color:var(--rose);color:var(--rose)}
.kn-pill{position:fixed;z-index:36;left:50%;transform:translateX(-50%);bottom:calc(18px + env(safe-area-inset-bottom,0px));display:inline-flex;align-items:center;gap:8px;max-width:min(92vw,520px);border:0;border-radius:999px;padding:10px 18px;background:var(--head,#121D31);color:var(--head-ink,#fff);font:inherit;font-size:14px;cursor:pointer;box-shadow:0 10px 30px rgba(0,0,0,.25);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.kn-pill b{overflow:hidden;text-overflow:ellipsis}
.kn-pill:hover{filter:brightness(1.1)}
@media (max-width:759px){.kn-pill{bottom:calc(78px + env(safe-area-inset-bottom,0px))}}
.kn-pk{position:fixed;inset:0;z-index:70}
.kn-pk-bg{position:absolute;inset:0;background:rgba(10,15,25,.38);opacity:0;transition:opacity .2s}
.kn-pk.on .kn-pk-bg{opacity:1}
.kn-pk-in{position:absolute;top:0;bottom:0;right:0;width:min(600px,94vw);background:var(--bg,#fff);color:var(--ink);display:flex;flex-direction:column;box-shadow:0 0 40px rgba(0,0,0,.28);transform:translateX(100%);transition:transform .22s cubic-bezier(.2,.8,.2,1)}
.kn-pk.on .kn-pk-in{transform:none}
.kn-pk-grab{display:none}
.kn-pk-h{display:flex;align-items:center;gap:10px;padding:14px 16px;border-bottom:1px solid var(--line);background:var(--paper)}
.kn-pk-t{flex:1;min-width:0;display:grid;gap:2px}.kn-pk-t small{color:var(--muted);font-size:12.5px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.kn-pk-t b{font-size:16.5px;line-height:1.35}
.kn-pk-ib{flex:none;width:40px;height:40px;border-radius:12px;border:1px solid var(--line);background:var(--bg);color:var(--ink);font-size:22px;line-height:1;cursor:pointer;display:grid;place-items:center}
.kn-pk-ib:hover{border-color:var(--rose);color:var(--rose)}
.kn-pk-b{flex:1;overflow:auto;padding:16px;overscroll-behavior:contain;-webkit-overflow-scrolling:touch}
.kn-pk-b > *{margin:0}
.kn-pk-b section{display:block}
.kn-pk-f{display:flex;align-items:center;gap:10px;justify-content:space-between;padding:10px 16px calc(10px + env(safe-area-inset-bottom,0px));border-top:1px solid var(--line);background:var(--paper);font-size:12.5px;color:var(--muted)}
.kn-pk-open{flex:none;border:0;border-radius:999px;padding:9px 16px;background:var(--rose);color:#fff;font:inherit;font-size:14px;font-weight:700;cursor:pointer;min-height:40px}
@media (max-width:759px){
 .kn-pk-in{top:auto;left:0;right:0;width:auto;height:88vh;height:88dvh;border-radius:18px 18px 0 0;transform:translateY(100%)}
 .kn-pk-grab{display:block;width:44px;height:5px;border-radius:5px;background:var(--line);margin:8px auto 0}
 .kn-pk-h{padding:8px 14px 12px;border-radius:18px 18px 0 0}
 .kn-pk-f span{display:none}.kn-pk-open{flex:1}
 .kn-crumb{margin-bottom:-26px;font-size:12.5px}
}
@media (prefers-reduced-motion: reduce){.kn-pk-in,.kn-pk-bg{transition:none}}
@media print{.kn-pk,.kn-pill,.kn-crumb{display:none!important}}
`;
const s=document.createElement('style'); s.textContent=css; document.head.appendChild(s);
})();
