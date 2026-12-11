const $=(s,c=document)=>c.querySelector(s),$$=(s,c=document)=>[...c.querySelectorAll(s)];
$('#yr').textContent=new Date().getFullYear();

/* theme */
const root=document.documentElement,saved=localStorage.getItem('t');
const setT=t=>{root.dataset.theme=t;$('#th').textContent=t==='dark'?'🌙':'☀️';try{localStorage.setItem('t',t)}catch(e){}};
setT(saved||'dark');$('#th').onclick=()=>setT(root.dataset.theme==='dark'?'light':'dark');
/* skill marquees */
const D='https://cdn.jsdelivr.net/gh/devicons/devicon/icons/';
const S=[['Python','python/python-original'],['Java','java/java-original'],['PostgreSQL','postgresql/postgresql-original'],['MongoDB','mongodb/mongodb-original'],['Django','django/django-plain','inv'],['FastAPI','fastapi/fastapi-original'],['JavaScript','javascript/javascript-original'],['HTML5','html5/html5-original'],['CSS3','css3/css3-original'],['NumPy','numpy/numpy-original'],['Pandas','pandas/pandas-original'],['Matplotlib','matplotlib/matplotlib-original'],['Flutter','flutter/flutter-original'],['Firebase','firebase/firebase-original'],['Postman','postman/postman-original'],['Git','git/git-original'],['GitHub','github/github-original','inv']];
const row=a=>{const h=a.map(s=>`<div class="g sk"><img class="${s[2]||''}" src="${D+s[1]}.svg" alt="" loading="lazy">${s[0]}</div>`).join('');return h+h};
$('#m1>div').innerHTML=row(S.slice(0,9));$('#m2>div').innerHTML=row(S.slice(9));
/* projects */
const GH="https://github.com/anok-bodipogu-79";
const P=[
{t:"EduGenie: Gemini-Powered Learning Assistant",e:"🎓",k:["Python","FastAPI","Gemini API","PostgreSQL","JWT"],i:"",d:"A generative AI learning platform on Google Gemini with 5 AI modules: Q&A, concept explanation, quiz generation, summarization and personalized roadmaps. Built during the SmartBridge x APSCHE internship.",f:["5 secure REST APIs with JWT authentication","Persistent learning history","Deployed live on Render","Python, FastAPI, PostgreSQL, HTML, CSS, JavaScript"],l:GH},
{t:"SmartDine: Restaurant Ordering & Operations",e:"🍽️",k:["Python","Django","PostgreSQL","JavaScript"],i:"",d:"A full-stack ordering platform with 3 role-based portals and a 5-stage real-time tracking workflow that cuts order-status miscommunication between kitchen and front-of-house.",f:["Manager dashboard for revenue, order volume and prep time","CSV export of analytics","Real-time inventory and menu management for 20+ items","3 role-based portals"],l:GH},
{t:"Smart Proximity-Aware Lost & Found Tracker",e:"📍",k:["Flutter","Firebase","ESP32","GPS"],i:"",d:"An IoT proximity tracking system: GPS and ESP32 hardware feed Firebase so a Flutter app shows live item locations on a map.",f:["Real-time map updates for item location","Geofence-based alerts","QR-assisted recovery","Reduces manual search effort for misplaced items"],l:"https://github.com/anok-bodipogu-79/Lost-and-Found-Tracker"}];
const CAT=[['ai','web'],['web'],['iot']];
const IC={Python:'python',FastAPI:'fastapi','Gemini API':'googlegemini',PostgreSQL:'postgresql',JWT:'jsonwebtokens/d63aff',Django:'django/44B78B',JavaScript:'javascript',Flutter:'flutter',Firebase:'firebase',ESP32:'espressif/E7352C'};
const ic=n=>'https://cdn.simpleicons.org/'+IC[n];
const tg=a=>`<div class="tg">${a.map(x=>`<em>${IC[x]?`<img src="${ic(x)}" alt="" onerror="this.remove()">`:''}${x}</em>`).join('')}</div>`;
$('#pg').innerHTML=P.map((p,i)=>`<article class="g pj rv" data-i="${i}" data-c="${CAT[i].join(' ')}" style="--d:${i*.1}s"><div class="cv">${p.i?`<img class="bgimg" src="${p.i}" alt="" onerror="this.remove()">`:''}<div class="orbs">${p.k.filter(x=>IC[x]).slice(0,4).map((x,j)=>`<img src="${ic(x)}" alt="" style="--j:${j}" onerror="this.remove()">`).join('')}</div></div><div class="bd"><span class="n">0${i+1}</span><h3>${p.t}</h3>${tg(p.k)}<p>${p.d}</p><span class="arrow">Details →</span></div></article>`).join('');
const M=$('#md'),cl=()=>{M.classList.remove('on');document.body.style.overflow=''};
$$('.pj').forEach(c=>c.onclick=()=>{const p=P[c.dataset.i];
 $('#mc').innerHTML=`${p.i?`<img class="im" src="${p.i}" alt="" onerror="this.remove()">`:''}<h3>${p.t}</h3>${tg(p.k)}<p>${p.d}</p><ul>${p.f.map(x=>`<li>${x}</li>`).join('')}</ul><p><a class="btn p" href="${p.l}" target="_blank" rel="noopener">View on GitHub ↗</a></p>`;
 M.classList.add('on');document.body.style.overflow='hidden'});
$('#mx').onclick=cl;M.onclick=e=>{if(e.target===M)cl()};addEventListener('keydown',e=>e.key==='Escape'&&cl());
/* typewriter */
const R=["building Gemini-powered AI apps","engineering Django & FastAPI backends","designing REST APIs","shipping full stack products"];
let ri=0,ci=0,dl=0;(function t(){const w=R[ri];$('#tw').textContent=w.slice(0,dl?--ci:++ci);let s=dl?30:70;
 if(!dl&&ci===w.length){s=1700;dl=1}else if(dl&&!ci){dl=0;ri=(ri+1)%R.length;s=350}setTimeout(t,s)})();
/* fake training log */
let ep=0,loss=1.42,acc=.52;const lg=$('#log');
setInterval(()=>{ep=ep%40+1;if(ep===1){loss=1.42;acc=.52;lg.innerHTML=''}loss*=.93+Math.random()*.02;acc+=(.97-acc)*.09;
 lg.innerHTML+=`<div><em>epoch ${String(ep).padStart(2,'0')}/40</em> loss=${loss.toFixed(4)} <strong>acc=${acc.toFixed(3)}</strong></div>`;
 while(lg.children.length>5)lg.removeChild(lg.firstChild)},900);
/* progress, reveal, count */
addEventListener('scroll',()=>{$('#bar').style.width=scrollY/(document.documentElement.scrollHeight-innerHeight)*100+'%'},{passive:true});
const cnt=el=>{const n=+el.dataset.n,d=+el.dataset.d||0,s=el.dataset.s||'',t0=performance.now();(function f(t){const k=Math.min((t-t0)/1500,1),v=n*(1-Math.pow(1-k,3));el.textContent=(d?v.toFixed(d):Math.round(v))+s;k<1&&requestAnimationFrame(f)})(t0)};
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');const b=$('[data-n]',e.target);b&&cnt(b);io.unobserve(e.target)}}),{threshold:.12});
$$('.rv').forEach(e=>io.observe(e));
const spy=new IntersectionObserver(es=>es.forEach(e=>e.isIntersecting&&$$('nav a').forEach(a=>a.classList.toggle('on',a.hash==='#'+e.target.id))),{rootMargin:'-45% 0px -50% 0px'});
$$('section[id]').forEach(s=>spy.observe(s));
/* spotlight + tilt + magnetic */
document.addEventListener('mousemove',e=>{const c=e.target.closest&&e.target.closest('.g');if(c){const r=c.getBoundingClientRect();c.style.setProperty('--mx',e.clientX-r.left+'px');c.style.setProperty('--my',e.clientY-r.top+'px')}});
$$('.pj,.photo').forEach(el=>{el.addEventListener('mousemove',e=>{const r=el.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;el.style.transform=`perspective(900px) rotateY(${x*7}deg) rotateX(${-y*7}deg) translateY(-4px)`});el.addEventListener('mouseleave',()=>el.style.transform='')});
$$('.btn,.big').forEach(b=>{b.addEventListener('mousemove',e=>{const r=b.getBoundingClientRect();b.style.transform=`translate(${(e.clientX-r.left-r.width/2)*.15}px,${(e.clientY-r.top-r.height/2)*.25}px)`});b.addEventListener('mouseleave',()=>b.style.transform='')});


