const services=[
{n:'Bag restoration',c:'bag',i:0,d:'Restore and care for well-loved leather goods.',options:['Handbag restoration','Leather assessment','Strap and hardware repair']},
{n:'Shoe repairs',c:'shoe',i:1,d:'Care for worn soles, stitching and leather.',options:['Sole replacement','Leather repair','Stitching and reinforcement']},
{n:'Key cutting',c:'key',i:2,d:'Ask about duplicate keys and key services.',options:['Key duplication','Key type assessment','Remote duplication enquiries']},
{n:'High heel repairs',c:'shoe',i:3,d:'Worn heel tips, damaged heels and support.',options:['Heel tip replacement','Heel assessment','Heel repair']},
{n:'Sneaker repairs',c:'shoe',i:4,d:'Repair worn or separated sneaker soles.',options:['Sole assessment','Rebonding','Sneaker restoration']},
{n:'Colour restoration',c:'bag',i:5,d:'Refresh scuffed and faded leather surfaces.',options:['Colour assessment','Leather treatment','Surface restoration']},
{n:'Stitching',c:'bag',i:6,d:'Repair worn seams and loose stitching.',options:['Seam repair','Strap reinforcement','Leather stitching']},
{n:'Cleaning & care',c:'bag',i:7,d:'Care tailored to the material and condition.',options:['Leather cleaning','Handbag care','Material assessment']},
{n:'Hardware replacement',c:'bag',i:8,d:'Straps, buckles, zips and other components.',options:['Zip replacement','Buckle replacement','Handbag strap repair']}
];
const grid=document.querySelector('#service-grid');
const qs=(s)=>document.querySelector(s);
let filter='all', activeService='';
function render(){grid.innerHTML='';services.filter(s=>filter==='all'||s.c===filter).forEach(s=>{let b=document.createElement('button');b.className='service-card';b.innerHTML='<div class="service-photo" style="background-image:url(assets/service-'+s.i+'.jpg)"></div><div class="service-body"><h3>'+s.n+'</h3><p>'+s.d+'</p><span>View repair options</span></div>';b.onclick=()=>openDetail(s);grid.appendChild(b)});}
function setFilter(f){filter=f;document.querySelectorAll('[data-filter]').forEach(b=>{b.classList.toggle('selected',b.dataset.filter===f);b.setAttribute('aria-pressed',b.dataset.filter===f)});render()}
document.querySelectorAll('[data-filter]').forEach(b=>b.onclick=()=>setFilter(b.dataset.filter));document.querySelectorAll('[data-filter-link]').forEach(b=>b.onclick=()=>setFilter(b.dataset.filterLink));render();
const detail=qs('#detail-dialog'), quote=qs('#quote-dialog'), select=qs('#quote-service');
select.innerHTML='<option value="">Choose a service</option>'+services.map(s=>'<option>'+s.n+'</option>').join('')+'<option>Other repair</option>';
function openDetail(s){activeService=s.n;qs('#detail-content').innerHTML='<div class="dialog-photo" style="background-image:url(assets/service-'+s.i+'.jpg)"></div><h2>'+s.n+'</h2><p>'+s.d+' Final repair options depend on inspection and material condition.</p><ul class="dialog-list">'+s.options.map(o=>'<li>'+o+'</li>').join('')+'</ul>';detail.showModal()}
function openQuote(service=''){qs('#quote-result').hidden=true;qs('#quote-form').hidden=false;select.value=service;qs('#description').value='';qs('#copy-status').textContent='';quote.showModal()}
document.querySelectorAll('[data-quote]').forEach(b=>b.onclick=()=>openQuote());qs('#detail-quote').onclick=()=>{detail.close();openQuote(activeService)};
qs('#quote-form').onsubmit=e=>{e.preventDefault();qs('#draft').value='Hello Keyshoe, I would like to enquire about '+select.value.toLowerCase()+'.\n\n'+qs('#description').value+'\n\nCould you let me know the repair options and estimated price?';qs('#quote-form').hidden=true;qs('#quote-result').hidden=false};
qs('#copy').onclick=async()=>{try{await navigator.clipboard.writeText(qs('#draft').value);qs('#copy-status').textContent='Enquiry copied.'}catch{qs('#draft').select();qs('#copy-status').textContent='Select and copy the draft manually.'}};
[detail,quote].forEach(d=>d.addEventListener('click',e=>{if(e.target===d){const r=d.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)d.close()}}));
let slide=0,paused=matchMedia('(prefers-reduced-motion: reduce)').matches,timer;const cap=['THE ART OF BAG RESTORATION','EXPERT SHOE REPAIRS','PRECISION KEY CUTTING'];
function setSlide(i){slide=i;document.querySelectorAll('.hero-photo').forEach((p,j)=>p.classList.toggle('active',i===j));document.querySelectorAll('[data-slide]').forEach((b,j)=>{b.classList.toggle('active',i===j);b.setAttribute('aria-pressed',i===j)});qs('#slide-caption').textContent=cap[i]}
function start(){clearInterval(timer);if(!paused)timer=setInterval(()=>setSlide((slide+1)%3),7000)} document.querySelectorAll('[data-slide]').forEach(b=>b.onclick=()=>{setSlide(Number(b.dataset.slide));start()});qs('.pause').onclick=()=>{paused=!paused;qs('.pause').textContent=paused?'▶':'Ⅱ';qs('.pause').setAttribute('aria-label',paused?'Play slideshow':'Pause slideshow');start()};start();
qs('#compare-range').oninput=e=>{const val=e.target.value;qs('#before').style.clipPath='inset(0 '+(100-val)+'% 0 0)';qs('#handle').style.left=val+'%'};
const eras={'1983':['Where it all began','Joseph Tan establishes the family business in 1983, laying the foundation for a legacy in repair craftsmanship.'],second:['A craft passed down','Ju represents the second generation, continuing the knowledge and craftsmanship passed from father to son.'],today:['Continuing the craft','A family heritage of repair, restoration and care for the belongings people value.']};
document.querySelectorAll('[data-era]').forEach(b=>b.onclick=()=>{document.querySelectorAll('[data-era]').forEach(t=>{t.classList.toggle('active',t===b);t.setAttribute('aria-selected',t===b)});const era=eras[b.dataset.era];qs('#timeline-content').innerHTML='<strong>'+era[0]+'</strong><p>'+era[1]+'</p>'});
const mobile=qs('#mobile'),desktop=qs('#desktop'),shell=qs('#shell');
const previewMode=new URLSearchParams(location.search).get('view');
let preferredView=['mobile','desktop'].includes(previewMode)?previewMode:null;
function fitPreview(){
  const w=document.documentElement.clientWidth;
  const m=preferredView?preferredView==='mobile':w<=720;
  const scaleDesktop=!m && w<1040;
  shell.classList.toggle('mobile',m);
  shell.style.width=scaleDesktop?'1280px':'';
  shell.style.zoom=scaleDesktop?String(w/1280):'';
  for(const button of [mobile,desktop]){
    const pressed=button===(m?mobile:desktop);
    button.classList.toggle('chosen',pressed);
    button.setAttribute('aria-pressed',String(pressed));
  }
}
function view(mode){
  const offset=qs('.previewbar').offsetHeight;
  const sections=Array.from(shell.querySelectorAll('main > section'));
  const section=sections.find(s=>s.getBoundingClientRect().bottom>offset && s.getBoundingClientRect().top<=offset);
  preferredView=mode;
  const url=new URL(location.href);
  url.searchParams.set('view',mode);
  history.replaceState(null,'',url);
  fitPreview();
  const top=section?window.scrollY+section.getBoundingClientRect().top-offset:0;
  window.scrollTo({top,behavior:'instant'});
}
mobile.onclick=()=>view('mobile');
desktop.onclick=()=>view('desktop');
window.addEventListener('resize',fitPreview);
fitPreview();
const menu=qs('.menu'),nav=qs('#nav');menu.onclick=()=>{let isOpen=nav.classList.toggle('open');menu.setAttribute('aria-expanded',isOpen);menu.textContent=isOpen?'×':'☰'};nav.querySelectorAll('a').forEach(a=>a.onclick=()=>{nav.classList.remove('open');menu.setAttribute('aria-expanded','false');menu.textContent='☰'});
