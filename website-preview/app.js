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

// Include the shop details and a second, decorative copy before collecting translations.
const announcements = qs('.announcements');
for (const field of announcements.querySelectorAll('[data-shop]')) {
  const source = document.getElementById(field.dataset.shop);
  const separator = field.parentElement === announcements ? '' : ' · ';
  field.textContent = separator + source.textContent;
  field.dataset.th = separator + source.dataset.th;
}
const repeat = announcements.cloneNode(true);
repeat.setAttribute('aria-hidden', 'true');
announcements.after(repeat);

// The English HTML remains readable without JavaScript. Translate only text
// and labels, keeping the original links, form fields and event handlers.
const translations = [];
for (const [source, target] of [
  ['data-th', null], ['data-th-aria', 'aria-label'], ['data-th-placeholder', 'placeholder'],
  ['data-th-alt', 'alt']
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
    timelinePlayback: ['Pause timeline', 'Play timeline'],
    announcementPlayback: ['Pause announcements', 'Resume announcements'],
    slides: ['KEYSHOE AT PARKWAY PARADE', 'THE ART OF BAG RESTORATION', 'EXPERT SHOE REPAIRS', 'PRECISION KEY CUTTING', 'FINISHING THE KEY BY HAND'],
    groups: {shoe: 'Shoes', bag: 'Bags & leather', key: 'Keys & Remotes'},
    options: 'View details',
    stages: ['Before', 'After'],
    example: 'AI illustration of a possible repair. Results vary by item.',
    keyExample: 'Illustrative image. Please check compatibility with us.',
    repair: 'Repair options',
    check: 'What to bring or check',
    materials: 'Materials',
    parts: 'Parts & compatibility',
    timing: 'Estimated turnaround',
    choose: 'Choose a service',
    cleaning: 'How we clean your shoes',
    cleaningExample: 'AI illustration of shoe cleaning. Results vary by material and stain.',
    cleaningPrompt: 'For example, my suede trainers have a stain near the toe.',
    other: 'Other service',
    missing: ['Please choose a service.', 'Please tell us what you need.'],
    draft: (service, description) => `Hello Keyshoe, I would like to enquire about ${service.toLowerCase()}.\n\n${description}\n\nCould you let me know the options, estimated price and turnaround time?`,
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
    timelinePlayback: ['หยุดไทม์ไลน์ชั่วคราว', 'เล่นไทม์ไลน์'],
    announcementPlayback: ['หยุดแถบประกาศชั่วคราว', 'เลื่อนแถบประกาศต่อ'],
    slides: ['หน้าร้าน Keyshoe ที่ Parkway Parade', 'ศิลปะการฟื้นฟูกระเป๋า', 'งานซ่อมรองเท้าโดยช่างผู้ชำนาญ', 'ตัดกุญแจด้วยเครื่อง', 'ช่างเจียรเก็บขอบกุญแจ'],
    groups: {shoe: 'รองเท้า', bag: 'กระเป๋าและเครื่องหนัง', key: 'กุญแจและรีโมต'},
    options: 'ดูรายละเอียด',
    stages: ['ก่อนซ่อม', 'หลังซ่อม'],
    example: 'ภาพจำลองสร้างด้วย AI ผลลัพธ์จริงขึ้นอยู่กับสภาพของแต่ละชิ้น',
    keyExample: 'ภาพประกอบ โปรดสอบถามรุ่นที่รองรับกับทางร้าน',
    repair: 'วิธีซ่อมที่เป็นไปได้',
    check: 'สิ่งที่ควรเตรียมหรือตรวจสอบ',
    materials: 'วัสดุที่ใช้',
    parts: 'อะไหล่และรุ่นที่รองรับ',
    timing: 'ระยะเวลาโดยประมาณ',
    choose: 'เลือกบริการ',
    cleaning: 'วิธีทำความสะอาดรองเท้า',
    cleaningExample: 'ภาพจำลองการทำความสะอาดรองเท้าสร้างด้วย AI ผลลัพธ์ขึ้นอยู่กับวัสดุและชนิดของคราบ',
    cleaningPrompt: 'เช่น รองเท้าผ้าใบหนังกลับมีคราบบริเวณหัวรองเท้า',
    other: 'บริการอื่น ๆ',
    missing: ['กรุณาเลือกบริการ', 'กรุณาระบุสิ่งที่ต้องการ'],
    draft: (service, description) => `สวัสดี Keyshoe ขอสอบถามเกี่ยวกับบริการ${service}\n\n${description}\n\nรบกวนแจ้งตัวเลือก ราคา และระยะเวลาโดยประมาณได้ไหม ขอบคุณมาก`,
    copied: 'คัดลอกข้อความแล้ว',
    manual: 'กรุณาเลือกข้อความแล้วคัดลอกด้วยตนเอง',
    eras: {
      '1983': ['จุดเริ่มต้นของเรา', 'Joseph Tan เปิดร้านในปี 1983 วางรากฐานงานซ่อมที่กลายเป็นอาชีพของครอบครัว'],
      second: ['ส่งต่อฝีมือจากพ่อสู่ลูก', 'Ju ช่างรุ่นที่สองของครอบครัว สานต่องานซ่อมด้วยความรู้และฝีมือที่ได้รับจากคุณพ่อ'],
      today: ['สานต่องานช่างของครอบครัว', 'เรายังคงซ่อมแซม ฟื้นฟู และดูแลข้าวของที่มีความหมายให้เจ้าของได้ใช้ต่อไป']
    }
  }
};

