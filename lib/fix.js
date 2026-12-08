// Covert Agent 64 — shared fixes: mini-map back on, end-of-mission buttons always reachable on phones
if(/github\.io$/.test(location.hostname)){ location.replace('https://covert-agent-64.pages.dev'+location.pathname.replace(/^\/covert-agent-64/,'')+location.search+location.hash); }
(function(){
  var css=document.createElement('style');
  css.textContent=
    '#radar{display:block!important;opacity:.92}'+
    '#end .dossier .go{margin:6px 0!important}';
  document.head.appendChild(css);
  function moveBtns(){
    var st=document.getElementById('endStats'); if(!st||!st.parentNode) return;
    var nb=document.getElementById('nextBtn'), ab=document.getElementById('againBtn');
    if(nb) st.parentNode.insertBefore(nb,st);
    if(ab) st.parentNode.insertBefore(ab,st);
  }
  if(document.readyState==='loading') document.addEventListener('DOMContentLoaded',moveBtns); else moveBtns();
})();

// Phones: go landscape. Android: fullscreen + orientation lock on first tap. iPhone: can't be forced, so show a "turn your phone" screen in portrait.
(function(){
  var touch=('ontouchstart' in window)||navigator.maxTouchPoints>0; if(!touch) return;
  function lock(){ try{ if(screen.orientation&&screen.orientation.lock) screen.orientation.lock('landscape').catch(function(){}); }catch(e){} }
  function goFull(){ var el=document.documentElement;
    try{ if(!document.fullscreenElement&&!document.webkitFullscreenElement){ var f=el.requestFullscreen||el.webkitRequestFullscreen; if(f){ var r=f.call(el,{navigationUI:'hide'}); if(r&&r.then) r.then(lock).catch(function(){}); else lock(); } } else lock(); }catch(e){} }
  document.addEventListener('fullscreenchange',lock); document.addEventListener('webkitfullscreenchange',lock);
  var once=function(){ goFull(); }; addEventListener('touchend',once,{passive:true}); addEventListener('click',once);
  var st=document.createElement('style'); st.textContent=
    '#rotateMsg{position:fixed;inset:0;z-index:2147483000;display:none;flex-direction:column;align-items:center;justify-content:center;gap:18px;background:#0e100c;color:#fff;font:700 20px system-ui,-apple-system,Arial,sans-serif;text-align:center;padding:24px}'+
    '#rotateMsg small{font-weight:500;font-size:14px;color:#9aa3ab;max-width:280px;line-height:1.45}'+
    '#rotateMsg .ph{width:46px;height:78px;border:4px solid #f0c24b;border-radius:10px;animation:rotPh 1.8s ease-in-out infinite}'+
    '@keyframes rotPh{0%,25%{transform:rotate(0)}60%,100%{transform:rotate(-90deg)}}'+
    '@media (orientation:portrait){#rotateMsg.on{display:flex}}';
  document.head.appendChild(st);
  function mk(){ if(document.getElementById('rotateMsg')) return; var d=document.createElement('div'); d.id='rotateMsg'; d.className='on';
    d.innerHTML='<div class="ph"></div><div>Turn your phone sideways</div><small>Covert Agent 64 plays in landscape. If it won’t turn, switch off your phone’s rotation lock.</small>';
    d.addEventListener('click',goFull); (document.body||document.documentElement).appendChild(d); }
  if(document.body) mk(); else document.addEventListener('DOMContentLoaded',mk);
})();