/* ---------- v3 features: loader, toast, command palette, filters, form, dock ---------- */
const hideLd=()=>$('#ld').classList.add('off');addEventListener('load',()=>setTimeout(hideLd,350));setTimeout(hideLd,3000);
function toast(m){const t=$('#toast');t.textContent=m;t.classList.add('on');clearTimeout(toast.t);toast.t=setTimeout(()=>t.classList.remove('on'),2300)}
function copyMail(){const m='bodipoguanok1006@gmail.com';(navigator.clipboard?navigator.clipboard.writeText(m):Promise.reject()).then(()=>toast('Email copied ✅')).catch(()=>prompt('Copy my email:',m))}
$('#cp').onclick=copyMail;
const go=id=>{const el=$(id);el&&el.scrollIntoView({behavior:'smooth'})};
const dlResume=()=>{const a=document.createElement('a');a.href='./assets/docs/Bodipogu-Anok-Resume.pdf';a.download='';a.click()};
const cmds=[['🚀','Go to Projects','G P',()=>go('#work')],['🧰','Go to Skills','G S',()=>go('#stack')],['👤','Go to About','G A',()=>go('#about')],['🎓','Go to Journey','G J',()=>go('#journey')],['✉️','Go to Contact','G C',()=>go('#contact')],['🌗','Toggle light / dark theme','',()=>$('#th').click()],['🔤','Change font style','',()=>$('#fb').click()],['📄','Download resume','',dlResume],['📋','Copy email address','',copyMail],['💻','Open GitHub','',()=>open('https://github.com/anok-bodipogu-79','_blank')],['🔗','Open LinkedIn','',()=>open('https://linkedin.com/in/bodipogu-anok-b662982','_blank')]];
const pal=$('#pal'),pi=$('#pi'),pl=$('#pl');let sel=0,list=[];
function render(){const q=pi.value.trim().toLowerCase();list=cmds.filter(c=>c[1].toLowerCase().includes(q));sel=Math.min(sel,Math.max(list.length-1,0));
 pl.innerHTML=list.map((c,i)=>`<li class="${i===sel?'on':''}" data-k="${i}"><span>${c[0]} ${c[1]}</span><small>${c[2]}</small></li>`).join('')||'<li>No results</li>'}
const openP=()=>{pal.classList.add('on');pi.value='';sel=0;render();setTimeout(()=>pi.focus(),60)},closeP=()=>pal.classList.remove('on');
const run=i=>{const c=list[i];if(c){closeP();setTimeout(c[3],120)}};
$('#kb').onclick=openP;pal.onclick=e=>{if(e.target===pal)closeP()};pi.oninput=()=>{sel=0;render()};
pl.onclick=e=>{const li=e.target.closest('li[data-k]');li&&run(+li.dataset.k)};
addEventListener('keydown',e=>{const typing=/INPUT|TEXTAREA/.test(document.activeElement.tagName);
 if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='k'){e.preventDefault();pal.classList.contains('on')?closeP():openP();return}
 if(e.key==='/'&&!typing){e.preventDefault();openP();return}
 if(!pal.classList.contains('on'))return;
 if(e.key==='Escape')closeP();
 if(e.key==='ArrowDown'){e.preventDefault();sel=(sel+1)%Math.max(list.length,1);render()}
 if(e.key==='ArrowUp'){e.preventDefault();sel=(sel-1+list.length)%Math.max(list.length,1);render()}
 if(e.key==='Enter'){e.preventDefault();run(sel)}});
$$('#ft button').forEach(b=>b.onclick=()=>{$$('#ft button').forEach(x=>x.classList.remove('on'));b.classList.add('on');
 $$('.pj').forEach(c=>{const ok=b.dataset.f==='all'||c.dataset.c.split(' ').includes(b.dataset.f);c.classList.toggle('hide',!ok)})});
const topic=()=>{const t=$('.tp[aria-pressed=true]');return t?t.dataset.t:'General'};
$$('.tp').forEach(b=>b.onclick=()=>{$$('.tp').forEach(x=>x.setAttribute('aria-pressed','false'));b.setAttribute('aria-pressed','true')});
const setErr=(id,bad)=>$('#'+id).closest('.ff').classList.toggle('err',bad);
['fn','fe','fm'].forEach(id=>$('#'+id).addEventListener('input',()=>setErr(id,false)));
$('#fm').addEventListener('input',e=>{$('#cnt').textContent=e.target.value.length+'/500'});
$('#cf').onsubmit=e=>{e.preventDefault();const n=$('#fn').value.trim(),m=$('#fe').value.trim(),b=$('#fm').value.trim();
 const bn=!n,be=!/^\S+@\S+\.\S+$/.test(m),bm=b.length<10;setErr('fn',bn);setErr('fe',be);setErr('fm',bm);
 if(bn||be||bm){toast('Please check the highlighted fields');return}
 const btn=$('#send');btn.classList.add('load');
 setTimeout(()=>{btn.classList.remove('load');
  location.href=`mailto:bodipoguanok1006@gmail.com?subject=${encodeURIComponent('['+topic()+'] Portfolio message from '+n)}&body=${encodeURIComponent(b+'\n\n- '+n+' ('+m+')')}`;
  $('#ok').classList.add('on')},700)};
$('#again').onclick=()=>{$('#ok').classList.remove('on');$('#cf').reset();$('#cnt').textContent='0/500'};
$('#cp2').onclick=copyMail;
(function(){const f=new Intl.DateTimeFormat('en-IN',{timeZone:'Asia/Kolkata',hour:'numeric',minute:'2-digit',hour12:true});const t=()=>{const e=$('#ctime');e&&(e.textContent=f.format(new Date()).toUpperCase()+' IST')};t();setInterval(t,20000)})();
const tt=$('#tt');addEventListener('scroll',()=>tt.classList.toggle('on',scrollY>700),{passive:true});tt.onclick=()=>scrollTo({top:0,behavior:'smooth'});
const spy2=new IntersectionObserver(es=>es.forEach(e=>e.isIntersecting&&$$('.dock a').forEach(a=>a.classList.toggle('on',a.hash==='#'+e.target.id))),{rootMargin:'-45% 0px -50% 0px'});
$$('section[id]').forEach(x=>spy2.observe(x));
addEventListener('pointermove',e=>{const x=e.clientX/innerWidth-.5,y=e.clientY/innerHeight-.5;$$('.aurora i').forEach((o,k)=>o.style.translate=`${x*(k+1)*40}px ${y*(k+1)*40}px`)});


/* ---------- orbit parallax ---------- */
(function(){const o=$('#orbit');if(!o)return;o.addEventListener('pointermove',e=>{const r=o.getBoundingClientRect();o.style.setProperty('--px',((e.clientX-r.left)/r.width-.5).toFixed(3));o.style.setProperty('--py',((e.clientY-r.top)/r.height-.5).toFixed(3))});
 o.addEventListener('pointerleave',()=>{o.style.setProperty('--px',0);o.style.setProperty('--py',0)})})();


/* ---------- contact spotlight ---------- */
(function(){const c=$('#contact');if(!c)return;c.addEventListener('pointermove',e=>{const r=c.getBoundingClientRect();c.style.setProperty('--gx',(e.clientX-r.left)+'px');c.style.setProperty('--gy',(e.clientY-r.top)+'px')})})();