let lang = initialLanguage();
let strings = copy[lang];
const detail = qs('#detail-dialog');
const quote = qs('#quote-dialog');
const select = qs('#quote-service');
const description = qs('#description');
const defaultPrompt = {en: description.placeholder, th: description.dataset.thPlaceholder};
const form = qs('#quote-form');
const result = qs('#quote-result');
let activeService;
let copyStatus = '';

// The menu links directly to each overview. Only the selected detail list needs cards.
const categories = ['shoe', 'bag', 'key'];
const guides = categories.map(category => {
  const overview = qs('#' + category + '-overview');
  const article = overview.querySelector('.service-guide');
  const list = overview.querySelector('.service-list');
  return {category, overview, article, list, grid: list.querySelector('.service-grid')};
});

// Each sheet has four columns and three rows, apart from the buckle pair.
// The bag comparison and key cutter reuse the original preview photography.
function photo(service, after = false) {
  const {sheet, tile} = service;
  if (sheet === 'remotes') {
    return '<span class="tile original remote-pair"></span>';
  }
  if (sheet === 'bag' || sheet === 'key') {
    const file = sheet === 'key' ? 'service-2' : after ? 'after' : 'before';
    return `<span class="tile original" style="background-image:url(assets/${file}.jpg)"></span>`;
  }
  const index = tile + Number(after);
  const x = sheet === 'parts' ? index * 100 : (index % 4) * 100 / 3;
  const y = Math.floor(index / 4) * 50;
  return `<span class="tile ${sheet}" style="background-image:url(assets/catalog-${sheet}.webp);background-position:${x}% ${y}%"></span>`;
}

// Two identical runs of photos make the end of the loop match the start.
function setupPhotoStrip(gallery) {
  const track = gallery.querySelector('.guide-track');
  for (const slot of track.querySelectorAll('[data-example]')) {
    const service = services.find(item => item.id === slot.dataset.example);
    slot.innerHTML = photo(service, service.category !== 'key');
  }
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  const photos = [...track.children];
  if (photos.length <= 3) return;
  track.append(...photos.map(item => item.cloneNode(true)));

  const perPhoto = 3000;
  const duration = photos.length * perPhoto;
  const start = 'translateX(calc((100% + var(--gutter)) * ' + (-photos.length / 3) + '))';
  const drift = track.animate([{transform: start}, {transform: 'translateX(0)'}], {
    duration, iterations: Infinity, easing: 'linear'
  });
  drift.pause();
  let visible = false;
  let drag = null;
  function syncMotion() {
    if (visible && !motion.matches && !document.hidden && !drag) drift.play();
    else drift.pause();
  }
  new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    syncMotion();
  }).observe(gallery);
  document.addEventListener('visibilitychange', syncMotion);
  motion.addEventListener('change', syncMotion);

  // Scrub the same animation when dragging, then continue from the release point.
  function seek(time) {
    drift.currentTime = ((time % duration) + duration) % duration;
  }
  gallery.onpointerdown = event => {
    if (!event.isPrimary || event.button !== 0) return;
    const [a, b] = photos;
    const width = b.getBoundingClientRect().left - a.getBoundingClientRect().left;
    drag = {id: event.pointerId, x: event.clientX, width, time: drift.currentTime};
    syncMotion();
    gallery.setPointerCapture(event.pointerId);
  };
  gallery.onpointermove = event => {
    if (event.pointerId !== drag?.id) return;
    seek(drag.time + (event.clientX - drag.x) / drag.width * perPhoto);
  };
  gallery.onlostpointercapture = event => {
    if (event.pointerId !== drag?.id) return;
    drag = null;
    syncMotion();
  };
  gallery.onkeydown = event => {
    if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
    event.preventDefault();
    seek(drift.currentTime + (event.key === 'ArrowRight' ? perPhoto : -perPhoto));
  };
}

