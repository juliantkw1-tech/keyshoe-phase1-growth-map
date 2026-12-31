// Store only handles and their local IDs. Scanning and reopening require read access only.
(() => {
  'use strict'
  const session = new Map()
  const photos = /\.(?:jpe?g|png|webp|avif|heic|heif|gif|bmp|tiff?)$/i
  const archive = /\.zip$/i
  const hidden = /(?:^|\/)(?:\.|__MACOSX(?:\/|$)|\$Recycle\.Bin(?:\/|$)|System Volume Information(?:\/|$))/i
  const limit = 20000

  function handles(mode, action) {
    return new Promise((resolve, reject) => {
      const open = indexedDB.open('keyshoe-roadmap-local-photos', 1)
      open.onupgradeneeded = () => open.result.createObjectStore('handles', { keyPath: 'id' })
      open.onerror = () => reject(open.error)
      open.onsuccess = () => {
        const db = open.result
        try {
          const tx = db.transaction('handles', mode)
          const request = action(tx.objectStore('handles'))
          tx.oncomplete = () => resolve(request.result)
          tx.onabort = () => reject(tx.error)
        } catch (error) { reject(error) }
        finally { db.close() }
      }
    })
  }

  async function restore() {
    try {
      const rows = await handles('readonly', store => store.getAll())
      for (const { id, handle } of rows) {
        session.set(id, { id, handle, name: handle.name, kind: handle.kind, remembered: true })
      }
    } catch { /* Session only if browser storage is unavailable. */ }
    return Array.from(session.values())
  }

  async function pick(kind) {
    const folder = kind === 'folder'
    if (!(folder ? globalThis.showDirectoryPicker : globalThis.showOpenFilePicker))
      throw new DOMException('Use the file input instead.', 'NotSupportedError')
    const selected = folder
      ? [await showDirectoryPicker({ mode: 'read', startIn: 'downloads' })]
      : await showOpenFilePicker({
          multiple: true, startIn: 'downloads',
          types: [{ description: 'Photos and ZIP files', accept: {
            'application/zip': ['.zip'],
            'image/*': ['.jpg', '.jpeg', '.png', '.webp', '.avif', '.heic', '.heif', '.gif', '.bmp', '.tif', '.tiff']
          } }]
        })

    return remember(selected)
  }

  async function remember(selected) {
    await restore()
    const picked = new Map()
    for (const handle of selected) {
      const { name, kind } = handle
      let existing
      for (const source of session.values()) {
        if (source.kind !== kind || source.name !== name) continue
        try {
          if (await handle.isSameEntry(source.handle)) { existing = source; break }
        } catch { /* A previous handle can become unavailable. */ }
      }
      const id = existing?.id || crypto.randomUUID()
      const source = { id, handle, name, kind, remembered: !!existing?.remembered }
      if (!source.remembered) {
        try {
          await handles('readwrite', store => store.put({ id, handle }))
          source.remembered = true
        } catch { /* Continue with a session-only reference. */ }
      }
      session.set(id, source)
      picked.set(id, source)
    }
    return Array.from(picked.values())
  }

  async function forget(source) {
    if (source.remembered) await handles('readwrite', store => store.delete(source.id))
    session.delete(source.id)
  }

  async function allow(source) {
    if (source.kind === 'selection') return true
    return (await source.handle.requestPermission({ mode: 'read' })) === 'granted'
  }

  async function scan(source) {
    const entries = []
    let skipped = 0, visited = 0, nodes = 0
    const full = () => visited >= limit || entries.length >= limit
    async function add(path, file, direct = false) {
      if (archive.test(path)) {
        const result = await globalThis.KeyshoeZip.list(file)
        skipped += result.skipped
        for (const entry of result.entries) {
          if (entries.length >= limit || hidden.test(entry.path) || !photos.test(entry.path)) { skipped++; continue }
          entries.push(direct ? entry : { ...entry, path: path + '/' + entry.path })
        }
      } else if (photos.test(path) && file.size && file.size <= 100 * 1024 * 1024) {
        entries.push({ path, size: file.size, read: () => globalThis.KeyshoeZip.photo(file) })
      } else skipped++
    }
    async function walk(dir, prefix = '', depth = 0) {
      for await (const item of dir.values()) {
        if (full() || ++nodes > limit * 6) { skipped++; break }
        const path = prefix + item.name
        if (hidden.test(path)) { skipped++; continue }
        try {
          if (item.kind === 'directory' && depth < 12) await walk(item, path + '/', depth + 1)
          else if (item.kind === 'file' && (photos.test(path) || archive.test(path))) {
            visited++
            await add(path, await item.getFile())
          }
          else skipped++
        } catch { skipped++ }
      }
    }
    if (source.kind === 'selection') {
      source.id ||= crypto.randomUUID()
      source.remembered = false
      for (const file of source.files) {
        if (full()) { skipped += source.files.length - visited; break }
        visited++
        const path = (file.webkitRelativePath || file.name).replaceAll('\\', '/')
        if (hidden.test(path)) { skipped++; continue }
        try { await add(path, file, source.files.length === 1 && !file.webkitRelativePath) }
        catch (error) { if (source.files.length === 1) throw error; skipped++ }
      }
    } else {
      const handle = source.handle
      if (await handle.queryPermission({ mode: 'read' }) !== 'granted')
        throw new DOMException('Allow read access to view these photos.', 'NotAllowedError')
      if (handle.kind === 'directory') await walk(handle)
      else if (hidden.test(handle.name)) skipped++
      else await add(handle.name, await handle.getFile(), true)
    }
    return { entries, skipped }
  }
  globalThis.KeyshoeSources = { pick, remember, restore, forget, allow, scan }
})()