/* ---------- journey: interactive timeline ---------- */
(function(){
const cap='<svg viewBox="0 0 24 24"><path d="M2.5 9.5L12 5l9.5 4.5L12 14 2.5 9.5z"/><path d="M6.5 11.8v4.2c0 1.3 2.5 2.7 5.5 2.7s5.5-1.4 5.5-2.7v-4.2"/><path d="M21.5 9.5v5.2"/></svg>';
const book='<svg viewBox="0 0 24 24"><path d="M5 4h11a3 3 0 013 3v13H8a3 3 0 01-3-3V4z"/><path d="M5 17a3 3 0 013-3h11"/></svg>';
const J=[
{y:'2026',t:'Generative AI Virtual Internship',o:'SmartBridge · APSCHE',k:'Internship',ic:'<img src="https://cdn.simpleicons.org/googlecloud" alt="">',d:'Completed the Google Cloud Generative AI certificate and built EduGenie, a Gemini-powered learning assistant, adding AI learning modules to a full-stack application.',h:['5 AI-powered modules: Q&amp;A, concept explanation, quiz generation, summarization and personalized roadmaps','5 secure REST APIs with JWT authentication and persistent learning history','Deployed live on Render'],tech:['Python','FastAPI','Gemini API','PostgreSQL']},
{y:'2026',t:'Full Stack Development Internship',o:'TCOAP',k:'Internship',ic:'<img src="https://cdn.simpleicons.org/django/44B78B" alt="">',d:'Applied full-stack development concepts hands-on, from the interface to the database.',h:['Frontend with HTML, CSS and JavaScript','Backend with Python and Django','Database integration with SQL and REST API development'],tech:['JavaScript','Python','Django']},
{y:'2023 – 2027',t:'B.Tech, AI &amp; Data Science',o:'VR Siddhartha Engineering College',k:'Education',ic:cap,m:{v:8.84,max:10,l:'CGPA',f:2,s:''},d:'Final-year student combining core computer science with AI, data and full-stack development.',h:['Core CS: Operating Systems, DBMS and Computer Networks','Machine Learning and data analysis with NumPy, Pandas and Matplotlib','150+ DSA problems solved on LeetCode'],tech:[]},
{y:'2021 – 2023',t:'Intermediate (MPC)',o:'A.P. Model School &amp; JR College',k:'Education',ic:book,m:{v:93.6,max:100,l:'Score',f:1,s:'%'},d:'Mathematics, Physics and Chemistry stream.',h:[],tech:[]},
{y:'2020 – 2021',t:'SSC',o:'A.P. Model School &amp; JR College',k:'Education',ic:book,m:{v:89.8,max:100,l:'Score',f:1,s:'%'},d:'Secondary school certificate, general stream.',h:[],tech:[]}];
const C=[['Google Cloud Generative AI','googlecloud','SmartBridge · APSCHE'],['Full Stack Development','django/44B78B','TCOAP'],['Python Full Stack','python','Eduskills'],['Python Essentials','cisco/1BA0D7','Cisco'],['C Essentials','cisco/1BA0D7','Cisco'],['Database Programming with SQL','oracle/F80000','Oracle Academy']];
const jl=$('#jl'),jd=$('#jd'),fill=$('#jfill');if(!jl||!jd)return;
const reduce=matchMedia('(prefers-reduced-motion:reduce)').matches;
jl.insertAdjacentHTML('beforeend',J.map((e,i)=>`<button class="ji" role="tab" data-i="${i}" aria-selected="false"><span class="jy">${e.y}</span><b>${e.t}</b><small>${e.o}</small></button>`).join(''));
$('#cg').innerHTML=C.map((c,i)=>{const h=(CONFIG.credentials||{})[c[0]];const t=h?`a href="${h}" target="_blank" rel="noopener"`:'div';return `<${t} class="g cc rv" style="--d:${i*.06}s"><span class="ci2"><img src="https://cdn.simpleicons.org/${c[1]}" alt=""></span><span><b>${c[0]}</b><small>${c[2]}</small></span>${h?'<span class="ex">↗</span>':''}</${h?'a':'div'}>`}).join('');
let cur=-1,auto=!reduce,t=null,visible=false,paused=false;
const items=$$('.ji',jl);
function count(el,v,f){const t0=performance.now();(function s(n){const k=Math.min((n-t0)/1300,1),e=1-Math.pow(1-k,3);el.textContent=(v*e).toFixed(f);k<1&&requestAnimationFrame(s)})(t0)}
function render(i){
 const e=J[i];const first=cur<0;cur=i;
 items.forEach((b,k)=>b.setAttribute('aria-selected',k===i));
 const b=items[i];if(matchMedia('(min-width:901px)').matches){fill.style.height=(b.offsetTop+b.offsetHeight/2-10)+'px'}else{jl.scrollTo({left:b.offsetLeft-(jl.clientWidth-b.offsetWidth)/2,behavior:first?'auto':'smooth'})}
 const ring=e.m?`<div class="jring"><svg viewBox="0 0 100 100"><circle class="rb2" cx="50" cy="50" r="44"/><circle class="rf2" cx="50" cy="50" r="44" style="stroke-dashoffset:276.46"/></svg><div class="rtx"><b class="rn">0</b><small>${e.m.l}</small></div></div>`:'';
 jd.innerHTML=`<div class="jin"><div class="jtop"><span class="jic">${e.ic}</span><span class="jk">${e.k}</span><span class="jp">${e.y}</span></div><h3 class="jt">${e.t}</h3><div class="jo">${e.o}</div><p class="jdsc">${e.d}</p>${(e.h.length||ring)?`<div class="jmid"><ul class="jh">${e.h.map((x,k)=>`<li style="--k:${k}">${x}</li>`).join('')}</ul>${ring}</div>`:''}${e.tech.length?tg(e.tech):''}<div class="jfoot"><div class="jbar" id="jbar"><i></i></div><div class="jnav"><button type="button" id="jprev" aria-label="Previous">←</button><span>${String(i+1).padStart(2,'0')} / ${String(J.length).padStart(2,'0')}</span><button type="button" id="jnext" aria-label="Next">→</button></div></div></div>`;
 if(e.m){requestAnimationFrame(()=>setTimeout(()=>{const rf=$('.rf2',jd);rf&&(rf.style.strokeDashoffset=276.46*(1-e.m.v/e.m.max));const rn=$('.rn',jd);rn&&count(rn,e.m.v,e.m.f)},60));}
 $('#jprev').onclick=()=>go((cur-1+J.length)%J.length,true);$('#jnext').onclick=()=>go((cur+1)%J.length,true);
 schedule();
}
function bar(on){const bb=$('#jbar');if(!bb)return;bb.classList.toggle('on',on);bb.classList.remove('run');void bb.offsetWidth;if(on)bb.classList.add('run')}
function schedule(){clearTimeout(t);if(!auto||!visible||paused){bar(false);return}bar(true);t=setTimeout(()=>go((cur+1)%J.length),7000)}
function go(i,user){if(user){auto=false}render(i)}
items.forEach(b=>b.onclick=()=>go(+b.dataset.i,true));
jl.addEventListener('keydown',e=>{if(!['ArrowDown','ArrowUp','ArrowRight','ArrowLeft'].includes(e.key))return;e.preventDefault();const d=(e.key==='ArrowDown'||e.key==='ArrowRight')?1:-1;const n=(cur+d+J.length)%J.length;go(n,true);items[n].focus()});
jd.addEventListener('pointerenter',()=>{paused=true;schedule()});jd.addEventListener('pointerleave',()=>{paused=false;schedule()});
let sx=0;jd.addEventListener('touchstart',e=>{sx=e.touches[0].clientX},{passive:true});jd.addEventListener('touchend',e=>{const dx=e.changedTouches[0].clientX-sx;if(Math.abs(dx)>50)go((cur+(dx<0?1:-1)+J.length)%J.length,true)},{passive:true});
new IntersectionObserver(es=>es.forEach(e=>{visible=e.isIntersecting;schedule()}),{threshold:.35}).observe($('.jr'));
render(0);
$$('.cc').forEach(el=>{io.observe(el);el.addEventListener('pointermove',e=>{const r=el.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;el.style.transform=`perspective(700px) rotateY(${x*8}deg) rotateX(${-y*8}deg) translateY(-4px)`});el.addEventListener('pointerleave',()=>el.style.transform='')});
})();


/* ---------- font style switcher ---------- */
(function(){const F=[['modern','Modern'],['editorial','Editorial'],['classic','Classic']];let k=0;
 try{const sv=localStorage.getItem('fnt');const i=F.findIndex(f=>f[0]===sv);if(i>=0)k=i}catch(e){}
 const set=()=>{document.documentElement.dataset.font=F[k][0];try{localStorage.setItem('fnt',F[k][0])}catch(e){}};set();
 $('#fb').onclick=()=>{k=(k+1)%F.length;set();toast('Font style: '+F[k][1])}})();


