// This preview shares the comparison page's palette, card template and copy action.
(() => {
  const root = document.getElementById('custom-colour');
  if (!root) return;
  const storageKey = 'keyshoe.shoeButton.colour';
  const initial = colours[1][1];
  const find = selector => root.querySelector(selector);
  root.innerHTML = `
    <div class="kc-editor">
      <div class="kc-header">
        <h2>เลือกสีปุ่มเอง</h2>
        <button type="button" class="kc-drop" hidden>
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M14 6l3-3a3 3 0 0 1 4 4l-3 3m-7-5 8 8M13 7 4 16l-1 5 5-1 9-9"/></svg>
          ดูดสี
        </button>
        <button type="button" class="kc-reset" title="กลับไปใช้สี Mist Blue">
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 4v6h6M3 10a9 9 0 1 1 2 8"/></svg>
          คืนค่า
        </button>
      </div>
      <div class="kc-mini"></div>
      <div class="kc-picker">
        <div class="kc-plane" tabindex="0" role="slider" aria-label="ความสดและความสว่างของสี" aria-describedby="kc-keys" aria-valuemin="0" aria-valuemax="100"><i></i></div>
        <div class="kc-hue" tabindex="0" role="slider" aria-label="เฉดสี" aria-orientation="vertical" aria-valuemin="0" aria-valuemax="360"><i></i></div>
      </div>
      <span id="kc-keys" class="kc-sr">ใช้ลูกศรซ้ายขวาปรับความสด ขึ้นลงปรับความสว่าง กด Shift ค้างไว้เพื่อปรับทีละ 10</span>
      <div class="kc-fields">
        <label>HEX<input class="kc-hex" maxlength="7" spellcheck="false" autocomplete="off" aria-label="รหัสสี HEX"></label>
        ${['R', 'G', 'B'].map((channel, i) => `<label>${channel}<input class="kc-channel" type="number" inputmode="numeric" min="0" max="255" step="1" aria-label="${['แดง', 'เขียว', 'น้ำเงิน'][i]} 0 ถึง 255"></label>`).join('')}
      </div>
      <div class="kc-palette" role="group" aria-label="เริ่มจากสีตัวอย่าง">
        <span>สีตัวอย่าง</span>
        ${colours.map(([name, hex]) => `<button type="button" aria-label="${name}" title="${name}  ${hex}" style="--chip:${hex}" data-value="${hex}"></button>`).join('')}
      </div>
      <button type="button" class="kc-copy">
        <svg viewBox="0 0 24 24" aria-hidden="true"><rect x="8" y="8" width="13" height="13" rx="2"/><path d="M5 16a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2"/></svg>
        คัดลอกรหัสสี <strong></strong>
      </button>
      <p class="kc-note" role="status"></p>
      <button type="button" class="kc-toggle" aria-expanded="false" aria-controls="kc-preview">ดูตัวอย่างทั้งการ์ด</button>
    </div>
    <div id="kc-preview"></div>`;

  const card = document.querySelector('template').content.querySelector('.service-guide').cloneNode(true);
  find('#kc-preview').append(card);
  find('.kc-mini').append(card.querySelector('.guide-link').cloneNode(true));

  const plane = find('.kc-plane');
  const hue = find('.kc-hue');
  const field = find('.kc-hex');
  const channels = [...root.querySelectorAll('.kc-channel')];
  const chips = [...root.querySelectorAll('.kc-palette button')];
  const note = find('.kc-note');
  const copyButton = find('.kc-copy');
  const slides = [plane, hue];
  const clamp = (v, max = 1) => Math.min(max, Math.max(0, v));
  let h = 0, s = 0, v = 0, current, notifyTimer;

  function save() {
    try { localStorage.setItem(storageKey, current); } catch { /* Private browsing. */ }
  }

  function fromRgb(rgb) {
    const [r, g, b] = rgb.map(n => n / 255);
    v = Math.max(r, g, b);
    const delta = v - Math.min(r, g, b);
    // Keep the last hue when entering a grey, so it can be saturated again.
    if (delta) {
      const sector = v === r ? (g - b) / delta : v === g ? 2 + (b - r) / delta : 4 + (r - g) / delta;
      h = (sector * 60 + 360) % 360;
    }
    s = v ? delta / v : 0;
  }

  function toRgb() {
    const channel = offset => {
      const k = (offset + h / 60) % 6;
      return Math.round(255 * v * (1 - s * clamp(Math.min(k, 4 - k))));
    };
    return [channel(5), channel(3), channel(1)];
  }

  function foreground(rgb) {
    const [r, g, b] = rgb.map(n => n / 255).map(c => c <= .04045 ? c / 12.92 : ((c + .055) / 1.055) ** 2.4);
    const luminance = .2126 * r + .7152 * g + .0722 * b;
    // Preserve Keyshoe's navy text where readable. Use black for intermediate tones.
    if (1.05 / (luminance + .05) >= 4.5) return '#FFFFFF';
    const navyLuminance = .017171; // #0C253B, rounded up for a conservative threshold.
    return (luminance + .05) / (navyLuminance + .05) >= 4.5 ? '#0C253B' : '#000000';
  }

  function message(text = '') {
    clearTimeout(notifyTimer);
    note.textContent = text || 'สีที่ลองจะเปลี่ยนเฉพาะในหน้านี้';
    if (text) notifyTimer = setTimeout(() => message(), 2600);
  }

  function draw(editing) {
    const rgb = toRgb();
    current = '#' + rgb.map(n => n.toString(16).padStart(2, '0')).join('').toUpperCase();
    root.style.setProperty('--bg', current);
    root.style.setProperty('--fg', foreground(rgb));
    plane.style.backgroundColor = 'hsl(' + h + ' 100% 50%)';
    plane.firstElementChild.style.left = s * 100 + '%';
    plane.firstElementChild.style.top = (1 - v) * 100 + '%';
    hue.firstElementChild.style.top = (1 - h / 360) * 100 + '%';
    hue.setAttribute('aria-valuenow', Math.round(h));
    plane.setAttribute('aria-valuenow', Math.round(s * 100));
    plane.setAttribute('aria-valuetext', `ความสด ${Math.round(s * 100)}% ความสว่าง ${Math.round(v * 100)}%`);
    if (field !== editing) field.value = current;
    channels.forEach((input, i) => { if (input !== editing) input.value = rgb[i]; });
    chips.forEach(chip => chip.setAttribute('aria-pressed', chip.dataset.value === current));
    copyButton.querySelector('strong').textContent = current;
    for (const btn of root.querySelectorAll('.guide-link')) {
      btn.title = 'คัดลอก ' + current;
      btn.setAttribute('aria-label', 'View all shoe services · ' + btn.title);
    }
  }

  function choose(code, editing) {
    let hex = code.trim().replace(/^#/, '');
    if (/^[0-9a-f]{3}$/i.test(hex)) hex = hex.replace(/./g, '$&$&');
    if (!/^[0-9a-f]{6}$/i.test(hex)) return false;
    fromRgb(hex.match(/../g).map(part => parseInt(part, 16)));
    draw(editing);
    return true;
  }

  function setColour(code) {
    choose(code);
    save();
    message();
  }

  for (const slider of slides) {
    function drag(event) {
      const bounds = slider.getBoundingClientRect();
      const y = 1 - clamp((event.clientY - bounds.top) / bounds.height);
      if (slider === hue) h = 360 * y;
      else {
        s = clamp((event.clientX - bounds.left) / bounds.width);
        v = y;
      }
      draw();
    }
    slider.onpointerdown = event => {
      if (!event.isPrimary || event.button !== 0) return;
      slider.focus({preventScroll: true});
      slider.setPointerCapture(event.pointerId);
      drag(event);
    };
    slider.onpointermove = event => {
      if (slider.hasPointerCapture(event.pointerId)) drag(event);
    };
    slider.onlostpointercapture = save;
    slider.onkeydown = event => {
      const {key} = event;
      if (!['ArrowDown','ArrowUp','ArrowLeft','ArrowRight','Home','End'].includes(key)) return;
      event.preventDefault();
      const step = (key === 'ArrowDown' || key === 'ArrowLeft' ? -1 : 1) * (event.shiftKey ? 10 : 1);
      const next = (n, max) => key === 'Home' ? 0 : key === 'End' ? max : clamp(n + (max === 360 ? step : step / 100), max);
      if (slider === hue) h = next(h, 360);
      else if (key === 'ArrowUp' || key === 'ArrowDown') v = next(v, 1);
      else s = next(s, 1);
      draw();
      save();
    };
  }

  field.oninput = () => {
    if (field.value.replace(/^#/, '').length === 6 && choose(field.value, field)) save();
  };
  field.onchange = () => {
    if (!choose(field.value)) {
      message('รหัส HEX ต้องมี 3 หรือ 6 หลัก เช่น #C8E4F1');
      draw();
    }
    save();
  };
  for (const input of channels) {
    input.oninput = () => {
      if (!input.value || !input.validity.valid) return;
      fromRgb(channels.map(el => el.valueAsNumber));
      draw(input);
      save();
    };
    input.onchange = () => {
      if (input.value) {
        input.value = clamp(Math.round(input.valueAsNumber), 255);
        fromRgb(channels.map(el => el.valueAsNumber));
      }
      draw();
      save();
    };
  }
  for (const input of [field, ...channels]) {
    input.onfocus = () => input.select();
    input.onkeydown = event => { if (event.key === 'Enter') input.blur(); };
  }
  chips.forEach(chip => chip.onclick = () => setColour(chip.dataset.value));
  find('.kc-reset').onclick = () => setColour(initial);

  for (const button of [copyButton, ...root.querySelectorAll('.guide-link')]) {
    button.onclick = async () => {
      const text = current;
      if (await copyHex(text)) message('คัดลอก ' + text + ' แล้ว');
      else {
        field.focus();
        field.select();
        message('เลือกรหัสให้แล้ว กดคัดลอกได้เลย');
      }
    };
  }
  if (window.EyeDropper && window.isSecureContext) {
    const dropper = find('.kc-drop');
    dropper.hidden = false;
    dropper.onclick = async () => {
      try {
        const {sRGBHex} = await new EyeDropper().open();
        setColour(sRGBHex);
      } catch (error) {
        if (error.name !== 'AbortError') message('ใช้หลอดดูดสีไม่ได้ ลองเลือกจากกรอบสี');
      }
    };
  }
  const toggle = find('.kc-toggle');
  toggle.onclick = () => {
    const open = root.classList.toggle('kc-open');
    toggle.setAttribute('aria-expanded', open);
    toggle.textContent = open ? 'ซ่อนตัวอย่างทั้งการ์ด' : 'ดูตัวอย่างทั้งการ์ด';
    if (open) toggle.scrollIntoView({block:'start'});
  };
  let stored;
  try { stored = localStorage.getItem(storageKey); } catch { /* Use default. */ }
  if (!choose(stored || '')) choose(initial);
  message();
})();