// Start with the selected examples. Reuse the album URLs without coupling the
// animation to the galleries' current slides, counters or gestures.
function setupServiceReel() {
  const reel = document.createElement('div');
  reel.className = 'service-reel';
  reel.setAttribute('aria-hidden', 'true');
  qs('#services').prepend(reel);
  const columns = {
    shoe: {cover: '13.webp', ms: 1650},
    bag: {cover: '06.webp', ms: 1450},
    key: {cover: '01.webp', ms: 1850}
  };
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  const tracks = [];
  const opening = [];
  let visible = false;

  for (const {article, category} of guides) {
    const photos = [...article.querySelectorAll('.pair-frame img')];
    if (!photos.length) continue;
    const {cover, ms} = columns[category];
    const first = Math.max(0, photos.findIndex(photo => new URL(photo.src).pathname.endsWith(cover)));
    const ordered = [...photos.slice(first), ...photos.slice(0, first)];
    const strip = document.createElement('div');
    const images = ordered.map(photo => {
      const img = new Image();
      img.alt = '';
      img.loading = 'lazy';
      img.decoding = 'async';
      img.fetchPriority = 'low';
      img.src = photo.src;
      return img;
    });
    // Two repeated tiles cover the visible window when the loop wraps.
    strip.append(...images, ...images.slice(0, 2).map(img => img.cloneNode()));
    opening.push(...Array.from(strip.children).slice(-3));
    reel.append(strip);
    const offset = 100 * images.length / strip.childElementCount;
    const slide = strip.animate([
      {transform: `translateY(-${offset}%)`}, {transform: 'translateY(0)'}
    ], {duration: images.length * ms, iterations: Infinity, easing: 'linear'});
    slide.pause();
    slide.currentTime = 0;
    tracks.push(slide);
  }
  function sync() {
    const play = visible && reel.classList.contains('ready') && !motion.matches &&
      !document.hidden && !document.documentElement.dataset.sample;
    for (const slide of tracks) {
      if (play) slide.play();
      else slide.pause();
    }
  }
  // Decode the two visible rows and the incoming photos together before moving.
  const preload = new IntersectionObserver(async ([entry]) => {
    if (!entry.isIntersecting) return;
    preload.disconnect();
    await Promise.allSettled(opening.map(img => {
      img.fetchPriority = 'auto';
      img.loading = 'eager';
      return img.decode();
    }));
    reel.classList.add('ready');
    sync();
  }, {rootMargin: '400px 0px'});
  preload.observe(reel);
  new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    sync();
  }).observe(reel);
  document.addEventListener('visibilitychange', sync);
  motion.addEventListener('change', sync);
}

// Each gallery fades independently, only while its frame is visible.
function setupGallery(gallery) {
  const frame = gallery.querySelector('.pair-frame');
  const items = [...frame.querySelectorAll('img')];
  const count = gallery.querySelector('.pair-count');
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  const number = value => String(value).padStart(2, '0');
  let index = 0, timer, visible = false, drag = null, fade;

  function schedule() {
    clearTimeout(timer);
    if (visible && !document.hidden && !motion.matches && !drag) {
      timer = setTimeout(() => change(1), 3000);
    }
  }
  function change(step) {
    const next = (index + step + items.length) % items.length;
    const incoming = items[next];
    if (!incoming.naturalWidth) {
      incoming.loading = 'eager';
      schedule();
      return;
    }
    fade?.cancel();
    frame.querySelector('.previous')?.classList.remove('previous');
    items[index].className = 'previous';
    items[index].setAttribute('aria-hidden', 'true');
    incoming.className = 'current';
    incoming.removeAttribute('aria-hidden');
    if (!motion.matches) {
      fade = incoming.animate([{opacity: 0}, {opacity: 1}], {duration: 1000, easing: 'ease-in-out'});
    }
    index = next;
    count.textContent = number(index + 1) + ' / ' + number(items.length);
    schedule();
  }
  new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    if (visible) for (const item of items) item.loading = 'eager';
    schedule();
  }).observe(frame);
  document.addEventListener('visibilitychange', schedule);
  motion.addEventListener('change', schedule);
  gallery.querySelector('.pair-prev').onclick = () => change(-1);
  gallery.querySelector('.pair-next').onclick = () => change(1);
  frame.onpointerdown = event => {
    if (!event.isPrimary || event.button !== 0) return;
    drag = {id: event.pointerId, x: event.clientX};
    frame.setPointerCapture(event.pointerId);
    schedule();
  };
  frame.onpointerup = frame.onpointercancel = frame.onlostpointercapture = event => {
    if (drag?.id !== event.pointerId) return;
    const dx = event.clientX - drag.x;
    drag = null;
    if (event.type === 'pointerup' && Math.abs(dx) > 24) change(dx < 0 ? 1 : -1);
    else schedule();
  };
}

