const qs = selector => document.querySelector(selector);
const all = selector => document.querySelectorAll(selector);
const languageKey = 'keyshoe.preview.language';
const params = new URLSearchParams(location.search);

function initialLanguage() {
  const requested = params.get('lang');
  if (requested === 'th' || requested === 'en') return requested;
  try {
    if (localStorage.getItem(languageKey) === 'th') return 'th';
  } catch { /* Storage may be disabled. The URL still works. */ }
  return 'en';
}

// The English HTML remains readable without JavaScript. Translate only text
// and labels, keeping the original links, form fields and event handlers.
const translations = [];
for (const [source, target] of [
  ['data-th', null], ['data-th-aria', 'aria-label'], ['data-th-placeholder', 'placeholder']
]) {
  for (const el of all('[' + source + ']')) {
    const en = target ? el.getAttribute(target) : el.textContent;
    translations.push({el, target, en, th: el.getAttribute(source)});
  }
}

const copy = {
  en: {
    title: document.title,
    description: qs('meta[name="description"]').content,
    menu: ['Open menu', 'Close menu'],
    playback: ['Pause slideshow', 'Play slideshow'],
    slides: ['THE ART OF BAG RESTORATION', 'EXPERT SHOE REPAIRS', 'PRECISION KEY CUTTING'],
    options: 'View repair options',
    condition: 'Final repair options depend on inspection and material condition.',
    choose: 'Choose a service',
    other: 'Other repair',
    missing: ['Please choose a service.', 'Please describe the problem.'],
    draft: (service, description) => `Hello Keyshoe, I would like to enquire about ${service.toLowerCase()}.\n\n${description}\n\nCould you let me know the repair options and estimated price?`,
    copied: 'Enquiry copied.',
    manual: 'Select and copy the draft manually.',
    eras: {
      '1983': ['Where it all began', 'Joseph Tan establishes the family business in 1983, laying the foundation for a legacy in repair craftsmanship.'],
      second: ['A craft passed down', 'Ju represents the second generation, continuing the knowledge and craftsmanship passed from father to son.'],
      today: ['Continuing the craft', 'A family heritage of repair, restoration and care for the belongings people value.']
    }
  },
  th: {
    title: 'Keyshoe — ซ่อมรองเท้า ฟื้นฟูกระเป๋า และตัดกุญแจ',
    description: 'เว็บไซต์ตัวอย่างของ Keyshoe ร้านซ่อมรองเท้า ฟื้นฟูกระเป๋า และตัดกุญแจ สืบทอดฝีมือจากรุ่นพ่อสู่รุ่นลูก',
    menu: ['เปิดเมนู', 'ปิดเมนู'],
    playback: ['หยุดสไลด์ชั่วคราว', 'เล่นสไลด์'],
    slides: ['ศิลปะการฟื้นฟูกระเป๋า', 'งานซ่อมรองเท้าโดยช่างผู้ชำนาญ', 'งานตัดกุญแจที่แม่นยำ'],
    options: 'ดูวิธีซ่อม',
    condition: 'ช่างจะแนะนำวิธีซ่อมที่เหมาะสมหลังตรวจดูชิ้นงานและสภาพวัสดุ',
    choose: 'เลือกบริการ',
    other: 'งานซ่อมอื่น ๆ',
    missing: ['กรุณาเลือกบริการ', 'กรุณาอธิบายปัญหาที่พบ'],
    draft: (service, description) => `สวัสดี Keyshoe ขอสอบถามเกี่ยวกับบริการ${service}\n\n${description}\n\nรบกวนแนะนำวิธีซ่อมและแจ้งราคาโดยประมาณได้ไหม ขอบคุณมาก`,
    copied: 'คัดลอกข้อความแล้ว',
    manual: 'กรุณาเลือกข้อความแล้วคัดลอกด้วยตนเอง',
    eras: {
      '1983': ['จุดเริ่มต้นของเรา', 'Joseph Tan เปิดร้านในปี 1983 วางรากฐานงานซ่อมที่กลายเป็นอาชีพของครอบครัว'],
      second: ['ส่งต่อฝีมือจากพ่อสู่ลูก', 'Ju ช่างรุ่นที่สองของครอบครัว สานต่องานซ่อมด้วยความรู้และฝีมือที่ได้รับจากคุณพ่อ'],
      today: ['สานต่องานช่างของครอบครัว', 'เรายังคงซ่อมแซม ฟื้นฟู และดูแลข้าวของที่มีความหมายให้เจ้าของได้ใช้ต่อไป']
    }
  }
};

