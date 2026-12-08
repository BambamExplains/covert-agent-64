// Covert Agent 64 — Mission 1 free, Missions 2-20 unlocked with a code (given after the $1.99 payment)
(function(){
  var PP_CLIENT = 'BAAC29SnS80hOBuBgv4Nf11TtSyBiM0-0vwSTRPdd7T2lOm5MCHjBdJyUsyKWUY-Y7jaDCjiwQKYH2SJHc'; // PayPal (public id)
  var PP_BTN = 'LQSQLXC42ZNDC';              // PayPal hosted button: Covert Agent 64 - Full Game, $1.99 AUD
  var PRICE = '$1.99';
  var KEYNAME = 'ca64code';
  function $(id){ return document.getElementById(id); }
  function getCode(){ try{ return localStorage.getItem(KEYNAME)||''; }catch(e){ return ''; } }
  function setCode(c){ try{ localStorage.setItem(KEYNAME,c); }catch(e){} }
  function norm(c){ c=(c||'').toUpperCase().replace(/[^A-Z0-9]/g,''); if(c.indexOf('CA64')===0) c=c.slice(4); if(c.length!==12) return ''; return 'CA64-'+c.slice(0,4)+'-'+c.slice(4,8)+'-'+c.slice(8,12); }
  function b64(s){ var b=atob(s), u=new Uint8Array(b.length); for(var i=0;i<b.length;i++) u[i]=b.charCodeAt(i); return u; }
  function keyFor(code){ var enc=new TextEncoder();
    return crypto.subtle.importKey('raw',enc.encode(code),'PBKDF2',false,['deriveKey']).then(function(base){
      return crypto.subtle.deriveKey({name:'PBKDF2',salt:b64(window.CA64_SALT),iterations:150000,hash:'SHA-256'},base,{name:'AES-GCM',length:256},false,['decrypt']); }); }
  function decryptMission(n,code){
    return Promise.all([keyFor(code),fetch('m/m'+n+'.bin').then(function(r){ if(!r.ok) throw new Error('missing'); return r.arrayBuffer(); })]).then(function(a){
      var buf=new Uint8Array(a[1]); return crypto.subtle.decrypt({name:'AES-GCM',iv:buf.slice(0,12)},a[0],buf.slice(12)); }).then(function(pt){ return new TextDecoder().decode(pt); }); }
  var css='#pw{position:fixed;inset:0;z-index:100;display:flex;align-items:center;justify-content:center;background:rgba(8,10,6,.88);font-family:"Courier New",monospace;padding:14px;box-sizing:border-box;overflow:auto}'+
    '#pw .card{background:#efe6c8;color:#2a2416;max-width:440px;width:100%;padding:22px 22px 18px;border:1px solid #b8a36a;box-shadow:0 10px 40px #000;position:relative}'+
    '#pw .stamp{position:absolute;right:14px;top:12px;border:2px solid #b3261e;color:#b3261e;font:bold 11px "Courier New";padding:3px 7px;transform:rotate(6deg);letter-spacing:2px}'+
    '#pw h2{margin:0 0 4px;font:900 22px Impact,"Arial Black",sans-serif;letter-spacing:1px}'+
    '#pw .sub{font-size:12px;letter-spacing:2px;color:#6b5a2e;margin-bottom:12px}'+
    '#pw p{font-size:13px;line-height:1.5;margin:0 0 12px}'+
    '#pw .buy{display:block;width:100%;padding:14px;background:#2a2416;color:#f4e9a0;border:0;font:bold 16px "Courier New";letter-spacing:3px;cursor:pointer;text-align:center;text-decoration:none;box-sizing:border-box}'+
    '#pw .row{display:flex;gap:6px;margin-top:12px}#pw input{flex:1;min-width:0;padding:10px;border:1px solid #8a7a50;background:#fffaea;font:bold 14px "Courier New";letter-spacing:2px;text-transform:uppercase}'+
    '#pw .row button{padding:10px 12px;border:1px solid #2a2416;background:#d8c990;font:bold 12px "Courier New";letter-spacing:1px;cursor:pointer}'+
    '#pw .msg{min-height:16px;font-size:12px;margin-top:8px;color:#b3261e}#pw .back{display:inline-block;margin-top:12px;font-size:12px;color:#5a4c2c;letter-spacing:1px}'+
    '.lockTag{position:absolute;left:6px;top:6px;background:rgba(14,16,12,.85);color:#f4e9a0;font:bold 10px "Courier New",monospace;letter-spacing:1px;padding:3px 6px;border:1px solid #b8a36a;z-index:3}'+
    '#unlockBar{position:fixed;right:3.6vw;top:1.2vh;z-index:20;display:flex;gap:8px}#unlockBar button{font:bold clamp(10px,1.8vh,13px) "Courier New",monospace;letter-spacing:2px;padding:.9vh 1.2vw;border:2px solid #f2c14e;background:#2a2416;color:#f4e9a0;cursor:pointer}#unlockBar button.ghost{border-color:#5a5f48;background:transparent;color:#b8a36a}';
  var ppLoading=null;
  function loadPP(ok,fail){ if(window.paypal&&window.paypal.HostedButtons){ ok(); return; }
    if(!ppLoading){ ppLoading=new Promise(function(res,rej){ var sc=document.createElement('script');
      sc.src='https://www.paypal.com/sdk/js?client-id='+PP_CLIENT+'&components=hosted-buttons&disable-funding=venmo&currency=AUD';
      sc.onload=res; sc.onerror=function(){ ppLoading=null; rej(); }; document.head.appendChild(sc); }); }
    ppLoading.then(ok,fail); }
  function addCss(){ var s=document.createElement('style'); s.textContent=css; document.head.appendChild(s); }
  function paywall(opts){ opts=opts||{}; addCss(); var d=document.getElementById('pw'); if(d) d.remove(); d=document.createElement('div'); d.id='pw';
    d.innerHTML='<div class="card"><div class="stamp">CLASSIFIED</div><h2>UNLOCK THE FULL GAME</h2><div class="sub">MISSIONS 2 – 20 · ONE-OFF '+PRICE+'</div>'+
      '<p>'+(opts.n?'Mission '+opts.n+' is part of the full game. ':'')+'You\'ve played Mission 1 free. Unlock all 19 remaining missions — helicopter raids, a HALO jump, the missile silo, the jet escape, the car chase, the armoured train and the final assault on Kaldera. Pay once, no ads, yours to keep.</p>'+
      '<div id="paypal-container-'+PP_BTN+'" style="margin-top:10px;min-height:46px;font-size:12px;text-align:center">Loading secure checkout…</div>'+
      '<div style="font-size:11px;color:#6b5a2e;text-align:center;margin-top:2px">Pay by card, Apple Pay or PayPal. Your missions unlock straight after.</div>'+
      '<div class="row"><input id="pwCode" placeholder="CA64-XXXX-XXXX-XXXX" autocomplete="off" spellcheck="false"><button id="pwGo">USE CODE</button></div>'+
      '<div class="msg" id="pwMsg"></div><a class="back" href="index.html">◂ BACK TO MISSION SELECT</a>'+(opts.closable?' &nbsp; <a class="back" href="#" id="pwX">CLOSE</a>':'')+'</div>';
    document.body.appendChild(d);
    loadPP(function(){ var box=$('paypal-container-'+PP_BTN); if(!box) return; box.textContent='';
      try{ paypal.HostedButtons({hostedButtonId:PP_BTN}).render('#paypal-container-'+PP_BTN); }catch(e){ box.textContent='Checkout failed to load. Refresh and try again.'; } },
      function(){ var box=$('paypal-container-'+PP_BTN); if(box) box.textContent='Checkout failed to load. Check your connection and refresh.'; });
    if($('pwX')) $('pwX').onclick=function(e){ e.preventDefault(); d.remove(); };
    $('pwGo').onclick=function(){ var c=norm($('pwCode').value); if(!c){ $('pwMsg').textContent='That doesn\'t look like a code — it\'s CA64- then 12 letters/numbers.'; return; }
      $('pwMsg').style.color='#2a2416'; $('pwMsg').textContent='Checking…';
      decryptMission(2,c).then(function(){ setCode(c); $('pwMsg').textContent='Unlocked!'; setTimeout(function(){ if(opts.n) location.reload(); else { d.remove(); location.reload(); } },400); })
        .catch(function(){ $('pwMsg').style.color='#b3261e'; $('pwMsg').textContent='That code didn\'t work. Check it and try again.'; }); }; }
  window.CA64={
    load:function(n){ var c=getCode(); if(!c){ $('ld')&&($('ld').style.display='none'); paywall({n:n}); return; }
      decryptMission(n,c).then(function(html){ var k=html.lastIndexOf('</body>'); html=k>0?html.slice(0,k)+'<script src="lib/fix.js"></script>'+html.slice(k):html+'<script src="lib/fix.js"></script>'; document.open(); document.write(html); document.close(); })
        .catch(function(){ try{ localStorage.removeItem(KEYNAME); }catch(e){} $('ld')&&($('ld').style.display='none'); paywall({n:n}); }); },
    menu:function(){ addCss(); var unlocked=!!getCode();
      function tag(){ if(unlocked) return; document.querySelectorAll('#grid .tile').forEach(function(t){ var i=+t.dataset.i; if(i>0&&!t.querySelector('.lockTag')){ var g=document.createElement('div'); g.className='lockTag'; g.textContent='🔒 FULL GAME'; t.appendChild(g); } }); }
      tag(); setTimeout(tag,300);
      if(!unlocked){ var b=document.createElement('div'); b.id='unlockBar'; b.innerHTML='<button id="ubBuy">UNLOCK ALL — '+PRICE+'</button><button class="ghost" id="ubCode">I HAVE A CODE</button>'; document.body.appendChild(b); try{ document.querySelector('#top span').style.visibility='hidden'; }catch(e){}
        $('ubBuy').onclick=function(){ paywall({closable:true}); }; $('ubCode').onclick=function(){ paywall({closable:true}); setTimeout(function(){ $('pwCode').focus(); },50); }; } },
    unlockFromUrl:function(){ var m=/[#&?]c=([A-Za-z0-9-]+)/.exec(location.hash+location.search); return m?norm(m[1]):''; },
    tryCode:function(c){ return decryptMission(2,c).then(function(){ setCode(c); return true; }); }
  };
})();