// Draw without replacement once per page. Navigation and language changes
// keep the finishes in place and the light WhatsApp button stays separate.
function assignMenuShades() {
  const shades = ['slope', 'oval', 'band', 'corner', 'soft'];
  for (const item of all('[data-workshop] .service-menu > :not([data-quote="chat"])')) {
    if (!shades.length) break;
    const index = Math.floor(Math.random() * shades.length);
    item.dataset.shade = shades.splice(index, 1)[0];
  }
}

function renderServices() {
  const detailGuide = guides.find(guide => location.hash === '#' + guide.list.id);
  const active = detailGuide || guides.find(guide => location.hash === '#' + guide.article.id);
  for (const {category, overview, article, list, grid} of guides) {
    const link = qs('.service-menu a[href="#' + article.id + '"]');
    if (active?.article === article) link.setAttribute('aria-current', 'location');
    else link.removeAttribute('aria-current');
    overview.hidden = !!detailGuide && detailGuide.list !== list;
    article.hidden = !!detailGuide;
    list.hidden = detailGuide?.list !== list;
    grid.replaceChildren();
    if (list.hidden) continue;
    for (const service of services.filter(item => item.category === category)) {
      const {name, summary} = service[lang];
      const button = document.createElement('button');
      button.type = 'button';
      button.className = 'service-card';
      button.dataset.service = service.id;
      button.setAttribute('aria-haspopup', 'dialog');
      button.innerHTML = `<span class="service-photo" aria-hidden="true">${photo(service)}</span>
        <span class="service-body"><strong class="service-name">${name}</strong>
        <span class="service-summary">${summary}</span>
        <span class="service-open">${strings.options} <span aria-hidden="true">→</span></span></span>`;
      grid.appendChild(button);
    }
  }
}

// The menu shortcut and catalogue cards open the same service and quote flow.
qs('#services').addEventListener('click', event => {
  const button = event.target.closest('button[data-service]');
  if (!button) return;
  activeService = services.find(item => item.id === button.dataset.service);
  renderDetail();
  detail.showModal();
  detail.scrollTop = 0;
});

// Anchor the current history entry to the card that opened the list, even after scrolling.
for (const {article} of guides) {
  article.querySelector('.guide-link').addEventListener('click', event => {
    if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    history.replaceState(history.state, '', '#' + article.id);
  });
}
// Reveal the destination before jumping, including when returning from a list.
window.addEventListener('hashchange', event => {
  const target = document.getElementById(location.hash.slice(1));
  const previous = new URL(event.oldURL).hash;
  const oldList = guides.find(guide => previous === '#' + guide.list.id);
  const linkedList = guides.find(guide => target === guide.list);
  renderServices();
  if (linkedList) target.querySelector('a').focus({preventScroll: true});
  if (oldList || linkedList) (target || oldList?.article)?.scrollIntoView();
});

