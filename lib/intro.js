// Covert Agent 64 — Bambam Explains intro (once per visit, tap to skip)
(function(){
  try{ if(sessionStorage.getItem('ca64intro')) return; sessionStorage.setItem('ca64intro','1'); }catch(e){}
  var css=document.createElement('style'); css.textContent=
   '#bbIntro{position:fixed;inset:0;z-index:2147483500;background:#000;display:flex;align-items:center;justify-content:center;overflow:hidden;cursor:pointer;transition:opacity .7s ease}'+
   '#bbIntro .s{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;opacity:0;transition:opacity .6s ease}'+
   '#bbIntro .s.on{opacity:1}'+
   '#bbIntro .glow{position:absolute;width:70vmin;height:70vmin;border-radius:50%;background:radial-gradient(circle,rgba(248,196,62,.28),rgba(248,196,62,0) 65%);filter:blur(4px);animation:bbPulse 2.4s ease-in-out infinite}'+
   '#bbIntro img{position:relative;width:min(62vw,420px);height:auto;transform:scale(.82);transition:transform 2.6s cubic-bezier(.2,.8,.2,1)}'+
   '#bbIntro .s.on img{transform:scale(1)}'+
   '#bbIntro .pre{position:relative;margin-top:2.4vh;font:700 clamp(11px,2.2vh,16px) "Courier New",monospace;letter-spacing:.7em;color:#cfc6a6;padding-left:.7em}'+
   '#bbIntro .t1{font:700 clamp(14px,3.4vh,26px) Oswald,Impact,"Arial Narrow",sans-serif;letter-spacing:.45em;color:#f2ead2;padding-left:.45em;text-align:center;transform:translateY(8px);transition:transform 2.4s ease}#bbIntro .s.on .t1{transform:none}'+
   '#bbIntro .t2{font:900 clamp(34px,11vh,96px) Oswald,Impact,"Arial Narrow",sans-serif;letter-spacing:.06em;color:#fff;text-align:center;text-shadow:0 0 30px rgba(255,255,255,.18);transform:scale(1.25);opacity:0;transition:transform .5s cubic-bezier(.2,1.4,.3,1),opacity .3s}'+
   '#bbIntro .t2 b{color:#e0262b;text-shadow:0 0 28px rgba(224,38,43,.45)}'+
   '#bbIntro .s.on .t2{transform:scale(1);opacity:1}'+
   '#bbIntro .bar{width:0;height:3px;background:#d8b24a;margin-top:1.8vh;transition:width 1.1s ease .25s}#bbIntro .s.on .bar{width:min(60vw,520px)}'+
   '#bbIntro .skip{position:absolute;right:3vw;bottom:3vh;font:700 11px "Courier New",monospace;letter-spacing:.3em;color:#6f6a58}'+
   '@keyframes bbPulse{0%,100%{transform:scale(.92);opacity:.8}50%{transform:scale(1.05);opacity:1}}';
  document.head.appendChild(css);
  var d=document.createElement('div'); d.id='bbIntro';
  d.innerHTML='<div class="s" id="bbA"><div class="t1">A BAMBAM EXPLAINS PROJECT</div></div>'+
    '<div class="s" id="bbB"><div class="t2">COVERT<b>64</b></div></div>'+
    '<div class="skip">TAP TO SKIP</div>';
  (document.body||document.documentElement).appendChild(d);
  var T=[], gone=false;
  function end(){ if(gone) return; gone=true; T.forEach(clearTimeout); d.style.opacity=0; setTimeout(function(){ d.remove(); },750); }
  d.addEventListener('click',end); d.addEventListener('touchend',function(e){ e.preventDefault(); end(); });
  addEventListener('keydown',function k(){ end(); removeEventListener('keydown',k); });
  var A=d.querySelector('#bbA'), B=d.querySelector('#bbB');
  T.push(setTimeout(function(){ A.classList.add('on'); },300));
  T.push(setTimeout(function(){ A.classList.remove('on'); },2900));
  T.push(setTimeout(function(){ B.classList.add('on'); },3500));
  T.push(setTimeout(end,6200));
})();