// Stable keys keep the same service selected in either language.
const services = [
  {
    id: 'bag', category: 'bag', image: 0,
    en: ['Bag restoration', 'Restore and care for well-loved leather goods.', ['Handbag restoration', 'Leather assessment', 'Strap and hardware repair']],
    th: ['ฟื้นฟูกระเป๋า', 'ดูแลกระเป๋าและเครื่องหนังชิ้นโปรดให้กลับมาน่าใช้', ['ฟื้นฟูสภาพกระเป๋า', 'ตรวจสภาพหนัง', 'ซ่อมสายและอะไหล่กระเป๋า']]
  },
  {
    id: 'shoe', category: 'shoe', image: 1,
    en: ['Shoe repairs', 'Care for worn soles, stitching and leather.', ['Sole replacement', 'Leather repair', 'Stitching and reinforcement']],
    th: ['ซ่อมรองเท้า', 'ซ่อมพื้นสึก ตะเข็บหลุด และหนังที่ชำรุด', ['เปลี่ยนพื้นรองเท้า', 'ซ่อมหนังรองเท้า', 'เย็บซ่อมและเสริมความแข็งแรง']]
  },
  {
    id: 'key', category: 'key', image: 2,
    en: ['Key cutting', 'Ask about duplicate keys and key services.', ['Key duplication', 'Key type assessment', 'Remote duplication enquiries']],
    th: ['ตัดกุญแจ', 'สอบถามเรื่องทำกุญแจสำรองและบริการอื่น ๆ', ['ทำกุญแจสำรอง', 'ตรวจสอบชนิดกุญแจ', 'สอบถามเรื่องทำรีโมตสำรอง']]
  },
  {
    id: 'heels', category: 'shoe', image: 3,
    en: ['High heel repairs', 'Worn heel tips, damaged heels and support.', ['Heel tip replacement', 'Heel assessment', 'Heel repair']],
    th: ['ซ่อมรองเท้าส้นสูง', 'ดูแลส้นที่ชำรุดและเปลี่ยนยางรองส้นที่สึก', ['เปลี่ยนยางรองส้น', 'ตรวจสภาพส้นรองเท้า', 'ซ่อมส้นรองเท้า']]
  },
  {
    id: 'sneakers', category: 'shoe', image: 4,
    en: ['Sneaker repairs', 'Repair worn or separated sneaker soles.', ['Sole assessment', 'Rebonding', 'Sneaker restoration']],
    th: ['ซ่อมรองเท้าผ้าใบ', 'ซ่อมพื้นรองเท้าที่สึกหรือหลุดล่อน', ['ตรวจสภาพพื้นรองเท้า', 'ติดกาวพื้นรองเท้าใหม่', 'ฟื้นฟูสภาพรองเท้าผ้าใบ']]
  },
  {
    id: 'colour', category: 'bag', image: 5,
    en: ['Colour restoration', 'Refresh scuffed and faded leather surfaces.', ['Colour assessment', 'Leather treatment', 'Surface restoration']],
    th: ['ฟื้นฟูสีหนัง', 'ปรับสีหนังที่ซีดจางหรือมีรอยถลอก', ['ตรวจดูสีหนัง', 'บำรุงหนัง', 'ฟื้นฟูผิวเครื่องหนัง']]
  },
  {
    id: 'stitching', category: 'bag', image: 6,
    en: ['Stitching', 'Repair worn seams and loose stitching.', ['Seam repair', 'Strap reinforcement', 'Leather stitching']],
    th: ['เย็บซ่อม', 'เย็บซ่อมตะเข็บปริและด้ายที่หลุดลุ่ย', ['ซ่อมตะเข็บ', 'เย็บเสริมสายกระเป๋า', 'เย็บเครื่องหนัง']]
  },
  {
    id: 'care', category: 'bag', image: 7,
    en: ['Cleaning & care', 'Care tailored to the material and condition.', ['Leather cleaning', 'Handbag care', 'Material assessment']],
    th: ['ทำความสะอาดและดูแล', 'เลือกวิธีดูแลให้เหมาะกับวัสดุและสภาพชิ้นงาน', ['ทำความสะอาดหนัง', 'ดูแลกระเป๋า', 'ตรวจสภาพวัสดุ']]
  },
  {
    id: 'hardware', category: 'bag', image: 8,
    en: ['Hardware replacement', 'Straps, buckles, zips and other components.', ['Zip replacement', 'Buckle replacement', 'Handbag strap repair']],
    th: ['เปลี่ยนอะไหล่', 'เปลี่ยนสาย หัวเข็มขัด ซิป และอะไหล่อื่น ๆ', ['เปลี่ยนซิป', 'เปลี่ยนหัวเข็มขัด', 'ซ่อมสายกระเป๋า']]
  }
];