function renderDetail() {
  const {name, summary, options, materials, timing} = activeService[lang];
  const isKey = activeService.category === 'key';
  const isCleaning = activeService.id === 'shoe-cleaning';
  const stages = isCleaning && lang === 'th' ? ['ก่อนทำความสะอาด', 'หลังทำความสะอาด'] : strings.stages;
  const images = isKey
    ? `<div class="detail-image single">${photo(activeService)}</div>`
    : stages.map((stage, i) =>
      `<div class="detail-image">${photo(activeService, i === 1)}<span>${stage}</span></div>`
    ).join('');
  qs('#detail-content').innerHTML = `
    <figure class="detail-examples">
      ${images}
      <figcaption>${isKey ? strings.keyExample : isCleaning ? strings.cleaningExample : strings.example}</figcaption>
    </figure>
    <h2 id="service-title">${name}</h2><p>${summary}</p>
    <h3>${isKey ? strings.check : isCleaning ? strings.cleaning : strings.repair}</h3>
    <ul class="dialog-list">${options.map(option => '<li>' + option + '</li>').join('')}</ul>
    <dl class="service-facts">
      <dt>${isKey ? strings.parts : strings.materials}</dt><dd>${materials}</dd>
      <dt>${strings.timing}</dt><dd>${timing}</dd>
    </dl>`;
}

function renderEnquiry() {
  const selected = select.value;
  select.replaceChildren(new Option(strings.choose, ''));
  for (const category of categories) {
    const group = document.createElement('optgroup');
    group.label = strings.groups[category];
    for (const service of services) {
      if (service.category === category) group.appendChild(new Option(service[lang].name, service.id));
    }
    select.appendChild(group);
  }
  select.appendChild(new Option(strings.other, 'other'));
  select.value = selected;
  updatePrompt();
  if (!result.hidden) renderDraft();
  qs('#copy-status').textContent = strings[copyStatus] || '';
}

function updatePrompt() {
  description.placeholder = select.value === 'shoe-cleaning' ? strings.cleaningPrompt : defaultPrompt[lang];
}
select.addEventListener('change', updatePrompt);

function openQuote(service = '', mode = 'quote') {
  for (const heading of all('[data-enquiry]')) heading.hidden = heading.dataset.enquiry !== mode;
  result.hidden = true;
  form.hidden = false;
  select.value = service;
  updatePrompt();
  description.value = '';
  copyStatus = '';
  qs('#copy-status').textContent = '';
  quote.showModal();
  quote.scrollTop = 0;
}

all('[data-quote]').forEach(button => button.onclick = () => {
  openQuote('', button.dataset.quote || 'quote');
});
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
  qs('#draft').value = strings.draft(select.selectedOptions[0].text, description.value.trim());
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

const announcementToggle = qs('.announcement-toggle');
const kicker = qs('.kicker');
function showAnnouncementControl() {
  const stopped = kicker.classList.contains('is-paused');
  announcementToggle.setAttribute('aria-label', strings.announcementPlayback[Number(stopped)]);
}
announcementToggle.onclick = () => {
  kicker.classList.toggle('is-paused');
  showAnnouncementControl();
};
announcementToggle.hidden = false;
// Keep the scrolling speed steady when the language, font or message changes.
new ResizeObserver(([entry]) => {
  kicker.style.setProperty('--scroll-time', entry.contentRect.width / 36 + 's');
}).observe(announcements);

