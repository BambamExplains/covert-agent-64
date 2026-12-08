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
