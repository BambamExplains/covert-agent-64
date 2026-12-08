// Covert Agent 64 — Mission 1 free, Missions 2-20 unlocked with a code (given after the $1.99 payment)
if(/github\.io$/.test(location.hostname)){ location.replace('https://covert-agent-64.pages.dev'+location.pathname.replace(/^\/covert-agent-64/,'')+location.search+location.hash); }
(function(){
  var PP_BUSINESS = 'tgf.fundraising.au@gmail.com'; // PayPal account that receives the money
  var PRICE = '$1.99', AMOUNT = '1.99', CUR = 'AUD';
  var K_KEY='ca64k', K_CODE='ca64code', K_DEV='ca64dev', K_CLAIM='ca64claim';
  function $(id){ return document.getElementById(id); }
  function ls(k,v){ try{ if(v===undefined) return localStorage.getItem(k)||''; if(v===null) localStorage.removeItem(k); else localStorage.setItem(k,v); }catch(e){ return ''; } }
  function rid(n){ var a=new Uint8Array(n||16); crypto.getRandomValues(a); return Array.prototype.map.call(a,function(x){ return ('0'+x.toString(16)).slice(-2); }).join(''); }
  function device(){ var d=ls(K_DEV); if(!d){ d=rid(12); ls(K_DEV,d); } return d; }
  function getCode(){ return ls(K_CODE); }
  function getKey(){ return ls(K_KEY); }
  function norm(c){ c=(c||'').toUpperCase().replace(/[^A-Z0-9]/g,''); if(c.indexOf('CA64')===0) c=c.slice(4); if(c.length!==12) return ''; return 'CA64-'+c.slice(0,4)+'-'+c.slice(4,8)+'-'+c.slice(8,12); }
  function b64(s){ var b=atob(s), u=new Uint8Array(b.length); for(var i=0;i<b.length;i++) u[i]=b.charCodeAt(i); return u; }
  function keyFor(code){ var enc=new TextEncoder();
    return crypto.subtle.importKey('raw',enc.encode(code),'PBKDF2',false,['deriveKey']).then(function(base){
      return crypto.subtle.deriveKey({name:'PBKDF2',salt:b64(window.CA64_SALT),iterations:150000,hash:'SHA-256'},base,{name:'AES-GCM',length:256},false,['decrypt']); }); }
  function decryptMission(n,key){
    return Promise.all([keyFor(key),fetch('m/m'+n+'.bin').then(function(r){ if(!r.ok) throw new Error('missing'); return r.arrayBuffer(); })]).then(function(a){
      var buf=new Uint8Array(a[1]); return crypto.subtle.decrypt({name:'AES-GCM',iv:buf.slice(0,12)},a[0],buf.slice(12)); }).then(function(pt){ return new TextDecoder().decode(pt); }); }
  var css='#pw{position:fixed;inset:0;z-index:100;display:flex;align-items:center;justify-content:center;background:rgba(4,5,3,.93);font-family:system-ui,-apple-system,"Segoe UI",Roboto,Arial,sans-serif;padding:12px;box-sizing:border-box;overflow:auto;-webkit-overflow-scrolling:touch}'+
    '#pw *{box-sizing:border-box}'+
    '#pw .card{background:linear-gradient(160deg,#1b1e15,#0e100b);color:#fff;max-width:460px;width:100%;margin:auto;padding:20px;border:3px solid #f2c14e;border-radius:10px;box-shadow:0 0 0 1px #000,0 18px 60px #000;position:relative}'+
    '#pw .ribbon{display:inline-block;background:#e0251b;color:#fff;font:900 13px Impact,"Arial Black",sans-serif;letter-spacing:2px;padding:5px 10px;border-radius:4px;margin-bottom:10px;animation:pwPulse 1.6s ease-in-out infinite}'+
    '@keyframes pwPulse{50%{transform:scale(1.05);box-shadow:0 0 18px #e0251b}}'+
    '#pw h2{margin:0 0 10px;font:900 30px/1.05 Impact,"Arial Black",sans-serif;letter-spacing:1px;color:#fff;text-transform:uppercase}'+
    '#pw .price{display:flex;align-items:flex-end;gap:10px;margin:0 0 4px}'+
    '#pw .price b{font:900 54px/0.9 Impact,"Arial Black",sans-serif;color:#f2c14e}'+
    '#pw .price span{font-weight:800;font-size:15px;line-height:1.25;color:#fff}'+
    '#pw .later{font-size:15px;font-weight:700;color:#ff8a80;margin:4px 0 14px}'+
    '#pw .later s{color:#bbb}'+
    '#pw ul{list-style:none;margin:0 0 14px;padding:0}'+
    '#pw li{font-size:17px;font-weight:700;line-height:1.3;margin:0 0 9px;padding-left:30px;position:relative;color:#fff}'+
    '#pw li:before{content:"\\2714";position:absolute;left:0;top:0;width:22px;height:22px;border-radius:50%;background:#2fbf4a;color:#fff;font-size:13px;line-height:22px;text-align:center}'+
    '#pw .honest{font:900 18px Impact,"Arial Black",sans-serif;letter-spacing:1px;color:#f2c14e;margin:2px 0 14px;text-transform:uppercase}'+
    '#pw .buybtn{display:block;width:100%;padding:18px 12px;border:0;border-radius:8px;background:linear-gradient(#ffd34d,#f2b51e);color:#111;font:900 22px Impact,"Arial Black",sans-serif;letter-spacing:1px;cursor:pointer;box-shadow:0 4px 0 #a87a08,0 0 24px rgba(242,193,78,.45)}#pw .buybtn:active{transform:translateY(2px);box-shadow:0 2px 0 #a87a08}#pw .buybtn:disabled{opacity:.7}'+
    '#pw .paynote2{font-size:13px;font-weight:600;color:#ddd;text-align:center;margin-top:8px;line-height:1.4}'+
    '#pw .paybox{background:#fff;border-radius:8px;padding:12px 12px 8px;color:#222}'+
    '#pw .paynote{font-size:13px;font-weight:600;color:#333;text-align:center;margin-top:4px}'+
    '#pw .row{display:flex;gap:6px;margin-top:14px}#pw input{flex:1;min-width:0;padding:12px;border:2px solid #f2c14e;border-radius:6px;background:#0b0c09;color:#fff;font:bold 15px "Courier New",monospace;letter-spacing:2px;text-transform:uppercase}'+
    '#pw .row button{padding:12px 14px;border:0;border-radius:6px;background:#f2c14e;color:#111;font:900 14px Impact,"Arial Black",sans-serif;letter-spacing:1px;cursor:pointer}'+
    '#pw .msg{min-height:18px;font-size:14px;font-weight:700;margin-top:8px;color:#ff8a80}#pw .back{display:inline-block;margin-top:8px;font-size:14px;font-weight:700;color:#cfc48a;letter-spacing:1px}'+
    '@media (min-width:760px){#pw .card{max-width:900px;display:grid;grid-template-columns:1.1fr 1fr;gap:24px;align-items:start}}'+
    '@media (max-height:520px){#pw h2{font-size:24px}#pw .price b{font-size:44px}#pw li{font-size:15px;margin-bottom:6px}#pw .card{padding:14px}}'+
    '.lockTag{position:absolute;left:6px;top:6px;background:rgba(14,16,12,.85);color:#f4e9a0;font:bold 10px "Courier New",monospace;letter-spacing:1px;padding:3px 6px;border:1px solid #b8a36a;z-index:3}'+
    '#unlockBar{position:fixed;right:3.6vw;top:1.2vh;z-index:20;display:flex;gap:8px}#unlockBar button{font:bold clamp(10px,1.8vh,13px) "Courier New",monospace;letter-spacing:2px;padding:.9vh 1.2vw;border:2px solid #f2c14e;background:#2a2416;color:#f4e9a0;cursor:pointer}#unlockBar button.ghost{border-color:#5a5f48;background:transparent;color:#b8a36a}';
  function buy(btn){ if(btn){ btn.disabled=true; btn.textContent='OPENING SECURE CHECKOUT…'; }
    var claim=rid(16); ls(K_CLAIM,claim); var o=location.origin, here=location.href.split('#')[0];
    var f=document.createElement('form'); f.method='POST'; f.action='https://www.paypal.com/cgi-bin/webscr';
    var v={cmd:'_xclick',business:PP_BUSINESS,item_name:'Covert Agent 64 - Full Game (lifetime unlock)',item_number:'CA64-FULL',amount:AMOUNT,currency_code:CUR,quantity:'1',no_shipping:'1',no_note:'1',
      custom:claim,'return':o+'/unlock.html?c='+claim,cancel_return:here,notify_url:o+'/api/ipn',rm:'1',cbt:'Return to Covert Agent 64 and get your code',charset:'utf-8'};
    for(var k in v){ var i=document.createElement('input'); i.type='hidden'; i.name=k; i.value=v[k]; f.appendChild(i); }
    document.body.appendChild(f); f.submit(); }
  function useCode(c){ return fetch('/api/unlock',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({code:c,device:device()})})
      .then(function(r){ return r.json().then(function(j){ j.status=r.status; return j; }); })
      .then(function(j){ if(!j.ok){ var e=new Error(j.error||'bad'); e.info=j; throw e; }
        return decryptMission(2,j.key).then(function(){ ls(K_KEY,j.key); ls(K_CODE,c); return j; }); }); }
  function codeErr(e){ var t=e&&e.message; if(t==='limit') return 'That code is already being used on 3 devices. Each code works on up to 3 devices.';
    if(t==='revoked') return 'That code has been switched off. Contact us if you think that\'s a mistake.';
    if(t==='unknown') return 'That code wasn\'t recognised. Check it and try again.'; return 'Couldn\'t check that code. Check your connection and try again.'; }
  function addCss(){ var s=document.createElement('style'); s.textContent=css; document.head.appendChild(s); }
  function paywall(opts){ opts=opts||{}; addCss(); var d=document.getElementById('pw'); if(d) d.remove(); d=document.createElement('div'); d.id='pw';
    d.innerHTML='<div class="card"><div class="left">'+
      '<div class="ribbon">LIMITED-TIME LAUNCH OFFER</div>'+
      '<h2>'+(opts.n?'Mission '+opts.n+' is locked':'Unlock the full game')+'</h2>'+
      '<div class="price"><b>'+PRICE+'</b><span>AUD<br>ONE-OFF</span></div>'+
      '<div class="later">Launch price only — goes up to $9.99 soon.</div>'+
      '<ul><li>All 19 remaining missions, unlocked instantly</li>'+
      '<li>Lifetime access — pay once, play forever</li>'+
      '<li>Every new level &amp; update added free</li>'+
      '<li>No subscriptions. No ads. No in-app upgrades.</li></ul>'+
      '<div class="honest">Just an honest game.</div>'+
      '</div><div class="right">'+
      '<button class="buybtn" id="pwBuy">UNLOCK NOW — '+PRICE+'</button>'+
      '<div class="paynote2">Secure checkout by PayPal · pay by card or PayPal account · your personal code appears straight after</div>'+
      '<div class="row"><input id="pwCode" placeholder="CA64-XXXX-XXXX-XXXX" autocomplete="off" spellcheck="false"><button id="pwGo">USE CODE</button></div>'+
      '<div class="msg" id="pwMsg"></div><a class="back" href="index.html">◂ BACK TO MISSIONS</a>'+(opts.closable?' &nbsp; <a class="back" href="#" id="pwX">CLOSE ✕</a>':'')+'</div></div>';
    document.body.appendChild(d);
    $('pwBuy').onclick=function(){ buy($('pwBuy')); };
    if($('pwX')) $('pwX').onclick=function(e){ e.preventDefault(); d.remove(); };
    $('pwGo').onclick=function(){ var c=norm($('pwCode').value); if(!c){ $('pwMsg').textContent='That doesn\'t look like a code — it\'s CA64- then 12 letters/numbers.'; return; }
      $('pwMsg').style.color='#9be59b'; $('pwMsg').textContent='Checking…';
      useCode(c).then(function(){ $('pwMsg').textContent='Unlocked!'; setTimeout(function(){ location.reload(); },400); })
        .catch(function(e){ $('pwMsg').style.color='#ff8a80'; $('pwMsg').textContent=codeErr(e); }); }; }
  window.CA64={
    load:function(n){ var c=getKey(); if(!c){ $('ld')&&($('ld').style.display='none'); paywall({n:n}); return; }
      decryptMission(n,c).then(function(html){ var k=html.lastIndexOf('</body>'); html=k>0?html.slice(0,k)+'<script src="lib/fix.js"></script>'+html.slice(k):html+'<script src="lib/fix.js"></script>'; document.open(); document.write(html); document.close(); })
        .catch(function(){ ls(K_KEY,null); $('ld')&&($('ld').style.display='none'); paywall({n:n}); }); },
    menu:function(){ addCss(); var unlocked=!!getKey();
      function tag(){ if(unlocked) return; document.querySelectorAll('#grid .tile').forEach(function(t){ var i=+t.dataset.i; if(i>0&&!t.querySelector('.lockTag')){ var g=document.createElement('div'); g.className='lockTag'; g.textContent='🔒 FULL GAME'; t.appendChild(g); } }); }
      tag(); setTimeout(tag,300);
      if(!unlocked){ var b=document.createElement('div'); b.id='unlockBar'; b.innerHTML='<button id="ubBuy">UNLOCK ALL — '+PRICE+'</button><button class="ghost" id="ubCode">I HAVE A CODE</button>'; document.body.appendChild(b); try{ document.querySelector('#top span').style.visibility='hidden'; }catch(e){}
        $('ubBuy').onclick=function(){ paywall({closable:true}); }; $('ubCode').onclick=function(){ paywall({closable:true}); setTimeout(function(){ $('pwCode').focus(); },50); }; } },
    claimId:function(){ var m=/[?&]c=([A-Za-z0-9]+)/.exec(location.search); return (m&&m[1])||ls(K_CLAIM); },
    txId:function(){ var m=/[?&](?:tx|txn_id)=([A-Za-z0-9]+)/.exec(location.search); return m?m[1]:''; },
    useCode:useCode, codeErr:codeErr, norm:norm, getCode:getCode, buy:buy
  };
})();