/* ---------- add-ons v2: one shared data set powers case studies, assistant and terminal ---------- */
(function(){
const EMAIL='bodipoguanok1006@gmail.com',LI='https://linkedin.com/in/bodipogu-anok-b662982',GH='https://github.com/'+CONFIG.github;
const esc=t=>String(t).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const mdLite=t=>esc(t).replace(/\*\*(.+?)\*\*/g,'<b>$1</b>').replace(/(https?:\/\/[^\s<)]+)/g,'<a href="$1" target="_blank" rel="noopener">$1</a>').replace(/\n/g,'<br>');
const post=(body)=>fetch(CONFIG.formEndpoint,{method:'POST',headers:{'Content-Type':'application/json',Accept:'application/json'},body:JSON.stringify(body)}).then(r=>{if(!r.ok)throw new Error(r.status);return r});
function showModal(html,wide){$('#mc').innerHTML=html;$('.mb',M).classList.toggle('wide',!!wide);M.classList.add('on');document.body.style.overflow='hidden';$('.mb',M).scrollTop=0}
if(CONFIG.goatcounter){const sc=document.createElement('script');sc.async=true;sc.dataset.goatcounter='https://'+CONFIG.goatcounter+'.goatcounter.com/count';sc.src='//gc.zgo.at/count.js';document.head.appendChild(sc)}

/* ===== single source of truth (taken from the resume) ===== */
const DATA={
 skills:{'Languages':['Python','Java','SQL'],'Web & APIs':['HTML','CSS','JavaScript','Django','FastAPI','REST APIs','Postman'],'Data & AI':['NumPy','Pandas','Matplotlib','Excel','Machine Learning','Gemini API'],'Databases & Tools':['PostgreSQL','MongoDB','Git','GitHub'],'Mobile & IoT (project tech)':['Flutter','Firebase','ESP32','GPS'],'Core CS':['Operating Systems','DBMS','Computer Networks','Data Structures & Algorithms']},
 edu:[['2023 – 2027','B.Tech, AI & Data Science','VR Siddhartha Engineering College','CGPA 8.84'],['2021 – 2023','Intermediate (MPC)','A.P. Model School & JR College','93.6%'],['2020 – 2021','SSC','A.P. Model School & JR College','89.8%']],
 intern:[['2026','Generative AI Virtual Internship','SmartBridge · APSCHE','Built EduGenie with Google Gemini; Google Cloud Generative AI certificate.'],['2026','Full Stack Development Internship','TCOAP','HTML, CSS, JavaScript, Python, Django and SQL: frontend, backend, database integration and REST APIs.']],
 certs:[['Google Cloud Generative AI','SmartBridge · APSCHE'],['Full Stack Development','TCOAP'],['Python Full Stack','Eduskills'],['Python Essentials','Cisco'],['C Essentials','Cisco'],['Database Programming with SQL','Oracle Academy']],
 dsa:'150+ DSA problems solved on LeetCode'};
const SK={};Object.entries(DATA.skills).forEach(([g,a])=>a.forEach(n=>SK[n.toLowerCase()]={n,g}));
const AL={js:'javascript',py:'python',postgres:'postgresql',ml:'machine learning',rest:'rest apis','rest api':'rest apis',restful:'rest apis',os:'operating systems',cn:'computer networks',dsa:'data structures & algorithms','data structures':'data structures & algorithms',algorithms:'data structures & algorithms',gemini:'gemini api','google gemini':'gemini api',mongo:'mongodb','html5':'html','css3':'css','numpy':'numpy'};
const EVID={c:'He holds the Cisco C Essentials certification, but C is not in his listed skills.',python:'Backed by Cisco Python Essentials and Eduskills Python Full Stack.',sql:'Backed by Oracle Academy Database Programming with SQL.',django:'Used during the TCOAP Full Stack internship.'};
const PROJ=[['EduGenie','edugenie','edugenie|gemini learning|learning assistant'],['SmartDine','smartdine','smartdine|smart dine|restaurant'],['Lost & Found Tracker','tracker','tracker|lost|found|proximity|esp32 tracker']];
const usedIn=k=>{const re=new RegExp('(^|[^a-z0-9+#])'+k.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')+'($|[^a-z0-9+#])');return P.map((p,i)=>[p,i]).filter(([p])=>re.test((p.k.join(' ')+' '+p.f.join(' ')+' '+p.d).toLowerCase())).map(([p,i])=>PROJ[i][0])};
const L=(t,h)=>`<a href="${h}"${/^http/.test(h)?' target="_blank" rel="noopener"':''}>${t}</a>`;
const listP=()=>P.map((p,i)=>`<b>${PROJ[i][0]}</b>: ${CS[IDS[i]].short}`).join('<br>');
const B={
 about:()=>'<b>Bodipogu Anok</b> is a final-year B.Tech student in AI &amp; Data Science at VR Siddhartha Engineering College (CGPA 8.84), based in Vijayawada, India. He builds Gemini-powered apps, Django and FastAPI backends and IoT systems.',
 skills:()=>Object.entries(DATA.skills).map(([g,a])=>`<b>${g}:</b> ${a.join(', ')}`).join('<br>'),
 projects:()=>listP(),
 intern:()=>DATA.intern.map(x=>`<b>${x[0]} · ${x[1]}</b> (${x[2]}): ${x[3]}`).join('<br>'),
 edu:()=>DATA.edu.map(x=>`<b>${x[1]}</b>, ${x[2]} (${x[0]}): ${x[3]}`).join('<br>'),
 certs:()=>DATA.certs.map(x=>`${x[0]} (${x[1]})`).join('<br>'),
 leet:()=>`Anok has solved <b>${DATA.dsa.replace(' DSA problems solved on LeetCode','')}</b> DSA problems on LeetCode.`,
 contact:()=>`Email: <a href="mailto:${EMAIL}">${EMAIL}</a><br>LinkedIn: ${L('bodipogu-anok',LI)}<br>GitHub: ${L(CONFIG.github,GH)}<br>He is open to internships and projects.`,
 resume:()=>'The resume is available as a preview or PDF download. Use the <b>Resume</b> button on the page.'};

/* ===== project case studies ===== */
const IDS=['edugenie','smartdine','tracker'];
const CS={
 edugenie:{short:'Gemini-powered learning assistant with 5 AI modules, built with FastAPI and PostgreSQL and deployed on Render.',goal:'Give learners one place to ask questions, understand concepts, test themselves and plan what to study next.',build:'Five Gemini-powered modules sit behind five secure REST APIs built with FastAPI. JWT authentication protects each user\'s data and PostgreSQL stores their learning history.',out:'Deployed live on Render as part of the SmartBridge x APSCHE Generative AI virtual internship.'},
 smartdine:{short:'Django restaurant ordering system with 3 role-based portals and a 5-stage real-time order tracking workflow.',goal:'Reduce order-status miscommunication between the kitchen and front-of-house staff.',build:'Three role-based portals share a 5-stage real-time tracking workflow. A manager dashboard tracks revenue, order volume and preparation time, with CSV export and live inventory and menu management for 20+ items.',out:'A full-stack Django system that covers ordering, the kitchen pipeline and management analytics in one platform.'},
 tracker:{short:'IoT item tracker using ESP32, GPS, Firebase and a Flutter app with geofence alerts and QR-assisted recovery.',goal:'Help people find misplaced items by tracking them in real time.',build:'An ESP32 with a GPS module streams location data to Firebase. The Flutter app shows live map updates, triggers geofence-based alerts and supports QR-assisted recovery.',out:'Reduces the manual effort of searching for misplaced items.'}};
let csI=0;
function caseStudy(i){csI=i;const p=P[i],id=IDS[i],c=CS[id],repo=CONFIG.repos[id]||p.l,demo=CONFIG.demos[id],shots=CONFIG.shots[id]||[];
 return `<div class="cs"><div class="cs-k">Case study 0${i+1} of 03</div><h3>${p.t}</h3>${tg(p.k)}
 <div class="cs-cv">${p.k.filter(x=>IC[x]).slice(0,4).map(x=>`<img src="${ic(x)}" alt="">`).join('')}</div>
 ${shots.length?`<div class="shots">${shots.map(u=>`<img src="${u}" alt="${p.t} screenshot" loading="lazy">`).join('')}</div>`:''}
 <div class="cs-grid"><div><h4>The goal</h4><p>${c.goal}</p></div><div><h4>How it works</h4><p>${c.build}</p></div></div>
 <h4>Key features</h4><ul>${p.f.map(x=>`<li>${x}</li>`).join('')}</ul><h4>Outcome</h4><p>${c.out}</p>
 <div class="cs-btns">${demo?`<a class="btn p" href="${demo}" target="_blank" rel="noopener">Live demo ↗</a>`:''}<a class="btn ${demo?'':'p'}" href="${repo}" target="_blank" rel="noopener">View on GitHub ↗</a></div>
 <div class="cs-nav"><button type="button" data-cs="${(i+2)%3}">← ${PROJ[(i+2)%3][0]}</button><button type="button" data-cs="${(i+1)%3}">${PROJ[(i+1)%3][0]} →</button></div></div>`}
const openCS=i=>showModal(caseStudy(i),true);
M.addEventListener('click',e=>{const b=e.target.closest('[data-cs]');if(b)openCS(+b.dataset.cs)});
$$('.pj').forEach(c=>{c.tabIndex=0;c.setAttribute('role','button');c.onclick=()=>openCS(+c.dataset.i);c.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();c.click()}})});

/* ===== resume preview (falls back to buttons when the browser can't render PDFs) ===== */
function openResume(){
 showModal(`<div class="cs"><div class="rv-top"><div><div class="cs-k">Resume</div><h3 style="margin:4px 0 0">Bodipogu Anok</h3></div><div class="cs-btns" style="margin:0"><a class="btn p" href="./assets/docs/Bodipogu-Anok-Resume.pdf" download data-dl>Download PDF ↓</a><a class="btn" href="./assets/docs/Bodipogu-Anok-Resume.pdf" target="_blank" rel="noopener" data-dl>Open in new tab ↗</a></div></div><object class="rv-obj" data="./assets/docs/Bodipogu-Anok-Resume.pdf#view=FitH" type="application/pdf" aria-label="Resume preview"><p style="padding:20px;color:#333">Your browser can't preview PDFs here. Use <b>Open in new tab</b> or <b>Download PDF</b> above.</p></object></div>`,true)}
document.addEventListener('click',e=>{const a=e.target.closest&&e.target.closest('a[href="./assets/docs/Bodipogu-Anok-Resume.pdf"]');if(a&&!a.hasAttribute('data-dl')){e.preventDefault();openResume()}});

/* ===== notes (first person, based on the resume facts) ===== */
const NOTES=[
 {t:'Building EduGenie: five Gemini modules behind one secure API',x:'How I put Q&A, explanations, quizzes, summaries and study roadmaps into one learning assistant.',b:'<p>During my Generative AI virtual internship with SmartBridge and APSCHE, I built EduGenie, a learning assistant powered by Google Gemini. I wanted one place where a learner could ask a question, understand a concept, test themselves and plan what to study next.</p><h4>What it does</h4><p>EduGenie has five AI-powered modules: question answering, concept explanation, quiz generation, summarization and personalized roadmaps.</p><h4>How I built it</h4><p>The backend is Python with FastAPI, exposing five secure REST APIs. Users sign in with JWT-based authentication, and PostgreSQL keeps their learning history so earlier sessions are still there. The front end is plain HTML, CSS and JavaScript, and I deployed the whole app live on Render.</p><h4>What I took from it</h4><p>Wrapping a model in authenticated APIs with saved history turned it from a demo into something that feels like a real product.</p>'},
 {t:'SmartDine: following an order through five stages',x:'Why I built a restaurant system around one shared order workflow.',b:'<p>I built SmartDine to reduce order-status miscommunication between the kitchen and the front of house.</p><h4>One workflow, three portals</h4><p>The system has three role-based portals that share a single 5-stage, real-time tracking workflow, so everyone sees the same order status at the same time.</p><h4>For the manager</h4><p>A dashboard tracks revenue, order volume and preparation time, and data can be exported to CSV. Inventory and the menu, more than 20 items, are managed in real time.</p><h4>The stack</h4><p>Python and Django on the backend with PostgreSQL, and JavaScript, HTML and CSS on the front end.</p>'},
 {t:'My learning path: from Python Essentials to Gemini apps',x:'The certifications, projects and internships that shaped how I build.',b:'<p>I started with the fundamentals. I earned the Cisco Python Essentials and C Essentials certifications, then Oracle Academy\'s Database Programming with SQL.</p><h4>Going full stack</h4><p>The Python Full Stack course from Eduskills and the Full Stack Development internship at TCOAP took me through HTML, CSS, JavaScript, Python, Django and SQL, from the interface to the database and REST APIs.</p><h4>Hardware and mobile</h4><p>In 2025 I built the Smart Proximity-Aware Lost &amp; Found Tracker with Flutter, Firebase, an ESP32 and GPS, which showed me how software and hardware connect.</p><h4>Generative AI</h4><p>In 2026 the Generative AI internship with SmartBridge and APSCHE led to EduGenie. Alongside all of this I have solved more than 150 DSA problems on LeetCode to keep my problem solving sharp.</p>'}];
const words=h=>h.replace(/<[^>]+>/g,' ').split(/\s+/).filter(Boolean).length;
$('#nl').innerHTML=NOTES.map((n,i)=>`<button class="g nc rv" data-n="${i}" style="--d:${i*.1}s"><span class="nm">NOTE 0${i+1} · ${Math.max(1,Math.round(words(n.b)/200))} MIN READ</span><h3>${n.t}</h3><p>${n.x}</p><span class="rd">Read note →</span></button>`).join('');
function openNote(i){const n=NOTES[i],base=location.href.split('#')[0];
 showModal(`<div class="cs"><div class="cs-k">Note 0${i+1} of 0${NOTES.length} · ${Math.max(1,Math.round(words(n.b)/200))} min read</div><h3>${n.t}</h3>${n.b}<div class="nv"><button class="btn" type="button" id="ncp">Copy link</button></div><div class="cs-nav"><button type="button" data-nn="${(i+NOTES.length-1)%NOTES.length}">← Previous</button><button type="button" data-nn="${(i+1)%NOTES.length}">Next →</button></div></div>`);
 try{history.replaceState(null,'','#note-'+(i+1))}catch(e){}
 $('#ncp').onclick=()=>{const u=base+'#note-'+(i+1);(navigator.clipboard?navigator.clipboard.writeText(u):Promise.reject()).then(()=>toast('Link copied ✅')).catch(()=>prompt('Copy this link:',u))}}
M.addEventListener('click',e=>{const b=e.target.closest('[data-nn]');if(b)openNote(+b.dataset.nn)});
$$('.nc').forEach(c=>{io.observe(c);c.onclick=()=>openNote(+c.dataset.n)});
{const h=location.hash.match(/^#note-(\d)$/);if(h&&NOTES[+h[1]-1])setTimeout(()=>openNote(+h[1]-1),600)}

/* ===== kind words: real quotes from CONFIG, or an invitation to write one ===== */
function recForm(){
 showModal(`<div class="cs"><div class="cs-k">Recommendation</div><h3>Write a note about working with Anok</h3><p>Thank you! A few honest lines about an internship, project or class is all it takes. With your permission it may appear on this page.</p>
 <form class="rf" id="rf" novalidate><input type="text" name="_gotcha" id="rhp" tabindex="-1" autocomplete="off" aria-hidden="true" style="position:absolute;left:-9999px;opacity:0">
 <div><input type="text" id="rn" placeholder="Your name" autocomplete="name"><span class="er">Please enter your name</span></div>
 <div><select id="rr"><option>Mentor or manager</option><option>Teammate</option><option>Faculty or teacher</option><option>Client</option><option>Other</option></select></div>
 <div><input type="email" id="re" placeholder="Your email (optional, never shown)" autocomplete="email"><span class="er">Enter a valid email or leave it empty</span></div>
 <div><textarea id="rm" maxlength="600" placeholder="What was it like working with Anok?"></textarea><span class="er">Please write at least 20 characters</span></div>
 <label class="ck"><input type="checkbox" id="rc"> <span>I'm happy for this to be shown on the portfolio with my name and role.</span></label><span class="er" id="rce">Please tick the permission box</span>
 <button class="btn p" type="submit" id="rs">Send recommendation</button></form></div>`);
 $('#rf').onsubmit=e=>{e.preventDefault();const n=$('#rn'),em=$('#re'),m=$('#rm'),c=$('#rc');
  const bn=!n.value.trim(),be=em.value.trim()&&!/^\S+@\S+\.\S+$/.test(em.value.trim()),bm=m.value.trim().length<20;
  n.classList.toggle('bad',bn);em.classList.toggle('bad',!!be);m.classList.toggle('bad',bm);$('#rce').classList.toggle('on',!c.checked);
  if(bn||be||bm||!c.checked)return;if($('#rhp').value){$('#rf').innerHTML='<p>Thank you!</p>';return}
  const body={topic:'Recommendation',name:n.value.trim(),relation:$('#rr').value,email:em.value.trim(),message:m.value.trim(),consent:true};
  const done=()=>{$('#rf').innerHTML='<p style="color:var(--tx)"><b>Thank you!</b> Your note has been sent. I\'ll add it after a quick review.</p>'};
  const mail=()=>{location.href=`mailto:${EMAIL}?subject=${encodeURIComponent('Recommendation from '+body.name+' ('+body.relation+')')}&body=${encodeURIComponent(body.message+'\n\n- '+body.name+', '+body.relation+(body.email?' ('+body.email+')':'')+'\n\nPermission to display on portfolio: yes')}`;$('#rf').innerHTML='<p style="color:var(--tx)"><b>Almost done.</b> Your mail app should open with the note ready to send.</p>'};
  $('#rs').disabled=true;if(CONFIG.formEndpoint)post(body).then(done).catch(()=>{mail()});else mail()}}
{const T=CONFIG.testimonials,box=$('#kw');
 const cta=`<div class="kwb"><button class="btn p" type="button" id="wr">Write a recommendation</button><a class="btn" href="${LI}" target="_blank" rel="noopener">Recommend on LinkedIn ↗</a></div>`;
 box.innerHTML=T.length?`<div class="tq">${T.map(t=>`<blockquote class="g">“${esc(t.q)}”<cite>${esc(t.n)}${t.r?' · '+esc(t.r):''}</cite></blockquote>`).join('')}</div>${cta}`
  :`<div class="g kwi"><div><h3>Worked with me on an internship, project or class?</h3><p>A short, honest note from a mentor, teammate or teacher means a lot. With your permission it will appear here.</p></div>${cta}</div>`;
 $('#wr').onclick=recForm}

/* ===== activity: GitHub + LeetCode (cached for 1 hour, with clear fallbacks) ===== */
const cache=(k,fn)=>{try{const c=JSON.parse(sessionStorage.getItem(k)||'null');if(c&&Date.now()-c.t<36e5)return Promise.resolve(c.d)}catch(e){}return fn().then(d=>{try{sessionStorage.setItem(k,JSON.stringify({t:Date.now(),d}))}catch(e){}return d})};
const J=u=>fetch(u).then(r=>{if(!r.ok){const e=new Error(r.status);e.code=r.status;throw e}return r.json()});
const ghFail=m=>`<div class="ah"><div class="av">GH</div><div><b>${CONFIG.github}</b><small>github.com/${CONFIG.github}</small></div><a class="btn" href="${GH}" target="_blank" rel="noopener">Profile ↗</a></div><p class="note2">${m}</p>`;
cache('gh2_'+CONFIG.github,async()=>{const u=await J('https://api.github.com/users/'+CONFIG.github),repos=await J('https://api.github.com/users/'+CONFIG.github+'/repos?per_page=100&sort=pushed');
 const own=repos.filter(r=>!r.fork),langs={};
 await Promise.all(own.slice(0,6).map(r=>(r.languages_url?J(r.languages_url):Promise.reject()).then(l=>{for(const k in l)langs[k]=(langs[k]||0)+l[k]}).catch(()=>{if(r.language)langs[r.language]=(langs[r.language]||0)+1})));
 const tot=Object.values(langs).reduce((a,b)=>a+b,0)||1;
 return{repos:u.public_repos,fol:u.followers,st:own.reduce((a,r)=>a+(r.stargazers_count||0),0),av:u.avatar_url,
  langs:Object.entries(langs).sort((a,b)=>b[1]-a[1]).slice(0,5).map(([k,v])=>[k,Math.max(1,Math.round(v/tot*100))]),
  best:own.slice().sort((a,b)=>(b.stargazers_count-a.stargazers_count)||(new Date(b.pushed_at)-new Date(a.pushed_at))).slice(0,3).map(r=>({n:r.name,u:r.html_url,s:r.stargazers_count,l:r.language}))}}).then(d=>{
 $('#agh').innerHTML=`<div class="ah"><div class="av">${d.av?`<img src="${esc(d.av)}" alt="">`:'GH'}</div><div><b>${CONFIG.github}</b><small>github.com/${CONFIG.github}</small></div><a class="btn" href="${GH}" target="_blank" rel="noopener">Profile ↗</a></div><div class="st3"><div><b>${d.repos}</b><span>Repos</span></div><div><b>${d.fol}</b><span>Followers</span></div><div><b>${d.st}</b><span>Stars</span></div></div>${d.langs.length?`<div class="sh">Languages (by code size)</div>${d.langs.map(x=>`<div class="lang"><span>${esc(x[0])}</span><i><b data-w="${x[1]}"></b></i><em style="font-style:normal;font:500 .75rem var(--mono);color:var(--mu)">${x[1]}%</em></div>`).join('')}`:''}${d.best.length?`<div class="sh">Top repositories</div>${d.best.map(r=>`<a class="rp" href="${esc(r.u)}" target="_blank" rel="noopener"><span>${esc(r.n)}${r.l?`<br><small>${esc(r.l)}</small>`:''}</span><span>★ ${r.s} ↗</span></a>`).join('')}`:''}`;
 requestAnimationFrame(()=>setTimeout(()=>$$('#agh .lang b').forEach(b=>b.style.width=b.dataset.w+'%'),80))}).catch(e=>{$('#agh').innerHTML=ghFail(e&&(e.code===403||e.code===429)?'GitHub\'s hourly request limit was reached. Please check back later or open the profile.':'Live stats couldn\'t load right now. See my repositories on GitHub.')});
/* cache('hm2_'+CONFIG.github,()=>J('https://github-contributions-api.jogruber.de/v4/'+CONFIG.github+'?y=last')).then(d=>{
 const days=d.contributions;if(!days||!days.length)throw 0;const first=new Date(days[0].date+'T00:00:00').getDay();
 const tot=days.reduce((a,x)=>a+x.count,0);
 $('#ahm').innerHTML=`<div class="hmh"><span>${tot} contributions in the last year</span><small class="legend">Less <i data-l="0"></i><i data-l="1"></i><i data-l="2"></i><i data-l="3"></i><i data-l="4"></i> More</small></div><div class="hm">${'<i style="visibility:hidden"></i>'.repeat(first)}${days.map(x=>`<i data-l="${x.level}" title="${x.count} contributions on ${x.date}"></i>`).join('')}</div>`}).catch(()=>{$('#ahm').innerHTML=`<div class="hmh"><span>Contribution activity</span></div><p class="note2">The contribution graph couldn't load right now. <a href="${GH}" target="_blank" rel="noopener" style="color:var(--a)">See it on GitHub ↗</a></p>`}); */
const lcStatic=`<div class="ah"><div class="av">LC</div><div><b>LeetCode</b><small>Data structures &amp; algorithms</small></div></div><div class="bignum">150+</div><p class="note2">problems solved</p>`;
if(CONFIG.leetcode){const u=CONFIG.leetcode;
 cache('lc2_'+u,()=>J('https://leetcode-stats-api.herokuapp.com/'+u).then(d=>{if(d.status&&d.status!=='success')throw 0;return{t:d.totalSolved,e:d.easySolved,m:d.mediumSolved,h:d.hardSolved}}).catch(()=>J('https://alfa-leetcode-api.onrender.com/'+u+'/solved').then(d=>({t:d.solvedProblem,e:d.easySolved,m:d.mediumSolved,h:d.hardSolved})))).then(d=>{if(!(d.t>=0))throw 0;
  const bar=(n,v,c)=>`<div class="lang"><span>${n}</span><i><b data-w="${Math.round(v/Math.max(1,d.t)*100)}" style="background:${c}"></b></i><em style="font-style:normal;font:500 .8rem var(--mono);color:var(--mu)">${v}</em></div>`;
  $('#alc').innerHTML=`<div class="ah"><div class="av">LC</div><div><b>LeetCode</b><small>@${esc(u)}</small></div><a class="btn" href="https://leetcode.com/${encodeURIComponent(u)}" target="_blank" rel="noopener">Profile ↗</a></div><div class="bignum">${d.t}</div><p class="note2" style="margin-bottom:14px">problems solved</p>${bar('Easy',d.e,'#4ade80')}${bar('Medium',d.m,'#fbbf24')}${bar('Hard',d.h,'#f87171')}`;
  requestAnimationFrame(()=>setTimeout(()=>$$('#alc .lang b').forEach(b=>b.style.width=b.dataset.w+'%'),80))}).catch(()=>{$('#alc').innerHTML=lcStatic})}else $('#alc').innerHTML=lcStatic;

/* ===== contact form: validation, spam guard, real delivery ===== */
const okH=$('#ok h3'),okP=$('#ok p'),t0=Date.now();let lastSend=0;
$('#cf').onsubmit=e=>{e.preventDefault();const n=$('#fn').value.trim(),m=$('#fe').value.trim(),b=$('#fm').value.trim();
 const bn=n.length<2,be=!/^\S+@\S+\.\S+$/.test(m),bm=b.length<10;setErr('fn',bn);setErr('fe',be);setErr('fm',bm);
 if(bn||be||bm){toast('Please check the highlighted fields');return}
 if($('#hp').value||Date.now()-t0<3000){$('#ok').classList.add('on');return}
 if(Date.now()-lastSend<30000){toast('Please wait a few seconds before sending again');return}
 lastSend=Date.now();const btn=$('#send');btn.classList.add('load');
 const mail=()=>{location.href=`mailto:${EMAIL}?subject=${encodeURIComponent('['+topic()+'] Portfolio message from '+n)}&body=${encodeURIComponent(b+'\n\n- '+n+' ('+m+')')}`;okH.textContent='Message ready';okP.textContent='Your mail app should open with everything filled in. Nothing happened? Copy my email and write to me directly.'};
 const done=()=>{btn.classList.remove('load');$('#ok').classList.add('on')};
 if(CONFIG.formEndpoint)post({name:n,email:m,topic:topic(),message:b,_subject:'['+topic()+'] Portfolio message from '+n}).then(()=>{okH.textContent='Message sent';okP.textContent='Thanks for reaching out. I\'ll reply to your email soon.';done()}).catch(()=>{mail();done();toast('Sending failed, opening your mail app instead')});
 else setTimeout(()=>{mail();done()},700)};

/* ===== assistant: accurate local engine, optional real AI through your endpoint ===== */
const aip=$('#aip'),aim=$('#aim'),hist=[];
function skillQuery(t){
 if(/\b(link|profile|url|account|contact|reach)\b/.test(t))return null;
 const found=[];const keys=Object.keys(SK).concat(Object.keys(AL)).sort((a,b)=>b.length-a.length);let rest=' '+t+' ';
 keys.forEach(k=>{const re=new RegExp('(^|[^a-z0-9+#])'+k.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')+'(?=$|[^a-z0-9+#])');if(re.test(rest)){const key=SK[k]?k:AL[k];if(SK[key]&&!found.includes(key))found.push(key);rest=rest.replace(re,' ')}});
 const miss=[];const m=t.match(/(?:know|knows|use|uses|using|familiar with|experience (?:with|in)|worked with|work with|skilled in|proficient in|learn(?:ed|t)?)\s+([^?]+)/);
 if(m){m[1].split(/\band\b|,|\/|&|\bor\b/).forEach(c=>{c=c.replace(/\b(about|any|the|a|an|of|in|with|he|anok|his|experience|skills?|knowledge|using|him)\b/g,' ').replace(/\s+/g,' ').trim();
  if(!c||(c.length<2&&c!=='c')||c.length>24||c.split(' ').length>3)return;if(/^(for|to|on|at|as|when|how|what|which|why|these|those|this|that|it|its)\b/.test(c))return;if(/^(ai|artificial intelligence|generative ai|genai|llms?|data science|programming|coding|web|web development|backend|back end|frontend|front end|full stack|fullstack|cloud|databases?|mobile|iot|apis?|software|development|technology|tech)$/.test(c))return;if(/^(project|projects|internship|internships|education|certification|certifications|resume|college|work|anything|more|python|java)$/.test(c)&&SK[c]===undefined)return;
  if(SK[c]||AL[c]||found.includes(c))return;if(/edugenie|smartdine|tracker|leetcode|github|linkedin/.test(c))return;if(c==='c'||c==='c language')miss.push('C');else miss.push(c.replace(/\b\w/g,x=>x.toUpperCase()))})}
 if(!found.length&&!miss.length)return null;
 const lines=[];
 found.forEach(k=>{const s=SK[k],u=usedIn(k),ev=EVID[k];lines.push(`<b>${s.n}</b> is listed under ${s.g}${u.length?`, and used in ${u.join(' and ')}`:''}. ${ev||''}`.trim())});
 miss.forEach(x=>{const ev=EVID[x.toLowerCase()];lines.push(ev?`<b>${x}</b>: ${ev}`:`<b>${x}</b> isn't listed on his resume.`)});
 if(miss.length)lines.push(`Skills he does list: ${Object.values(DATA.skills).flat().slice(0,16).join(', ')} and more. ${L('See the toolbox','#stack')}`);
 return{h:lines.join('<br>'),s:[['Skills','#stack']]}}
const INT=[
 ['projects',/\b(project|projects|built|build|made|portfolio|apps?|created|develop(?:ed)?)\b/,()=>({h:B.projects()+`<br>${L('Open the case studies','#work')}`,s:[['Projects','#work']]})],
 ['skills',/\b(skills?|tech|technolog\w*|stack|languages?|tools?|frameworks?|toolbox|know|use|uses|used|using|backend|frontend|databases?)\b/,()=>({h:B.skills(),s:[['Toolbox','#stack']]})],
 ['intern',/\b(intern\w*|experience|smartbridge|apsche|tcoap|worked|job|jobs|role|roles|company|companies)\b/,()=>({h:B.intern(),s:[['Journey','#journey']]})],
 ['edu',/\b(cgpa|gpa|college|education|study|studies|degree|b\.?tech|school|marks|grades?|percent\w*|graduat\w*|universit\w*|qualification)\b/,()=>({h:B.edu(),s:[['Journey','#journey']]})],
 ['certs',/\b(certif\w*|cisco|oracle|eduskills|courses?)\b/,()=>({h:B.certs(),s:[['Certifications','#journey']]})],
 ['leet',/\b(leetcode|dsa|algorithms?|data structures?|coding|problems?)\b/,()=>({h:B.leet(),s:[['Activity','#activity']]})],
 ['resume',/\b(resume|cv)\b/,()=>({h:B.resume(),s:[['Resume','./assets/docs/Bodipogu-Anok-Resume.pdf']]})],
 ['contact',/\b(contact|email|mail|reach|hire|hiring|available|availability|opportunit\w*|linkedin|github|talk|connect|recruit\w*)\b/,()=>({h:B.contact(),s:[['Contact form','#contact']]})],
 ['where',/\b(where|location|based|city|india|vijayawada|country)\b/,()=>({h:'Anok is based in Vijayawada, India.',s:[]})],
 ['about',/\b(who|about|yourself|introduce|tell me|anok|bodipogu|summary|overview)\b/,()=>({h:B.about(),s:[['About','#about']]})],
 ['hi',/\b(hello|hi|hey|thanks|thank)\b/,()=>({h:'Hi! Ask me about Anok\'s projects, skills, internships, education, certifications or how to contact him.',s:[]})]];
function answer(q){const t=q.toLowerCase().replace(/[?!.;:]+/g,' ').replace(/\s+/g,' ').trim();if(!t)return null;
 const cnt=t.match(/how many (project|internship|certif|problem|dsa|skill|languag)/);
 if(cnt){const k=cnt[1];const v={project:`He has <b>3</b> major projects: EduGenie, SmartDine and the Lost &amp; Found Tracker.`,internship:'He has completed <b>2</b> internships in 2026: Generative AI (SmartBridge and APSCHE) and Full Stack Development (TCOAP).',certif:`He lists <b>${DATA.certs.length}</b> certifications.`,problem:B.leet(),dsa:B.leet(),skill:`He lists <b>${Object.values(DATA.skills).flat().length}</b> skills and technologies in the toolbox.`,languag:'His listed languages are Python, Java and SQL (plus HTML, CSS and JavaScript for the web).'}[k];return{h:v,s:[]}}
 for(const p of PROJ){if(new RegExp('\\b('+p[2]+')\\b').test(t)){const i=PROJ.indexOf(p);return{h:`<b>${p[0]}</b>: ${CS[IDS[i]].build} ${CS[IDS[i]].out} <a href="#" data-cs="${i}">Open case study</a>`,s:[['Projects','#work']]}}}
 const sk=skillQuery(t);if(sk)return sk;
 let hits=INT.filter(x=>x[1].test(t));if(hits.length>1)hits=hits.filter(x=>!['about','hi','where'].includes(x[0]));hits=hits.slice(0,2);
 if(hits.length){const a=hits.map(h=>h[2]());return{h:a.map(x=>x.h).join('<br><br>'),s:a.flatMap(x=>x.s).filter((v,i,arr)=>arr.findIndex(y=>y[0]===v[0])===i)}}
 return null}
const fallback=`I only know what's on this portfolio. Try asking about <b>projects</b>, <b>skills</b>, <b>internships</b>, <b>education</b> or <b>contact</b>, or ${L('email Anok','mailto:'+EMAIL)} directly.`;
const render=r=>r?r.h+(r.s&&r.s.length?`<div class="src">Source: ${r.s.map(x=>L(x[0],x[1])).join(' · ')}</div>`:''):fallback;
window.AnokAI={answer:q=>{const r=answer(q);return r?r.h.replace(/<[^>]+>/g,''):null}};
function say(h,who){const d=document.createElement('div');d.className='mg '+who;d.innerHTML=h;aim.appendChild(d);aim.scrollTop=aim.scrollHeight;return d}
let busy=false;
async function ask(q){if(busy)return;busy=true;say(esc(q),'u');const typ=say('<span class="dots"><i></i><i></i><i></i></span>','b');let html=null;
 if(CONFIG.assistantEndpoint){const ctl=new AbortController(),to=setTimeout(()=>ctl.abort(),15000);
  try{const r=await fetch(CONFIG.assistantEndpoint,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({messages:hist.slice(-6).concat([{role:'user',content:q}])}),signal:ctl.signal});if(r.ok){const j=await r.json();if(j.answer)html=mdLite(j.answer)}}catch(e){}clearTimeout(to)}
 const local=answer(q);if(!html)await new Promise(r=>setTimeout(r,500));
 typ.innerHTML=html||render(local);aim.scrollTop=aim.scrollHeight;
 hist.push({role:'user',content:q},{role:'assistant',content:(html||typ.textContent).slice(0,600)});busy=false}
const openAI=()=>{aip.classList.add('on');if(!aim.children.length)reset();setTimeout(()=>$('#aii').focus(),150)};
function reset(){aim.innerHTML='';hist.length=0;say('Hi! I answer questions about Anok using the content of this portfolio. What would you like to know?','b');
 $('#aic').innerHTML=['What has he built?','Does he know Django?','Internships','Education','How to contact?','Resume'].map(x=>`<button type="button">${x}</button>`).join('');$$('#aic button').forEach(b=>b.onclick=()=>ask(b.textContent))}
if(CONFIG.assistantEndpoint){$('#aisub').innerHTML='Answers about Anok <span class="aibadge">AI</span>'}
$('#aii').maxLength=300;
const closeAI=()=>aip.classList.remove('on');
$('#aib').onclick=()=>aip.classList.contains('on')?closeAI():openAI();$('#aix').onclick=closeAI;$('#aire').onclick=reset;
$('#aif').onsubmit=e=>{e.preventDefault();const v=$('#aii').value.trim();if(v){$('#aii').value='';ask(v)}};
aim.addEventListener('click',e=>{const c=e.target.closest('[data-cs]');if(c){e.preventDefault();closeAI();openCS(+c.dataset.cs);return}const a=e.target.closest('a[href^="#"]');if(a&&a.getAttribute('href').length>1){e.preventDefault();closeAI();setTimeout(()=>{const el=$(a.getAttribute('href'));el&&el.scrollIntoView({behavior:'smooth'})},120)}});

/* ===== terminal ===== */
const term=$('#term'),tmo=$('#tmo'),tmi=$('#tmi');let th=[],hp=0;
const out=(h,c)=>{const d=document.createElement('div');if(c)d.className=c;d.innerHTML=h;tmo.appendChild(d);tmo.scrollTop=tmo.scrollHeight};
const lev=(a,b)=>{const m=a.length,n=b.length,d=Array.from({length:m+1},(_,i)=>[i,...Array(n).fill(0)]);for(let j=1;j<=n;j++)d[0][j]=j;for(let i=1;i<=m;i++)for(let j=1;j<=n;j++)d[i][j]=Math.min(d[i-1][j]+1,d[i][j-1]+1,d[i-1][j-1]+(a[i-1]===b[j-1]?0:1));return d[m][n]};
const CM={
 help:()=>out('Commands:\n  whoami   about   skills [name]   projects [1-3]   experience\n  education   certs   contact   resume   open &lt;project&gt;\n  github   linkedin   theme [dark|light]   font [modern|editorial|classic]\n  ls   clear   exit      tip: try <span class="c">sudo hire anok</span>','m'),
 whoami:()=>out('Bodipogu Anok · AI &amp; Data Science engineering student · Vijayawada, India'),
 about:()=>out(B.about()),experience:()=>out(B.intern()),education:()=>out(B.edu()),certs:()=>out(B.certs()),contact:()=>out(B.contact()),
 ls:()=>out('about  skills  projects  experience  education  certs  contact  resume','m'),
 clear:()=>{tmo.innerHTML=''},exit:()=>closeTerm()};
function run(line){out(`<span class="p">$</span> ${esc(line)}`);const raw=line.trim();if(!raw)return;const [c,...a]=raw.toLowerCase().split(/\s+/),arg=a.join(' ');
 if(raw.toLowerCase()==='sudo hire anok'){out('[sudo] permission granted. Opening the contact form…','p');closeTerm();setTimeout(()=>go('#contact'),250);return}
 if(c==='skills'){if(!arg)return out(B.skills());const r=skillQuery(arg+' ');return out(r?r.h:`${esc(arg)} isn't listed on his resume.`)}
 if(c==='projects'){const n=parseInt(arg,10);if(n>=1&&n<=3)return out(`<b>${PROJ[n-1][0]}</b>: ${CS[IDS[n-1]].build}<br>${CS[IDS[n-1]].out}`);return out(B.projects())}
 if(c==='open'){const i=PROJ.findIndex(p=>new RegExp('\\b('+p[2]+')\\b').test(arg)||p[1]===arg);if(i<0)return out('usage: open &lt;edugenie|smartdine|tracker&gt;','m');out(`Opening ${PROJ[i][0]} case study…`,'m');closeTerm();return setTimeout(()=>openCS(i),200)}
 if(c==='resume'){out('Opening resume preview…','m');closeTerm();return setTimeout(openResume,200)}
 if(c==='github'){out('Opening GitHub…','m');return open(GH,'_blank')}
 if(c==='linkedin'){out('Opening LinkedIn…','m');return open(LI,'_blank')}
 if(c==='theme'){const w=['dark','light'].includes(arg)?arg:null;if(!w||document.documentElement.dataset.theme!==w)$('#th').click();return out('Theme: '+document.documentElement.dataset.theme,'m')}
 if(c==='font'){const f=['modern','editorial','classic'];if(f.includes(arg)){let g=0;while(document.documentElement.dataset.font!==arg&&g++<4)$('#fb').click()}else $('#fb').click();return out('Font style: '+document.documentElement.dataset.font,'m')}
 if(CM[c])return CM[c]();
 const all=Object.keys(CM).concat(['skills','projects','open','resume','github','linkedin','theme','font']);const best=all.map(x=>[x,lev(c,x)]).sort((x,y)=>x[1]-y[1])[0];
 out(`command not found: ${esc(c)}.${best&&best[1]<=2?` Did you mean <span class="c">${best[0]}</span>?`:''} Type <span class="c">help</span> for a list.`,'m')}
const openTerm=()=>{term.classList.add('on');term.setAttribute('aria-hidden','false');if(!tmo.children.length)out('Welcome to anok-terminal. Type <span class="c">help</span> to see commands. Press Tab to autocomplete.','m');setTimeout(()=>tmi.focus(),100)};
const closeTerm=()=>{term.classList.remove('on');term.setAttribute('aria-hidden','true')};
$('#tmc').innerHTML=['help','skills','projects','experience','contact','resume','clear'].map(x=>`<button type="button">${x}</button>`).join('');
$$('#tmc button').forEach(b=>b.onclick=()=>{run(b.textContent)});
$('#tmx').onclick=closeTerm;term.addEventListener('click',e=>{if(e.target===term)closeTerm()});
$('#tmf').onsubmit=e=>{e.preventDefault();const v=tmi.value;tmi.value='';if(v.trim()){th.push(v);hp=th.length}run(v)};
tmi.addEventListener('keydown',e=>{
 if(e.key==='ArrowUp'){e.preventDefault();hp=Math.max(0,hp-1);tmi.value=th[hp]||''}
 else if(e.key==='ArrowDown'){e.preventDefault();hp=Math.min(th.length,hp+1);tmi.value=th[hp]||''}
 else if(e.key==='Tab'){e.preventDefault();const v=tmi.value.toLowerCase();if(!v)return;const c=Object.keys(CM).concat(['skills','projects','open','resume','github','linkedin','theme','font']).filter(x=>x.startsWith(v));if(c.length===1)tmi.value=c[0];else if(c.length>1)out(c.join('  '),'m')}});
addEventListener('keydown',e=>{const typing=/INPUT|TEXTAREA|SELECT/.test(document.activeElement.tagName);
 if(e.key==='`'&&!typing&&!e.ctrlKey&&!e.metaKey){e.preventDefault();term.classList.contains('on')?closeTerm():openTerm()}
 if(e.key==='Escape'){closeTerm();closeAI()}});
cmds.push(['📄','Preview resume','',openResume],['💬','Ask about Anok','',openAI],['⌨️','Open terminal','`',openTerm],['📝','Go to Notes','',()=>go('#notes')],['💌','Write a recommendation','',recForm],['📊','Go to Activity','',()=>go('#activity')]);
})();

/* ---------- offline-safe logo fallback: if a CDN logo can't load, show a brand-colored badge ---------- */
(function(){
const B={python:['3776AB','Py'],java:['ED8B00','Jv'],postgresql:['336791','Pg'],mongodb:['47A248','Mg'],django:['44B78B','Dj'],fastapi:['009688','FA'],javascript:['F7DF1E','JS','111'],html5:['E34F26','H5'],css3:['1572B6','C3'],numpy:['4DABCF','Np'],pandas:['150458','Pd'],matplotlib:['11557C','Mp'],flutter:['02569B','Fl'],firebase:['FFCA28','Fb','111'],postman:['FF6C37','Pm'],git:['F05032','Gt'],github:['6E5494','GH'],googlegemini:['8E75B2','Gm'],googlecloud:['4285F4','GC'],jsonwebtokens:['D63AFF','JW'],espressif:['E7352C','ES'],cisco:['1BA0D7','Ci'],oracle:['F80000','Or']};
const slug=u=>{let m=u.match(/simpleicons\.org\/([^\/?]+)/)||u.match(/\/icons\/([^\/]+)\//);return m?m[1]:null};
const fix=img=>{if(img.dataset.fb)return;const u=img.currentSrc||img.src||'';if(!/simpleicons\.org|devicon/.test(u))return;
 const k=slug(u)||'x',b=B[k]||['F59E0B',k.slice(0,2).replace(/^./,c=>c.toUpperCase())];
 const svg=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48"><rect width="48" height="48" rx="12" fill="#${b[0]}"/><text x="24" y="31" font-size="20" font-weight="700" font-family="Arial,sans-serif" text-anchor="middle" fill="#${b[2]||'fff'}">${b[1]}</text></svg>`;
 img.dataset.fb=1;img.classList.remove('inv');img.style.padding='0';img.src='data:image/svg+xml,'+encodeURIComponent(svg)};
document.addEventListener('error',e=>{if(e.target.tagName==='IMG'&&/simpleicons\.org|devicon/.test(e.target.src)){e.stopPropagation();fix(e.target)}},true);
const scan=()=>$$('img').forEach(i=>{if(i.complete&&!i.naturalWidth)fix(i)});
addEventListener('load',()=>{scan();setTimeout(scan,1500);setTimeout(scan,4000)});
})();