let lang = initialLanguage();
let strings = copy[lang];
const grid = qs('#service-grid');
const detail = qs('#detail-dialog');
const quote = qs('#quote-dialog');
const select = qs('#quote-service');
const description = qs('#description');
const form = qs('#quote-form');
const result = qs('#quote-result');
let filter = 'all';
let activeService;
let copyStatus = '';

function renderServices() {
  grid.replaceChildren();
  for (const service of services) {
    if (filter !== 'all' && filter !== service.category) continue;
    const [name, summary] = service[lang];
    const button = document.createElement('button');
    button.className = 'service-card';
    button.innerHTML = `<div class="service-photo" style="background-image:url(assets/service-${service.image}.jpg)"></div>
      <div class="service-body"><h3>${name}</h3><p>${summary}</p><span>${strings.options}</span></div>`;
    button.onclick = () => {
      activeService = service;
      renderDetail();
      detail.showModal();
    };
    grid.appendChild(button);
  }
}

function setFilter(value) {
  filter = value;
  all('[data-filter]').forEach(button => {
    const selected = button.dataset.filter === filter;
    button.classList.toggle('selected', selected);
    button.setAttribute('aria-pressed', selected);
  });
  renderServices();
}

all('[data-filter]').forEach(button => button.onclick = () => setFilter(button.dataset.filter));
all('[data-filter-link]').forEach(link => link.onclick = () => setFilter(link.dataset.filterLink));

function renderDetail() {
  const [name, summary, options] = activeService[lang];
  qs('#detail-content').innerHTML = `<div class="dialog-photo" style="background-image:url(assets/service-${activeService.image}.jpg)"></div>
    <h2 id="service-title">${name}</h2><p>${summary} ${strings.condition}</p>
    <ul class="dialog-list">${options.map(option => '<li>' + option + '</li>').join('')}</ul>`;
}

function renderEnquiry() {
  const selected = select.value;
  select.replaceChildren(
    new Option(strings.choose, ''),
    ...services.map(service => new Option(service[lang][0], service.id)),
    new Option(strings.other, 'other')
  );
  select.value = selected;
  if (!result.hidden) renderDraft();
  qs('#copy-status').textContent = strings[copyStatus] || '';
}

function openQuote(service = '') {
  result.hidden = true;
  form.hidden = false;
  select.value = service;
  description.value = '';
  copyStatus = '';
  qs('#copy-status').textContent = '';
  quote.showModal();
}

all('[data-quote]').forEach(button => button.onclick = () => openQuote());
qs('#detail-quote').onclick = () => {
  detail.close();
  openQuote(activeService.id);
};

[select, description].forEach((field, index) => {
  field.oninvalid = () => field.setCustomValidity(strings.missing[index]);
  field.oninput = () => field.setCustomValidity('');
  quote.addEventListener('close', () => field.setCustomValidity(''));
});

function renderDraft() {
  qs('#draft').value = strings.draft(select.selectedOptions[0].text, description.value);
}

form.onsubmit = event => {
  event.preventDefault();
  renderDraft();
  form.hidden = true;
  result.hidden = false;
};

qs('#copy').onclick = async () => {
  try {
    await navigator.clipboard.writeText(qs('#draft').value);
    copyStatus = 'copied';
  } catch {
    qs('#draft').select();
    copyStatus = 'manual';
  }
  qs('#copy-status').textContent = strings[copyStatus];
};

