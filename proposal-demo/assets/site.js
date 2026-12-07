/* TRUST proposal demo — shared runtime: language (AR/EN, RTL), nav, footer, WhatsApp, lightbox, reveal,
   and a tiny localStorage "backend" so forms on the site show up in the admin panel. */
(function(){
  var SCRIPT=document.currentScript, ASSETS=new URL('./',SCRIPT.src), ROOT=new URL('../',ASSETS);
  var D=window.TRUST_DATA, DICT=window.TRUST_I18N;

  /* ---------- storage ---------- */
  var store={
    get:function(k,d){try{var v=localStorage.getItem('trust_'+k);return v?JSON.parse(v):d}catch(e){return d}},
    set:function(k,v){try{localStorage.setItem('trust_'+k,JSON.stringify(v))}catch(e){}}
  };

  /* ---------- language ---------- */
  var lang=store.get('lang','en'),qlang=new URLSearchParams(location.search).get('lang');if(qlang==='ar'||qlang==='en'){lang=qlang;store.set('lang',lang)}
  var langFns=[];
  function t(k){var o=DICT[lang]||DICT.en;return o[k]!=null?o[k]:(DICT.en[k]!=null?DICT.en[k]:k)}
  function L(o){return o?(o[lang]||o.en):''}
  function apply(root){
    (root||document).querySelectorAll('[data-t]').forEach(function(el){el.innerHTML=t(el.getAttribute('data-t'))});
    (root||document).querySelectorAll('[data-tp]').forEach(function(el){el.placeholder=t(el.getAttribute('data-tp'))});
  }
  function setLang(l){
    lang=l;store.set('lang',l);
    document.documentElement.lang=l;document.documentElement.dir=l==='ar'?'rtl':'ltr';
    langFns.forEach(function(f){f(l)});apply();reveal();
    var ttl=document.body.getAttribute('data-title');if(ttl)document.title=t(ttl)+' · TRUST';
  }

  /* ---------- content helpers ---------- */
  function img(n){return new URL('../demo/shared/img/'+n+'.jpg',ROOT).href}
  function href(p){return new URL(p,ROOT).href}
  function imgs(p){var a=(p.extra||[]).slice();for(var i=1;i<=p.n;i++)a.push(p.img+'-'+i);return a}
  function projects(all){
    var added=store.get('added',[]),status=store.get('status',{});
    var list=D.projects.concat(added).map(function(p){var o=Object.assign({},p);o.status=status[p.id]||p.status||'live';return o});
    return all?list:list.filter(function(p){return p.status==='live'});
  }
  function project(id){return projects(true).filter(function(p){return p.id===id})[0]}
  function rates(){return store.get('rates',D.rates)}
  var SEED=[
    {id:'L1',name:'Abdullah A.',phone:'+966 5• ••• 2211',country:'KSA',type:'Villa / Palace',area:650,src:'Estimator',ref:'grand-majlis',msg:'Majlis + dining, Riyadh. Neo-classical.',stage:'new',at:'2026-12-06'},
    {id:'L2',name:'Noor K.',phone:'+974 •••• 4410',country:'Qatar',type:'Villa / Palace',area:480,src:'Instagram',msg:'Reception similar to the Doha project.',ref:'doha-reception',stage:'new',at:'2026-12-05'},
    {id:'L3',name:'Faisal R.',phone:'+966 5• ••• 7781',country:'KSA',type:'Garden',area:900,src:'WhatsApp',msg:'Pool garden with pergola.',stage:'contacted',at:'2026-12-03'},
    {id:'L4',name:'Khalid M.',phone:'+974 •••• 9012',country:'Qatar',type:'Office',area:220,src:'Google',msg:'CEO office + meeting room.',ref:'ceo-office',stage:'call',at:'2026-12-02'},
    {id:'L5',name:'Sara T.',phone:'+20 10• ••• 4521',country:'Egypt',type:'Apartment',area:380,src:'Website form',msg:'Full design, New Cairo.',stage:'call',at:'2026-12-01'},
    {id:'L6',name:'Omar S.',phone:'+966 5• ••• 0093',country:'KSA',type:'Villa / Palace',area:1400,src:'Referral',msg:'Full design package.',stage:'won',at:'2026-11-24'}
  ];
  function leads(){return store.get('leads',SEED)}
  function addLead(o){
    var l=leads();o.id='L'+Date.now();o.stage='new';o.at=new Date().toISOString().slice(0,10);l.unshift(o);store.set('leads',l);return o;
  }
  function fmt(n){return Math.round(n).toLocaleString(lang==='ar'?'ar-EG':'en-US')}

  /* ---------- chrome: nav, footer, whatsapp ---------- */
  var PAGES=[['home','index.html','nav.home'],['projects','projects.html','nav.projects'],['services','services.html','nav.services'],
    ['tours','tours.html','nav.tours'],['estimate','estimate.html','nav.estimate'],['about','about.html','nav.about'],['contact','contact.html','nav.contact']];
  var WA_SVG='<svg viewBox="0 0 32 32" aria-hidden="true"><path d="M16 3C9 3 3.3 8.6 3.3 15.6c0 2.4.7 4.7 1.9 6.7L3 29l6.9-2.1c1.9 1 4 1.6 6.1 1.6 7 0 12.7-5.6 12.7-12.6S23 3 16 3zm0 23.1c-1.9 0-3.8-.5-5.4-1.5l-.4-.2-4.1 1.3 1.3-4-.3-.4c-1.1-1.7-1.7-3.6-1.7-5.6C5.4 9.8 10.2 5.1 16 5.1s10.6 4.7 10.6 10.5S21.8 26.1 16 26.1zm5.8-7.9c-.3-.2-1.9-.9-2.2-1s-.5-.2-.7.2-.8 1-1 1.2-.4.2-.7.1c-.3-.2-1.3-.5-2.5-1.5-.9-.8-1.6-1.8-1.7-2.1-.2-.3 0-.5.1-.6l.5-.6c.2-.2.2-.3.3-.6.1-.2 0-.4 0-.6l-1-2.4c-.3-.6-.5-.5-.7-.5h-.6c-.2 0-.6.1-.9.4-.3.3-1.2 1.1-1.2 2.8s1.2 3.2 1.4 3.5c.2.2 2.4 3.6 5.8 5 .8.3 1.4.5 1.9.7.8.3 1.6.2 2.2.1.7-.1 1.9-.8 2.2-1.5.3-.7.3-1.4.2-1.5-.1-.2-.3-.3-.6-.4z"/></svg>';

  function chrome(){
    var page=document.body.getAttribute('data-page')||'';
    if(document.body.hasAttribute('data-bare'))return;
    var nav=document.createElement('header');nav.className='nav';
    nav.innerHTML='<div class="wrap"><a class="logo" href="'+href('index.html')+'"><img src="'+new URL('../demo/shared/img/logo.png',ROOT).href+'" alt="TRUST"></a>'+
      '<ul>'+PAGES.map(function(p){return '<li><a href="'+href(p[1])+'"'+(p[0]===page?' class="on"':'')+' data-t="'+p[2]+'"></a></li>'}).join('')+'</ul>'+
      '<div class="tools"><button class="lang" id="lang-btn" data-t="nav.lang"></button><a class="btn sm" href="'+href('contact.html')+'" data-t="cta.start"></a><button class="burger" aria-label="Menu">☰</button></div></div>';
    document.body.prepend(nav);
    nav.querySelector('.burger').onclick=function(){nav.classList.toggle('open')};
    nav.querySelector('#lang-btn').onclick=function(){setLang(lang==='ar'?'en':'ar')};
    var solid=function(){nav.classList.toggle('solid',scrollY>30||!document.querySelector('.hero'))};
    addEventListener('scroll',solid,{passive:true});solid();

    var f=document.createElement('footer');f.className='footer';
    f.innerHTML='<div class="wrap"><div class="cols">'+
      '<div><img src="'+new URL('../demo/shared/img/logo.png',ROOT).href+'" alt="TRUST" style="height:40px;margin-bottom:20px"><p data-t="foot.about" style="max-width:340px"></p></div>'+
      '<div><h4 data-t="foot.explore"></h4><ul>'+PAGES.slice(1).map(function(p){return '<li><a href="'+href(p[1])+'" data-t="'+p[2]+'"></a></li>'}).join('')+'</ul></div>'+
      '<div><h4 data-t="foot.disciplines"></h4><ul><li data-t="disc.interior"></li><li data-t="disc.landscape"></li><li data-t="disc.exterior"></li><li data-t="svc.3d"></li><li data-t="svc.drawings"></li></ul></div>'+
      '<div><h4 data-t="foot.contact"></h4><ul><li><a href="https://wa.me/'+D.contact.wa+'" target="_blank" rel="noopener" dir="ltr">'+D.contact.phone+'</a></li><li><a href="mailto:'+D.contact.email+'">'+D.contact.email+'</a></li><li><a href="https://instagram.com/'+D.contact.ig+'" target="_blank" rel="noopener">@'+D.contact.ig+'</a></li><li data-l="addr"></li><li><a href="'+href('portal.html')+'" data-t="foot.portal"></a></li></ul></div>'+
      '</div><div class="bottom"><span data-t="foot.copy"></span><span data-t="foot.demo"></span></div></div>';
    document.body.appendChild(f);
    onLang(function(){f.querySelector('[data-l=addr]').textContent=L(D.contact.addr)});

    var wa=document.createElement('a');wa.className='wa';wa.href='https://wa.me/'+D.contact.wa;wa.target='_blank';wa.rel='noopener';wa.setAttribute('aria-label','WhatsApp');wa.innerHTML=WA_SVG;
    document.body.appendChild(wa);
    var rb=document.createElement('div');rb.className='ribbon';rb.innerHTML='<b>DEMO</b> · <span data-t="ribbon"></span>';document.body.appendChild(rb);
  }

  /* ---------- lightbox ---------- */
  var lb,lbList=[],lbI=0;
  function lightbox(list,i){
    if(!lb){lb=document.createElement('div');lb.className='lb';lb.innerHTML='<img alt=""><button class="x" aria-label="Close">✕</button><button class="pv" aria-label="Previous">‹</button><button class="nx" aria-label="Next">›</button><span class="ct"></span>';
      document.body.appendChild(lb);
      lb.querySelector('.x').onclick=function(){lb.classList.remove('show')};
      lb.querySelector('.pv').onclick=function(){show(lbI-(lang==='ar'?-1:1))};
      lb.querySelector('.nx').onclick=function(){show(lbI+(lang==='ar'?-1:1))};
      lb.onclick=function(e){if(e.target===lb)lb.classList.remove('show')};
      addEventListener('keydown',function(e){if(!lb.classList.contains('show'))return;if(e.key==='Escape')lb.classList.remove('show');if(e.key==='ArrowRight')show(lbI+1);if(e.key==='ArrowLeft')show(lbI-1)});
    }
    lbList=list;show(i);lb.classList.add('show');
    function show(j){lbI=(j+lbList.length)%lbList.length;lb.querySelector('img').src=lbList[lbI];lb.querySelector('.ct').textContent=(lbI+1)+' / '+lbList.length}
  }

  /* ---------- reveal ---------- */
  var io=('IntersectionObserver' in window)?new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{threshold:.1}):null;
  function reveal(root){(root||document).querySelectorAll('.rv:not(.in)').forEach(function(el,i){if(!io){el.classList.add('in');return}el.style.transitionDelay=(i%4)*80+'ms';io.observe(el)})}

  function onLang(fn){langFns.push(fn);fn(lang)}

  window.TRUST={t:t,L:L,img:img,imgs:imgs,href:href,projects:projects,project:project,rates:rates,leads:leads,addLead:addLead,
    store:store,lightbox:lightbox,reveal:reveal,onLang:onLang,lang:function(){return lang},setLang:setLang,fmt:fmt,data:D,apply:apply};

  document.documentElement.lang=lang;document.documentElement.dir=lang==='ar'?'rtl':'ltr';
  document.addEventListener('DOMContentLoaded',function(){chrome();setLang(lang);reveal()});
})();
