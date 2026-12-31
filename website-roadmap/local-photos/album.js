(() => {
  'use strict'
  const $ = id => document.getElementById(id)
  const api = globalThis.KeyshoeSources
  const sources = new Map()
  const canExtract = !!(window.showDirectoryPicker && globalThis.KeyshoeExtract && window.top === window.self)
  let draft = null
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
    if (!canExtract) $('lead').textContent = text(
      'To extract a ZIP, open this page in Chrome or Edge on your PC. You can also right-click the ZIP in Windows, select Extract All, then open the extracted folder here.',
      'หากต้องการแตก ZIP ให้เปิดหน้านี้ใน Chrome หรือ Edge บนคอม หรือคลิกขวาที่ ZIP ใน Windows เลือก Extract All แล้วกดเลือกโฟลเดอร์ที่แตกแล้ว')
    describePlan()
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
    for (const id of ['once','choose','extract','cancelImport']) $(id).disabled = busy
    for (const el of document.querySelectorAll('.actions button,#sources button')) el.disabled = busy
    $('importZip').disabled = busy || !!draft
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
    $('group').value = ''
  }
  async function run(action) {
    if (busy) return
    working(true)
    let error = ''
    try { const msg = await action(); if (typeof msg === 'string') error = msg }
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
  // A ZIP import needs two user gestures: choose input archives, then a writable
  // destination. Opening an existing album never requests write access.
  function describePlan() {
    if (!draft) return
    const {items,bytes,skipped,unreadable,archives} = draft
    const mb = bytes / (1024 * 1024)
    const size = mb >= 1024 ? (mb/1024).toFixed(2)+' GB' : Math.max(0.1,mb).toFixed(1)+' MB'
    const summary = [archives.join(', '), countLabel(items.length), text('Up to ','สูงสุด ')+size]
    if (unreadable) summary.push(text('Unreadable ZIPs · ','ZIP ที่อ่านไม่ได้ ')+unreadable)
    if (skipped) summary.push(text('Skipped entries · ','รายการที่ข้าม ')+skipped)
    $('selection').textContent = summary.join('  ·  ')
  }
  function endDraft() {
    draft = null
    $('importBox').hidden = true
    $('selection').textContent = ''
    $('importError').hidden = true
    $('importZip').disabled = busy
  }
  async function prepare(files) {
    if (!files.length) return
    endDraft()
    $('receipt').hidden = true
    try {
      const plan = await KeyshoeExtract.plan(files)
      if (!plan.items.length) {
        return text('No supported photos found. Check that your ZIP is complete and has no password.',
          'ไม่พบรูปที่รองรับ กรุณาเลือก ZIP ที่ดาวน์โหลดครบและไม่มีรหัสผ่าน')
      }
      draft = {...plan, archives:files.map(file => file.name)}
      describePlan()
      $('importBox').hidden = false
      $('importBox').scrollIntoView?.({block:'nearest'})
    } catch (e) {
      return e.name === 'QuotaExceededError'
        ? text('This selection is too large. Import fewer ZIPs at a time (up to 18,000 photos or 12 GB).',
          'ชุดนี้ใหญ่เกินไป ลองเลือก ZIP ทีละไฟล์ (สูงสุด 18,000 รูป หรือ 12 GB ต่อครั้ง)')
        : text('Could not read the selected ZIP.','อ่านไฟล์ ZIP ที่เลือกไม่ได้')
    }
  }
  $('importZip').hidden = !canExtract
  $('importZip').onclick = () => {
    if (!canExtract || draft) return
    if (!window.showOpenFilePicker) return $('archives').click()
    return run(async () => {
      let handles
      try {
        handles = await showOpenFilePicker({
          id:'keyshoe-archives', startIn:'downloads',multiple:true,
          types:[{description:'ZIP',accept:{'application/zip':['.zip']}}]
        })
      } catch (e) {
        if (['NotSupportedError','TypeError'].includes(e.name)) { $('archives').click();return }
        if (e.name === 'SecurityError') return text('Open this page directly in Chrome or Edge on your computer.',
          'เปิดหน้านี้โดยตรงใน Chrome หรือ Edge บนคอมของคุณ')
        throw e
      }
      return prepare(await Promise.all(handles.map(h => h.getFile())))
    })
  }
  $('archives').onchange = e => {
    const files = Array.from(e.target.files)
    e.target.value = ''
    if (files.length && canExtract) return run(() => prepare(files))
  }
  $('cancelImport').onclick = () => {
    if (busy) return
    endDraft()
    $('importZip').focus()
  }
  function displaySaving(value) {
    for (const id of ['extract','cancelImport','importNote']) $(id).hidden = value
    $('stopImport').hidden = $('progress').hidden = !value
    $('stopImport').disabled = false
    $('progress').value = 0
    for (const id of ['en','th']) $(id).disabled = value
  }
  function writeResult(report, plan, source) {
    const {stopped,reason,folder,saved,duplicates,failed} = report
    const result = []
    if (stopped) result.push(text('Import stopped','หยุดการแตกไฟล์แล้ว'))
    if (saved) {
      result.push(text('Saved ','บันทึกแล้ว ')+countLabel(saved)+text(' in ',' ใน ')+folder.name)
      result.push(source?.remembered
        ? text('Open this album from the roadmap in the same browser profile.','ครั้งหน้าเปิดอัลบั้มจากโร้ดแมพในโปรไฟล์เบราว์เซอร์เดิมได้เลย')
        : text('Shortcut unavailable. Next time use Open folder.','ครั้งนี้จำทางลัดไม่ได้ ครั้งหน้าให้กดเลือกโฟลเดอร์'))
    } else result.push(text('No photos saved.','ยังไม่ได้บันทึกรูป'))
    if (duplicates) result.push(text('Duplicates skipped · ','ข้ามรูปซ้ำ ')+duplicates)
    if (failed) result.push(text('Could not save · ','บันทึกไม่ได้ ')+failed)
    if (plan.unreadable) result.push(text('Unreadable ZIPs · ','ZIP ที่อ่านไม่ได้ ')+plan.unreadable)
    if (plan.skipped) result.push(text('Other entries skipped · ','ข้ามรายการอื่น ')+plan.skipped)
    if (reason==='QuotaExceededError') result.push(text('Check free disk space.','ตรวจสอบพื้นที่ว่างในเครื่อง'))
    else if (reason) result.push(text('Check folder permissions or choose a different local folder.','ตรวจสอบสิทธิ์หรือเลือกโฟลเดอร์อื่นในเครื่อง'))
    if (stopped || failed) result.push(text('Original ZIPs are unchanged.','ไฟล์ ZIP ต้นฉบับยังอยู่ครบ'))
    $('receipt').textContent = result.join('  ·  ')
    $('receipt').hidden = false
  }
  $('extract').onclick = () => {
    if (!draft || busy) return
    return run(async () => {
      $('importError').hidden = true
      let parent
      try {
        parent = await showDirectoryPicker({id:'keyshoe-albums',mode:'readwrite',startIn:'pictures'})
      } catch (e) {
        $('importError').textContent = text(
          'No photos saved. Choose a dedicated local folder and allow changes to create your album.',
          'ยังไม่ได้บันทึกรูป เลือกโฟลเดอร์สำหรับ Keyshoe ในเครื่อง แล้วอนุญาตให้บันทึกเพื่อสร้างอัลบั้ม')
        $('importError').hidden = false
        return
      }
      const plan = draft
      const controller = new AbortController()
      $('stopImport').onclick = () => {controller.abort();$('stopImport').disabled = true}
      displaySaving(true)
      $('progress').max = plan.items.length
      const update = (n,total) => {
        $('progress').value = n
        $('selection').textContent = text('Extracting photos','กำลังแตกไฟล์รูป')+'  ·  '+n+' / '+total
      }
      update(0, plan.items.length)
      status('')
      try {
        const report = await KeyshoeExtract.save(plan,parent,update,controller.signal)
        let source
        if (report.saved) {
          // The only stored shortcut is to the new child. Neither input archives
          // nor the more privileged parent directory go into the handle store.
          const savedSources = await api.remember([report.folder])
          source = savedSources[0]
          await scan([source])
          $('filter').value = source.id
        }
        writeResult(report,plan,source)
      } catch {
        return text('Import interrupted. Check your chosen folder for saved photos before retrying.',
          'การนำเข้าหยุดลง กรุณาตรวจรูปที่บันทึกในโฟลเดอร์ก่อนลองอีกครั้ง')
      } finally {
        $('stopImport').onclick = null
        displaySaving(false)
        endDraft()
      }
    })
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
    $('intro').className = all.length ? 'hero compact' : 'hero'
    if (busy) working(true)
    folders()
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
  const folderOf = item => item.path.includes('/') ? item.path.slice(0,item.path.lastIndexOf('/')) : ''
  function folders() {
    const sourceId = $('filter').value
    const names = new Set(all.filter(item => !sourceId || item.source.id === sourceId).map(folderOf))
    const previous = $('group').value
    const select = $('group')
    select.replaceChildren(new Option(text('All folders','ทุกโฟลเดอร์'),''))
    for (const name of Array.from(names).sort(sort.compare)) {
      select.add(new Option(name || text('Main folder','โฟลเดอร์หลัก'),name || '/'))
    }
    select.value = names.size > 1 && names.has(previous === '/' ? '' : previous) ? previous : ''
    select.parentElement.hidden = names.size < 2
    filter()
  }
  function filter() {
    const sourceId = $('filter').value
    const group = $('group').value
    const word = $('search').value.trim().toLowerCase()
    const seen = new Set()
    let hidden = 0
    shown = all.filter(item => {
      if (sourceId && item.source.id !== sourceId) return false
      if (group && (folderOf(item) || '/') !== group) return false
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
  $('filter').onchange = () => { $('group').value = ''; folders() }
  $('group').onchange = filter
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
