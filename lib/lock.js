// Covert Agent 64 — Missions 1-2 free, Mission 3 free preview (until the jump), Missions 3-20 unlocked with a code (given after the $1.99 payment)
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
  var css='#pw{position:fixed;inset:0;z-index:100;display:flex;align-items:center;justify-content:center;background:rgba(6,8,6,.9);font-family:system-ui,-apple-system,"Segoe UI",Roboto,Arial,sans-serif;padding:12px;box-sizing:border-box;overflow:auto;-webkit-overflow-scrolling:touch}'+
    '#pw *{box-sizing:border-box}'+
    '#pw .card{background:#14171a;color:#eef0f2;max-width:460px;width:100%;margin:auto;padding:22px;border:1px solid #2c3238;border-radius:14px;box-shadow:0 20px 60px rgba(0,0,0,.6)}'+
    '#pw .eyebrow{font-size:12px;font-weight:700;letter-spacing:2px;color:#c9a64a;text-transform:uppercase;margin-bottom:6px}'+
    '#pw h2{margin:0 0 4px;font-weight:800;font-size:26px;line-height:1.15;color:#fff}'+
    '#pw .sub{font-size:14px;color:#9aa3ab;margin:0 0 14px}'+
    '#pw .thumbs{display:grid;grid-template-columns:repeat(4,1fr);gap:6px;margin:0 0 16px}#pw .thumbs img{width:100%;aspect-ratio:16/10;object-fit:cover;border-radius:6px;display:block;border:1px solid #2c3238}'+
    '#pw ul{list-style:none;margin:0 0 16px;padding:0}'+
    '#pw li{font-size:15px;font-weight:600;line-height:1.35;margin:0 0 8px;padding-left:26px;position:relative;color:#e3e6e9}'+
    '#pw li:before{content:"";position:absolute;left:2px;top:4px;width:12px;height:7px;border-left:2.5px solid #5fbf6b;border-bottom:2.5px solid #5fbf6b;transform:rotate(-45deg)}'+
    '#pw .pricebox{display:flex;align-items:baseline;gap:8px;margin:0 0 2px}'+
    '#pw .pricebox b{font-size:40px;font-weight:800;color:#fff;line-height:1}'+
    '#pw .pricebox span{font-size:14px;font-weight:600;color:#9aa3ab}'+
    '#pw .launch{font-size:13px;color:#c9a64a;margin:0 0 14px}'+
    '#pw .buybtn{display:block;width:100%;padding:16px 12px;border:0;border-radius:10px;background:#f0c24b;color:#111;font-size:18px;font-weight:800;cursor:pointer}#pw .buybtn:hover{background:#ffd25c}#pw .buybtn:disabled{opacity:.7}'+
    '#pw .codebtn{display:block;width:100%;margin-top:10px;padding:14px 12px;border:2px solid #f0c24b;border-radius:10px;background:transparent;color:#f0c24b;font-size:17px;font-weight:800;cursor:pointer}#pw .codebtn:hover{background:rgba(240,194,75,.1)}'+
    '#pw .secure{display:block;text-align:center;font-size:13px;line-height:1.5;color:#9aa3ab;margin-top:9px}'+
    '#pw .secure i{font-style:italic;font-weight:800;color:#fff}#pw .secure i b{color:#3b9cff}'+
    '#pw .lock{display:inline-block;vertical-align:-1px;margin-right:6px;width:11px;height:9px;border:2px solid #9aa3ab;border-radius:2px;position:relative}#pw .lock:before{content:"";position:absolute;left:1px;top:-7px;width:5px;height:6px;border:2px solid #9aa3ab;border-bottom:0;border-radius:4px 4px 0 0}'+
    '#pw .have{margin-top:16px;padding-top:14px;border-top:1px solid #2c3238;font-size:13px;color:#9aa3ab}'+
    '#pw .row{display:flex;gap:6px;margin-top:8px}#pw input{flex:1;min-width:0;padding:11px;border:1px solid #3a4148;border-radius:8px;background:#0d0f11;color:#fff;font:600 15px "Courier New",monospace;letter-spacing:1px;text-transform:uppercase}'+
    '#pw .row button{padding:11px 14px;border:1px solid #3a4148;border-radius:8px;background:#22272c;color:#fff;font-size:14px;font-weight:700;cursor:pointer}'+
    '#pw .msg{min-height:18px;font-size:14px;font-weight:600;margin-top:8px;color:#ff8a80}#pw .back{display:inline-block;margin-top:10px;font-size:14px;font-weight:600;color:#9aa3ab;text-decoration:none}'+
    '@media (min-width:760px){#pw .card{max-width:880px;display:grid;grid-template-columns:1.15fr 1fr;gap:28px;align-items:start}}'+
    '@media (max-height:520px){#pw h2{font-size:21px}#pw .thumbs{display:none}#pw li{font-size:14px;margin-bottom:5px}#pw .pricebox b{font-size:32px}#pw .card{padding:16px}}'+
    '.lockTag{position:absolute;left:6px;top:6px;background:rgba(14,16,12,.85);color:#f4e9a0;font:bold 10px "Courier New",monospace;letter-spacing:1px;padding:3px 6px;border:1px solid #b8a36a;z-index:3}'+
    '#unlockBar{position:fixed;right:3.6vw;top:1.2vh;z-index:20;display:flex;gap:8px}#unlockBar button{font:bold clamp(10px,1.8vh,13px) "Courier New",monospace;letter-spacing:2px;padding:.9vh 1.2vw;border:2px solid #f2c14e;background:#2a2416;color:#f4e9a0;cursor:pointer}#unlockBar button.ghost{border-color:#5a5f48;background:transparent;color:#b8a36a}';
  function buy(btn){ if(btn){ btn.disabled=true; btn.textContent='Opening secure checkout…'; }
    var claim=rid(16); ls(K_CLAIM,claim); var o=location.origin, here=location.href.split('#')[0];
    var f=document.createElement('form'); f.method='POST'; f.action='https://www.paypal.com/cgi-bin/webscr';
    var v={cmd:'_xclick',business:PP_BUSINESS,item_name:'Covert Agent 64 - Full Game (lifetime unlock)',item_number:'CA64-FULL',amount:AMOUNT,currency_code:CUR,quantity:'1',no_shipping:'1',no_note:'1',
      custom:claim,'return':o+'/unlock.html?c='+claim,cancel_return:here,notify_url:o+'/api/ipn',rm:'1',landing_page:'billing',solution_type:'Sole',cbt:'Return to Covert Agent 64 and get your code',charset:'utf-8'};
    for(var k in v){ var i=document.createElement('input'); i.type='hidden'; i.name=k; i.value=v[k]; f.appendChild(i); }
    document.body.appendChild(f); f.submit(); }
  function useCode(c){ return fetch('/api/unlock',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({code:c,device:device()})})
      .then(function(r){ return r.json().then(function(j){ j.status=r.status; return j; }); })
      .then(function(j){ if(!j.ok){ var e=new Error(j.error||'bad'); e.info=j; throw e; }
        return decryptMission(4,j.key).then(function(){ ls(K_KEY,j.key); ls(K_CODE,c); return j; }); }); }
  function codeErr(e){ var t=e&&e.message; if(t==='limit') return 'That code is already being used on 3 devices. Each code works on up to 3 devices.';
    if(t==='revoked') return 'That code has been switched off. Contact us if you think that\'s a mistake.';
    if(t==='unknown') return 'That code wasn\'t recognised. Check it and try again.'; return 'Couldn\'t check that code. Check your connection and try again.'; }
  function addCss(){ var s=document.createElement('style'); s.textContent=css; document.head.appendChild(s); }
  function paywall(opts){ opts=opts||{}; addCss(); var d=document.getElementById('pw'); if(d) d.remove(); d=document.createElement('div'); d.id='pw';
    d.innerHTML='<div class="card"><div class="left">'+
      '<div class="eyebrow">Covert Agent 64 · Full game</div>'+
      (opts.preview?'<h2>Want to see where you land?</h2>':'<h2>Unlock all 20 missions</h2>')+
      '<div class="sub">'+(opts.preview?'That\'s the end of the free preview. Unlock the full game to finish the jump and play every mission.':(opts.n?'Mission '+opts.n+' is part of the full game. ':'')+'You\'ve played the free missions — the full campaign continues from here.')+'</div>'+
      '<div class="thumbs"><img src="img/m3.jpg" alt=""><img src="img/m6.jpg" alt=""><img src="img/m10.jpg" alt=""><img src="img/m4.jpg" alt=""></div>'+
      '<ul><li>All 20 missions, unlocked straight away</li>'+
      '<li>Pay once, keep it for life</li>'+
      '<li>New levels and updates included free</li>'+
      '<li>No subscriptions, no ads, no in-game upgrades</li></ul>'+
      '</div><div class="right">'+
      '<div class="pricebox"><b>'+PRICE+'</b><span>AUD · one-off payment</span></div>'+
      '<div class="launch">Launch price — it goes up to $9.99 after launch.</div>'+
      '<button class="buybtn" id="pwBuy">Purchase now — '+PRICE+'</button>'+
      '<button class="codebtn" id="pwHave">I have a code</button>'+
      '<div class="secure"><span class="lock"></span>Secure checkout by <i>Pay<b>Pal</b></i> · card or PayPal account</div>'+
      '<div class="have" id="pwCodeBox" style="display:none">Enter the code you got after buying:'+
      '<div class="row"><input id="pwCode" placeholder="CA64-XXXX-XXXX-XXXX" autocomplete="off" spellcheck="false"><button id="pwGo">Unlock</button></div>'+
      '<div class="msg" id="pwMsg"></div></div><a class="back" href="index.html">‹ Back to missions</a>'+(opts.closable?' &nbsp;·&nbsp; <a class="back" href="#" id="pwX">Close</a>':'')+'</div></div>';
    document.body.appendChild(d);
    $('pwBuy').onclick=function(){ buy($('pwBuy')); };
    $('pwHave').onclick=function(){ $('pwCodeBox').style.display='block'; $('pwHave').style.display='none'; setTimeout(function(){ $('pwCode').focus(); },30); };
    $('pwCode').addEventListener('keydown',function(e){ if(e.key==='Enter') $('pwGo').click(); });
    if($('pwX')) $('pwX').onclick=function(e){ e.preventDefault(); d.remove(); };
    $('pwGo').onclick=function(){ var c=norm($('pwCode').value); if(!c){ $('pwMsg').textContent='That doesn\'t look like a code — it\'s CA64- then 12 letters/numbers.'; return; }
      $('pwMsg').style.color='#9be59b'; $('pwMsg').textContent='Checking…';
      useCode(c).then(function(){ $('pwMsg').textContent='Unlocked!'; setTimeout(function(){ location.reload(); },400); })
        .catch(function(e){ $('pwMsg').style.color='#ff8a80'; $('pwMsg').textContent=codeErr(e); }); }; }
  window.CA64={
    load:function(n){ var c=getKey(); var cl0=ls(K_CLAIM); if(!c&&cl0){ fetch('/api/claim?id='+encodeURIComponent(cl0),{cache:'no-store'}).then(function(r){ return r.json(); }).then(function(j){ if(j.ok) location.href='unlock.html?c='+cl0; }).catch(function(){}); } if(!c){ $('ld')&&($('ld').style.display='none'); paywall({n:n}); return; }
      decryptMission(n,c).then(function(html){ var k=html.lastIndexOf('</body>'); html=k>0?html.slice(0,k)+'<script src="lib/fix.js"></script>'+html.slice(k):html+'<script src="lib/fix.js"></script>'; document.open(); document.write(html); document.close(); })
        .catch(function(){ ls(K_KEY,null); $('ld')&&($('ld').style.display='none'); paywall({n:n}); }); },
    menu:function(){ addCss(); var unlocked=!!getKey();
      // paid but didn't come back through PayPal's return page? pick the unlock up here
      var cl=ls(K_CLAIM); if(!unlocked&&cl){ fetch('/api/claim?id='+encodeURIComponent(cl),{cache:'no-store'}).then(function(r){ return r.json(); }).then(function(j){ if(j.ok){ location.href='unlock.html?c='+cl; } }).catch(function(){}); }
      function tag(){ if(unlocked) return; document.querySelectorAll('#grid .tile').forEach(function(t){ var i=+t.dataset.i; if(i>1&&!t.querySelector('.lockTag')){ var g=document.createElement('div'); g.className='lockTag'; g.textContent=i===2?'▶ FREE PREVIEW':'🔒 FULL GAME'; if(i===2) g.style.background='#1f6b35'; t.appendChild(g); } }); }
      tag(); setTimeout(tag,300);
      if(!unlocked){ var b=document.createElement('div'); b.id='unlockBar'; b.innerHTML='<button id="ubBuy">UNLOCK ALL — '+PRICE+'</button><button class="ghost" id="ubCode">I HAVE A CODE</button>'; document.body.appendChild(b); try{ document.querySelector('#top span').style.visibility='hidden'; }catch(e){}
        $('ubBuy').onclick=function(){ paywall({closable:true}); }; $('ubCode').onclick=function(){ paywall({closable:true}); $('pwHave').click(); }; } },
    preview:function(n,secs){ if(getKey()) return; var started=0, done=false;
      var iv=setInterval(function(){ var st; try{ st=window.__m3&&window.__m3.state; }catch(e){}
        if(st==='play'){ if(!started) started=Date.now(); } else if(!done) started=0;
        if(started&&!done&&Date.now()-started>secs*1000){ done=true; clearInterval(iv);
          var f=document.createElement('div'); f.style.cssText='position:fixed;inset:0;background:#000;opacity:0;transition:opacity 1.6s ease;z-index:2147483600;pointer-events:all';
          document.body.appendChild(f); requestAnimationFrame(function(){ f.style.opacity=1; });
          setTimeout(function(){ try{ window.__m3.state='preview'; }catch(e){} try{ (window.__acs||[]).forEach(function(c){ c.suspend&&c.suspend(); }); }catch(e){}
            try{ document.exitPointerLock&&document.exitPointerLock(); }catch(e){}
            paywall({n:n,preview:true}); var pw=$('pw'); if(pw) pw.style.zIndex=2147483601; },1800); } },250); },
    claimId:function(){ var m=/[?&]c=([A-Za-z0-9]+)/.exec(location.search); return (m&&m[1])||ls(K_CLAIM); },
    txId:function(){ var m=/[?&](?:tx|txn_id)=([A-Za-z0-9]+)/.exec(location.search); return m?m[1]:''; },
    useCode:useCode, codeErr:codeErr, norm:norm, getCode:getCode, buy:buy
  };
})();