const heroPhotos = all('.hero-photo');
// Keep the outgoing zoom running until the photo is fully transparent.
for (const photo of heroPhotos) {
  photo.addEventListener('transitionend', () => photo.classList.remove('fading'));
}
let slide = 0;
let paused = !!document.documentElement.dataset.sample || matchMedia('(prefers-reduced-motion: reduce)').matches;
let timer;
function setSlide(index) {
  if (index !== slide) heroPhotos[slide].classList.add('fading');
  slide = index;
  heroPhotos.forEach((photo, i) => photo.classList.toggle('active', i === slide));
  all('[data-slide]').forEach((button, i) => {
    button.classList.toggle('active', i === slide);
    button.setAttribute('aria-pressed', i === slide);
  });
  qs('#slide-caption').textContent = strings.slides[slide];
}
function start() {
  clearInterval(timer);
  if (!paused) timer = setInterval(() => setSlide((slide + 1) % strings.slides.length), 6000);
}
function showPlayback() {
  qs('.hero-images').classList.toggle('is-paused', paused);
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

const eraTabs = [...all('[data-era]')];
const eraPanel = qs('#timeline-content');
const eraToggle = qs('.timeline-toggle');
const eraMotion = matchMedia('(prefers-reduced-motion: reduce)');
let era = '1983', eraTimer, eraVisible = false, eraPaused = eraMotion.matches;

function scheduleEra() {
  clearTimeout(eraTimer);
  if (!eraVisible || document.hidden || eraPaused) return;
  eraTimer = setTimeout(() => {
    const index = eraTabs.findIndex(tab => tab.dataset.era === era);
    showEra(eraTabs[(index + 1) % eraTabs.length].dataset.era);
  }, 2000);
}
function showEraPlayback() {
  eraToggle.classList.toggle('is-paused', eraPaused);
  eraToggle.setAttribute('aria-label', strings.timelinePlayback[Number(eraPaused)]);
}
function setEraPaused(value) {
  eraPaused = value;
  showEraPlayback();
  scheduleEra();
}
function showEra(key) {
  const changed = key !== era;
  era = key;
  eraTabs.forEach(button => {
    const selected = button.dataset.era === era;
    button.classList.toggle('active', selected);
    button.setAttribute('aria-selected', selected);
  });
  const [heading, paragraph] = strings.eras[era];
  eraPanel.querySelector('strong').textContent = heading;
  eraPanel.querySelector('p').textContent = paragraph;
  if (changed && !eraMotion.matches) eraPanel.animate({opacity: [.6, 1]}, 180);
  scheduleEra();
}
eraTabs.forEach(tab => tab.onclick = () => showEra(tab.dataset.era));
eraToggle.onclick = () => setEraPaused(!eraPaused);
eraMotion.addEventListener('change', () => setEraPaused(eraMotion.matches));
document.addEventListener('visibilitychange', scheduleEra);
new IntersectionObserver(([entry]) => {
  eraVisible = entry.intersectionRatio >= .5;
  scheduleEra();
}, {threshold: .5}).observe(eraPanel);

const mobile = qs('#mobile'), desktop = qs('#desktop'), shell = qs('#shell');
const stage = qs('.stage'), previewBar = qs('.previewbar');
const root = document.documentElement;
const previewMode = params.get('view');
let preferredView = ['mobile','desktop'].includes(previewMode) ? previewMode : null;
let framed = false, phoneScale = 1;

function fitPhone() {
  if (!framed) return;
  const rect = stage.getBoundingClientRect();
  // Fit the entire screen below the controls without changing its CSS viewport.
  phoneScale = Math.max(.1, Math.min(1, (rect.width - 24) / shell.offsetWidth,
    (rect.height - 28) / shell.offsetHeight));
  root.style.setProperty('--phone-scale', phoneScale);
  root.style.setProperty('--phone-center-y', (rect.top + rect.height / 2) + 'px');
}

function visibleSection() {
  const frame = framed ? shell.getBoundingClientRect() : null;
  const top = frame ? frame.top : previewBar.offsetHeight;
  const bottom = frame ? frame.bottom : window.innerHeight;
  // A linked section may start lower down when the browser reaches the end of the page.
  const target = document.getElementById(location.hash.slice(1));
  if (target?.matches('main > section, .service-guide, .service-list, #results')) {
    const rect = target.getBoundingClientRect();
    if (rect.top < bottom - 60 && rect.bottom > top) return target;
  }
  const y = top + 8;
  return [...qs('.site').children].find(el => {
    const rect = el.getBoundingClientRect();
    return rect.top <= y && rect.bottom > y;
  });
}

function fitPreview() {
  const isMobile = preferredView ? preferredView === 'mobile' : window.innerWidth <= 720;
  // Real phones and the embedded design comparison already have their own viewport.
  const handset = window.innerWidth <= 520 && matchMedia('(pointer: coarse)').matches;
  const useFrame = isMobile && !handset && !root.hasAttribute('data-sample');
  const changingView = shell.classList.contains('mobile') !== isMobile || useFrame !== framed;
  const section = changingView && (framed ? shell.scrollTop : window.scrollY) > 0
    ? visibleSection() : null;
  if (framed && !useFrame) shell.scrollTo({top: 0, behavior: 'instant'});
  framed = useFrame;
  root.classList.toggle('phone-preview', framed);
  shell.classList.toggle('mobile', isMobile);
  if (framed) shell.tabIndex = 0;
  else shell.removeAttribute('tabindex');
  const w = root.clientWidth;
  const scaleDesktop = !isMobile && w < 1040;
  shell.style.width = scaleDesktop ? '1280px' : '';
  shell.style.zoom = scaleDesktop ? String(w / 1280) : '';
  fitPhone();
  if (section) section.scrollIntoView({block: 'start', behavior: 'instant'});
  for (const button of [mobile, desktop]) {
    const pressed = button === (isMobile ? mobile : desktop);
    button.classList.toggle('chosen', pressed);
    button.setAttribute('aria-pressed', String(pressed));
  }
}
function view(mode) {
  preferredView = mode;
  const url = new URL(location.href);
  url.searchParams.set('view', mode);
  history.replaceState(null, '', url);
  fitPreview();
}
mobile.onclick=()=>view('mobile');
desktop.onclick=()=>view('desktop');
window.addEventListener('resize',fitPreview);
new ResizeObserver(fitPhone).observe(stage);
const menu = qs('.menu');
const nav = qs('#nav');
function setMenu(open) {
  nav.classList.toggle('open', open);
  menu.setAttribute('aria-expanded', open);
  menu.setAttribute('aria-label', strings.menu[Number(open)]);
}
menu.onclick = () => setMenu(!nav.classList.contains('open'));
qs('.header .brand').addEventListener('click', () => setMenu(false));
qs('.header').addEventListener('keydown', event => {
  if (event.key === 'Escape' && nav.classList.contains('open')) {
    setMenu(false);
    menu.focus();
  }
});
nav.querySelectorAll('a').forEach(link => link.onclick = () => setMenu(false));

// Grain is a percentage of a texture tile, independent of the photo or viewport.
const grain = qs('#grain');
if (document.documentElement.dataset.grain) {
  grain.value = document.documentElement.dataset.grain;
  qs('.grain-tools').hidden = false;
  grain.addEventListener('input', () => {
    document.documentElement.dataset.grain = grain.value;
    markFinish();
  });
  grain.addEventListener('change', () => {
    const url = new URL(location.href);
    url.searchParams.set('grain', grain.value);
    history.replaceState(history.state, '', url);
  });
}

// Finish choices stay local to this preview link.
function markFinish() {
  const finish = document.documentElement.dataset.finish;
  if (!finish) return;
  if (document.documentElement.dataset.grain) {
    document.documentElement.style.setProperty('--grain-scale', String(grain.valueAsNumber / 100));
    qs('#grain-size').value = grain.value + '%';
    grain.setAttribute('aria-valuetext', grain.value + '%');
    qs('#compare-grain').href = 'backgrounds.html?lang=' + lang + '&grain=' + grain.value;
    return;
  }
  all('[data-choice]').forEach(button => {
    button.setAttribute('aria-pressed', button.dataset.choice === finish);
  });
  const comparison = new URLSearchParams({lang,finish,mood:document.documentElement.dataset.mood});
  qs('#compare-finishes').href = 'backgrounds.html?' + comparison;
}
all('[data-choice]').forEach(button => button.onclick = () => {
  const url = new URL(location.href);
  url.searchParams.set('finish', button.dataset.choice);
  history.replaceState(history.state, '', url);
  document.documentElement.dataset.finish = button.dataset.choice;
  markFinish();
});

function renderLanguage() {
  strings = copy[lang];
  document.documentElement.lang = lang;
  markFinish();
  document.title = strings.title;
  qs('meta[name="description"]').content = strings.description;
  for (const item of translations) {
    if (item.target) item.el.setAttribute(item.target, item[lang]);
    else item.el.textContent = item[lang];
  }
  all('[data-lang]').forEach(button => {
    button.setAttribute('aria-pressed', button.dataset.lang === lang);
  });
  renderServices();
  if (activeService) renderDetail();
  renderEnquiry();
  setSlide(slide);
  showPlayback();
  showAnnouncementControl();
  showEra(era);
  showEraPlayback();
  setMenu(nav.classList.contains('open'));
}

function changeLanguage(next) {
  const url = new URL(location.href);
  url.searchParams.set('lang', next);
  history.replaceState(history.state, '', url);
  try { localStorage.setItem(languageKey, next); } catch { /* URL fallback */ }
  if (next === lang) return;

  // Keep the current section in place when the new copy changes page height.
  const current = visibleSection();
  const oldTop = current?.getBoundingClientRect().top;
  lang = next;
  renderLanguage();
  if (current) {
    const shift = current.getBoundingClientRect().top - oldTop;
    if (framed) shell.scrollBy({top: shift / phoneScale, behavior: 'instant'});
    else window.scrollBy({top: shift, behavior: 'instant'});
  }
}

all('[data-lang]').forEach(button => button.onclick = () => changeLanguage(button.dataset.lang));
fitPreview();
assignMenuShades();
all('.guide-photos').forEach(setupPhotoStrip);
all('.repair-pairs').forEach(setupGallery);
if (params.get('reel') === '1') setupServiceReel();
renderLanguage();
start();
