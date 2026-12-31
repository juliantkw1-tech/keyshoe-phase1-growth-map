(() => {
  'use strict'
  const $ = id => document.getElementById(id)
  const api = globalThis.KeyshoeSources
  const sources = new Map()
  const sort = new Intl.Collator(undefined, {numeric:true, sensitivity:'base'})
  const text = (en, th) => thai ? th : en
  const countLabel = n => text(n + (n === 1 ? ' photo' : ' photos'), n + ' รูป')
  const filename = path => path.split('/').at(-1)
  let thai = (new URLSearchParams(location.search).get('lang') || navigator.language).startsWith('th')
  let all = [], shown = [], loaded = 0, busy = false
  const make = (tag, label, css) => {
    const el = document.createElement(tag)
    if (label) el.textContent = label
    if (css) el.className = css
    return el
  }
  const labels = [...document.querySelectorAll('[data-th]')].map(el => [el, el.textContent])
  function language(isThai) {
    thai = isThai
    document.documentElement.lang = thai ? 'th' : 'en'
    for (const [el, en] of labels) el.textContent = text(en,el.dataset.th)
    for (const id of ['th','en']) $(id).setAttribute('aria-pressed',String(document.documentElement.lang === id))
    $('search').placeholder = text('Search filenames or folders','ค้นหาชื่อไฟล์หรือโฟลเดอร์')
    $('prev').ariaLabel = text('Previous photo','รูปก่อนหน้า')
    $('next').ariaLabel = text('Next photo','รูปถัดไป')
    $('close').ariaLabel = text('Close','ปิด')
    if (!window.showOpenFilePicker) $('hint').textContent = text(
      'Select files each time in this browser. Use desktop Chrome or Edge to remember shortcuts.',
      'เบราว์เซอร์นี้ต้องเลือกไฟล์ใหม่ทุกครั้ง ใช้ Chrome หรือ Edge บนคอมเพื่อจำทางลัด')
    render()
  }
  $('en').onclick = () => language(false)
  $('th').onclick = () => language(true)
  function status(message) {
    $('status').textContent = message
    $('status').hidden = !message
  }
  function working(value) {
    busy = value
    $('once').disabled = busy
    for (const el of document.querySelectorAll('.actions button,#sources button')) el.disabled = busy
    status(value ? text('Reading photos on this computer…','กำลังอ่านรูปในเครื่อง…') : '')
  }
  // Compare bytes only when file sizes match. Never change the underlying files.
  async function fingerprint(item) {
    if (!item.hash) {
      const bytes = await (await item.read()).arrayBuffer()
      const digest = await crypto.subtle.digest('SHA-256', bytes)
      item.hash = Array.from(new Uint8Array(digest)).join('.')
    }
    return item.hash
  }
  async function indexPhotos() {
    const entries = Array.from(sources.values()).flatMap(s => s.entries)
    const sizes = new Map()
    for (const item of entries) sizes.set(item.size, (sizes.get(item.size) || 0) + 1)
    for (const item of entries) {
      if (sizes.get(item.size) > 1 && !item.hash) {
        try {
          await fingerprint(item)
        } catch { /* Keep the tile so a read failure can be retried. */ }
      }
    }
    all = entries.sort((a,b) => sort.compare(a.path,b.path))
  }
  async function scan(items) {
    for (const source of items) {
      const row = {source,entries:[],skipped:0,error:''}
      try {
        const {entries, skipped} = await api.scan(source)
        row.entries = entries.map(item => ({...item,source}))
        row.skipped = skipped
      } catch (e) {
        row.error = e.name === 'NotAllowedError' ? 'permission' :
          e.name === 'NotFoundError' ? 'moved' : 'unreadable'
      }
      sources.set(source.id,row)
    }
    await indexPhotos()
    $('search').value = ''
    $('filter').value = ''
  }
  async function run(action) {
    if (busy) return
    working(true)
    let error = ''
    try { await action() }
    catch (e) {
      if (e.name !== 'AbortError') error = text('Could not open that selection. Choose the ZIP or photo files again.','เปิดรายการนี้ไม่ได้ ลองเลือกไฟล์ ZIP หรือรูปภาพอีกครั้ง')
    } finally {
      working(false)
      status(error)
      render()
    }
  }
  function pick(kind) {
    const fallback = $(kind==='folder' ? 'directory' : 'files')
    if (!(kind==='folder' ? window.showDirectoryPicker : window.showOpenFilePicker)) return fallback.click()
    run(async () => {
      let picked
      try { picked = await api.pick(kind) }
      catch (e) {
        if (['NotSupportedError','SecurityError','TypeError'].includes(e.name)) return fallback.click()
        throw e
      }
      await scan(picked)
    })
  }
  $('choose').onclick = () => pick('files')
  $('chooseDir').onclick = () => pick('folder')
  $('once').hidden = !window.showOpenFilePicker
  $('once').onclick = () => $('files').click()
  $('chooseDir').hidden = !window.showDirectoryPicker && !('webkitdirectory' in $('directory'))
  for (const id of ['files','directory']) $(id).onchange = event => {
    const files = Array.from(event.target.files)
    event.target.value = ''
    if (!files.length) return
    const name = files[0].webkitRelativePath?.split('/')[0] ||
      (files.length === 1 ? files[0].name : files[0].name + ' +' + (files.length - 1))
    run(() => scan([{id:crypto.randomUUID(),name,kind:'selection',files}]))
  }
  function sourceLabel(row) {
    if (row.error === 'permission') return text('Reopen to allow read access.','กดเปิดอีกครั้งเพื่ออนุญาตให้อ่านไฟล์')
    if (row.error === 'moved') return text('File moved or renamed. Choose it again.','ไฟล์ถูกย้ายหรือเปลี่ยนชื่อ กรุณาเลือกไฟล์อีกครั้ง')
    if (row.error) return text('Cannot read this file. For a protected ZIP, extract it on your PC and open the folder.','อ่านไฟล์ไม่ได้ ถ้า ZIP มีรหัสผ่าน ให้แตกไฟล์ในคอมแล้วเลือกโฟลเดอร์')
    const summary = [row.entries.length ? countLabel(row.entries.length) : text('No supported photos found','ไม่พบรูปที่รองรับ')]
    if (row.skipped) summary.push(text('Skipped items','ข้ามบางรายการ'))
    if (!row.source.remembered) summary.push(text('This tab only','เฉพาะแท็บนี้'))
    return summary.join(' · ')
  }
  function render() {
    const previous = $('filter').value
    $('filter').replaceChildren(new Option(text('All sources','ทุกชุด'), ''))
    $('sources').replaceChildren()
    for (const row of sources.values()) {
      const source = row.source
      const li = make('li', '', 'source'), title = make('div','','filename')
      title.append(make('b',source.name),make('small',sourceLabel(row)))
      const remove = make('button',source.remembered ? text('Remove shortcut','เอาทางลัดออก') : text('Close','ปิดชุดนี้'),'remove')
      remove.title = text('Keep the original files on disk','ไฟล์ต้นฉบับยังอยู่ในเครื่อง')
      remove.onclick = () => run(async () => {
        await api.forget(source)
        sources.delete(source.id)
        await indexPhotos()
      })
      li.append(title)
      if (source.handle) {
        const open = make('button',row.error ? text('Reopen','เปิดอีกครั้ง') : text('Refresh','อ่านใหม่'),row.error ? 'allow' : '')
        open.onclick = () => run(async () => {
          await api.allow(source)
          await scan([source])
        })
        li.append(open)
      }
      li.append(remove)
      $('sources').append(li)
      if (row.entries.length) $('filter').add(new Option(source.name,source.id))
    }
    if (sources.has(previous) && sources.get(previous).entries.length) $('filter').value = previous
    $('filter').parentElement.hidden = $('filter').options.length <= 2
    $('gallery').hidden = !all.length
    if (busy) working(true)
    filter()
  }

  // Decode only nearby tiles, in small batches. Release each blob URL off screen.
  const pending = new Set(), records = new WeakMap()
  let decoding = 0
  function release(tile) {
    const item = records.get(tile)
    if (!item) return
    item.ticket++
    pending.delete(tile)
    if (item.url) URL.revokeObjectURL(item.url)
    item.url = ''
    tile.replaceChildren()
  }
  async function preview(tile) {
    const state = records.get(tile), ticket = ++state.ticket
    try {
      const blob = await state.item.read()
      if (state.ticket !== ticket) return
      const image = new Image()
      image.alt = ''
      image.src = state.url = URL.createObjectURL(blob)
      await image.decode()
      if (ticket === state.ticket) tile.replaceChildren(image)
    } catch {
      if (ticket === state.ticket) tile.textContent = text('Preview unavailable','แสดงตัวอย่างไม่ได้')
    }
  }
  function pump() {
    while (decoding < 3 && pending.size) {
      const tile = pending.values().next().value
      pending.delete(tile)
      decoding++
      preview(tile).finally(() => { decoding--; pump() })
    }
  }
  const observer = new IntersectionObserver(changes => {
    for (const {target,isIntersecting} of changes) {
      if (!isIntersecting || !target.isConnected) release(target)
      else pending.add(target)
    }
    pump()
  },{rootMargin:'270px'})
  function more() {
    const end = Math.min(loaded+48,shown.length)
    for (let i=loaded;i<end;i++) {
      const item = shown[i], button = make('button','','tile'), thumb = make('span','','thumb')
      button.type = 'button'
      button.setAttribute('aria-haspopup','dialog')
      button.title = item.path
      button.append(thumb,make('b',filename(item.path)))
      const parent = item.path.includes('/') ? item.path.slice(0,item.path.lastIndexOf('/')) : item.source.name
      if (parent !== item.path) button.append(make('small',parent))
      button.onclick = () => show(i)
      $('grid').append(button)
      records.set(thumb,{item,ticket:0})
      observer.observe(thumb)
    }
    loaded = end
    $('more').hidden = end >= shown.length
  }
  function filter() {
    const sourceId = $('filter').value
    const word = $('search').value.trim().toLowerCase()
    const seen = new Set()
    let hidden = 0
    shown = all.filter(item => {
      if (sourceId && item.source.id !== sourceId) return false
      if (word && !(item.path + ' ' + item.source.name).toLowerCase().includes(word)) return false
      if (item.hash && seen.has(item.hash)) {hidden++;return false}
      if (item.hash) seen.add(item.hash)
      return true
    })
    $('count').textContent = countLabel(shown.length)
    $('duplicates').textContent = hidden ? text('Exact duplicates hidden · '+hidden+' · Originals unchanged','ซ่อนรูปซ้ำ '+hidden+' รูป · ไฟล์ต้นฉบับยังอยู่ครบ') : ''
    observer.disconnect()
    $('grid').querySelectorAll('.thumb').forEach(release)
    $('grid').replaceChildren()
    loaded = 0
    more()
  }
  $('search').oninput = filter
  $('filter').onchange = filter
  $('more').onclick = more

  const viewer = $('viewer')
  let active = 0, current = '', generation = 0, touch = null
  function clearImage() {
    generation++
    if (current) URL.revokeObjectURL(current)
    current = ''
    $('full').hidden = $('save').hidden = true
    $('full').removeAttribute('src')
    $('save').removeAttribute('href')
  }
  async function show(index) {
    if (!shown.length) return
    active = (index + shown.length) % shown.length
    clearImage()
    const request = generation, item = shown[active]
    $('position').textContent = (active+1) + ' / ' + shown.length
    $('caption').textContent = item.path
    $('dimensions').textContent = ''
    $('notice').textContent = text('Opening…','กำลังเปิด…')
    $('prev').hidden = $('next').hidden = shown.length < 2
    if (!viewer.open) viewer.showModal()
    try {
      const blob = await item.read()
      if (generation !== request) return
      const url = current = URL.createObjectURL(blob)
      const img = $('full')
      $('save').href = url
      $('save').download = filename(item.path)
      $('save').hidden = false
      img.src = url
      img.alt = filename(item.path)
      await img.decode()
      if (generation !== request) return
      $('notice').textContent = ''
      img.hidden = false
      $('dimensions').textContent = img.naturalWidth + ' × ' + img.naturalHeight + ' px'
    } catch {
      if (generation === request) $('notice').textContent = current
        ? text('This browser cannot preview the image. Save a copy to open it on your computer.','เบราว์เซอร์นี้แสดงภาพไม่ได้ กดบันทึกสำเนาเพื่อเปิดในคอม')
        : text('Cannot read this image. Check the original file and reopen it.','อ่านรูปไม่ได้ โปรดตรวจไฟล์ต้นฉบับแล้วเปิดอีกครั้ง')
    }
  }
  $('next').onclick = () => show(active+1)
  $('prev').onclick = () => show(active-1)
  $('close').onclick = () => viewer.close()
  viewer.onclose = clearImage
  viewer.onkeydown = e => {
    if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
      e.preventDefault()
      show(active + (e.key === 'ArrowRight' ? 1 : -1))
    }
  }
  $('stage').ontouchstart = e => {touch = e.touches.length === 1 ? e.touches[0] : null}
  $('stage').ontouchend = e => {
    if (!touch) return
    const dx = e.changedTouches[0].clientX - touch.clientX, dy = e.changedTouches[0].clientY - touch.clientY
    touch = null
    if (Math.abs(dx) > 48 && Math.abs(dx) > Math.abs(dy)*1.5 && (window.visualViewport?.scale || 1) <= 1.01)
      show(active + (dx < 0 ? 1 : -1))
  }
  language(thai)
  run(async () => scan(await api.restore()))
})()