[detail, quote].forEach(dialog => dialog.addEventListener('click', event => {
  if (event.target !== dialog) return;
  const rect = dialog.getBoundingClientRect();
  if (event.clientX < rect.left || event.clientX > rect.right ||
      event.clientY < rect.top || event.clientY > rect.bottom) dialog.close();
}));

let slide = 0;
let paused = matchMedia('(prefers-reduced-motion: reduce)').matches;
let timer;
function setSlide(index) {
  slide = index;
  all('.hero-photo').forEach((photo, i) => photo.classList.toggle('active', i === slide));
  all('[data-slide]').forEach((button, i) => {
    button.classList.toggle('active', i === slide);
    button.setAttribute('aria-pressed', i === slide);
  });
  qs('#slide-caption').textContent = strings.slides[slide];
}
function start() {
  clearInterval(timer);
  if (!paused) timer = setInterval(() => setSlide((slide + 1) % strings.slides.length), 7000);
}
function showPlayback() {
  qs('.pause').textContent = paused ? '▶' : 'Ⅱ';
  qs('.pause').setAttribute('aria-label', strings.playback[Number(paused)]);
}
all('[data-slide]').forEach(button => button.onclick = () => {
  setSlide(Number(button.dataset.slide));
  start();
});
qs('.pause').onclick = () => {
  paused = !paused;
  showPlayback();
  start();
};

qs('#compare-range').oninput = event => {
  const value = event.target.value;
  qs('#before').style.clipPath = 'inset(0 ' + (100 - value) + '% 0 0)';
  qs('#handle').style.left = value + '%';
};

let era = '1983';
function showEra(key) {
  era = key;
  all('[data-era]').forEach(button => {
    const selected = button.dataset.era === era;
    button.classList.toggle('active', selected);
    button.setAttribute('aria-selected', selected);
  });
  const [heading, paragraph] = strings.eras[era];
  qs('#timeline-content strong').textContent = heading;
  qs('#timeline-content p').textContent = paragraph;
}
all('[data-era]').forEach(button => button.onclick = () => showEra(button.dataset.era));

const mobile=qs('#mobile'),desktop=qs('#desktop'),shell=qs('#shell');
const previewMode = params.get('view');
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
const menu = qs('.menu');
const nav = qs('#nav');
function setMenu(open) {
  nav.classList.toggle('open', open);
  menu.setAttribute('aria-expanded', open);
  menu.setAttribute('aria-label', strings.menu[Number(open)]);
  menu.textContent = open ? '×' : '☰';
}
menu.onclick = () => setMenu(!nav.classList.contains('open'));
nav.querySelectorAll('a').forEach(link => link.onclick = () => setMenu(false));

function renderLanguage() {
  strings = copy[lang];
  document.documentElement.lang = lang;
  document.title = strings.title;
  qs('meta[name="description"]').content = strings.description;
  for (const item of translations) {
    if (item.target) item.el.setAttribute(item.target, item[lang]);
    else item.el.textContent = item[lang];
  }
  all('[data-lang]').forEach(button => {
    button.setAttribute('aria-pressed', button.dataset.lang === lang);
  });
  setFilter(filter);
  if (activeService) renderDetail();
  renderEnquiry();
  setSlide(slide);
  showPlayback();
  showEra(era);
  setMenu(nav.classList.contains('open'));
}

function changeLanguage(next) {
  const url = new URL(location.href);
  url.searchParams.set('lang', next);
  history.replaceState(history.state, '', url);
  try { localStorage.setItem(languageKey, next); } catch { /* URL fallback */ }
  if (next === lang) return;

  // Keep the current section in place when the new copy changes page height.
  const midpoint = qs('.previewbar').offsetHeight + 1;
  const current = [...qs('.site').children].find(el => {
    const rect = el.getBoundingClientRect();
    return rect.top <= midpoint && rect.bottom > midpoint;
  });
  const oldTop = current?.getBoundingClientRect().top;
  lang = next;
  renderLanguage();
  if (current) {
    const shift = current.getBoundingClientRect().top - oldTop;
    window.scrollBy({top: shift, behavior: 'instant'});
  }
}

all('[data-lang]').forEach(button => button.onclick = () => changeLanguage(button.dataset.lang));
fitPreview();
renderLanguage();
start();
