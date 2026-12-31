// This module writes only validated photos into newly allocated album folders.
// The picker for the destination lives in the UI, separate from all read-only opens.
(() => {
  'use strict'
  const MAX_FILES = 18000, MAX_BYTES = 12 * 1024 ** 3
  const hidden = /(?:^|\/)(?:\.|__MACOSX(?:\/|$)|\$Recycle\.Bin(?:\/|$)|System Volume Information(?:\/|$))/i
  const forbidden = /[<>:"/\\|?*\x00-\x1f\x7f\u200b-\u200f\u202a-\u202e\u2066-\u2069]/g
  const device = /^(con|prn|aux|nul|com[0-9¹²³]|lpt[0-9¹²³]|conin\$|conout\$) *(?:\.|$)/i

  function clean(label, max) {
    const chars = Array.from(label.normalize('NFC').replace(forbidden, '_').trim())
    const part = chars.slice(0, max).join('').replace(/^[. ]+|[. ]+$/g, '') || 'Photo'
    return device.test(part) ? '_' + part : part
  }

  async function plan(files) {
    let bytes = 0, skipped = 0, unreadable = 0
    const items = []
    for (const file of files) {
      if (!/\.zip$/i.test(file.name)) {unreadable++;continue}
      let listed
      try { listed = await KeyshoeZip.list(file) }
      catch {unreadable++;continue}
      skipped += listed.skipped
      for (const entry of listed.entries) {
        if (hidden.test(entry.path)) {skipped++;continue}
        bytes += entry.size
        if (items.length >= MAX_FILES || bytes > MAX_BYTES)
          throw new DOMException('Choose fewer ZIPs together.', 'QuotaExceededError')
        const parts = entry.path.split('/').filter(Boolean)
        const leaf = parts.pop(), dot = leaf.lastIndexOf('.')
        // Use only one validated raster extension. Separate the name from subdirectories.
        const ext = leaf.slice(dot).toLowerCase()
        if (dot <= 0 || !/^\.(jpe?g|png|gif|webp|bmp|heic|heif|avif|tiff?)$/.test(ext)) {
          skipped++; bytes -= entry.size; continue
        }
        // Keep the short paths intact, abbreviate deep paths for Windows.
        const dirs = parts.length > 3 ? [parts[0], parts[1], parts.slice(2).join(' - ')] : parts
        const groups = dirs.map(label => clean(label, 26))
        if (files.length > 1) groups.unshift(clean(file.name.slice(0,-4), 30))
        items.push({entry, groups, stem:clean(leaf.slice(0,dot), 54), ext})
      }
    }
    return {items, bytes, skipped, unreadable}
  }

  async function exists(dir, name) {
    try { await dir.getFileHandle(name); return true }
    catch (e) {
      if (e.name === 'NotFoundError') return false
      if (e.name === 'TypeMismatchError') return true
      throw e
    }
  }

  // Use a fresh name per run, including if the same archive is imported again.
  async function createAlbum(parent) {
    const now = new Date()
    const stamp = [now.getFullYear(), String(now.getMonth()+1).padStart(2,'0'), String(now.getDate()).padStart(2,'0')].join('-')
    for (let i=0;i<5;i++) {
      const name = 'Keyshoe Photos ' + stamp + ' ' + crypto.randomUUID().slice(0,8)
      if (await exists(parent, name)) continue
      const dir = await parent.getDirectoryHandle(name, {create:true})
      let empty = true
      for await (const _ of dir.values()) {empty = false;break}
      if (empty) return dir
    }
    throw new Error('Cannot create a new album folder.')
  }

  async function destination(dir, stem, ext) {
    for (let i=1;i<=MAX_FILES;i++) {
      const name = stem + (i > 1 ? ' (' + i + ')' : '') + ext
      if (!await exists(dir,name)) return dir.getFileHandle(name,{create:true})
    }
    throw new Error('Too many photos with this name.')
  }

  async function writePhoto(file, photo) {
    const stream = await file.createWritable()
    try {
      await stream.write(photo)
      await stream.close()
    } catch (error) {
      try { await stream.abort() } catch {}
      throw error
    }
    if ((await file.getFile()).size !== photo.size) throw new Error('Incomplete copy.')
  }

  async function save({items}, parent, progress = () => {}, signal) {
    const result = {folder:null, saved:0, duplicates:0, failed:0, stopped:false, reason:''}
    const seen = new Set(), sizes = new Map(), dirs = new Map()
    for (const {entry} of items) sizes.set(entry.size, (sizes.get(entry.size)||0) + 1)
    for (const [index,item] of items.entries()) {
      if (signal?.aborted) {result.stopped=true;break}
      const {entry,groups,stem,ext} = item
      let blob, hash
      try {
        // read() verifies length, image signature and CRC before creating any file.
        blob = await entry.read()
        if (sizes.get(entry.size) > 1) {
          hash = Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256', await blob.arrayBuffer()))).join('.')
        }
      } catch { result.failed++; progress(index+1,items.length); continue }
      if (signal?.aborted) {result.stopped=true;break}
      if (hash && seen.has(hash)) {result.duplicates++;progress(index+1,items.length);continue}
      try {
        if (!result.folder) result.folder = await createAlbum(parent)
        let dir = result.folder, key = ''
        for (const group of groups) {
          key += '/' + group
          if (!dirs.has(key)) {
            let sub
            try { sub = await dir.getDirectoryHandle(group,{create:true}) }
            catch (e) {
              if (e.name !== 'TypeMismatchError') throw e
              sub = await dir.getDirectoryHandle(group+' - photos',{create:true})
            }
            dirs.set(key,sub)
          }
          dir = dirs.get(key)
        }
        const file = await destination(dir,stem,ext)
        await writePhoto(file,blob)
        if (hash) seen.add(hash)
        result.saved++
      } catch (error) {
        result.failed++
        if (!result.folder || ['NotAllowedError','SecurityError','QuotaExceededError','NoModificationAllowedError','AbortError'].includes(error.name)) {
          result.reason=error.name
          result.stopped=true
          break
        }
      }
      progress(index+1, items.length)
    }
    return result
  }
  globalThis.KeyshoeExtract = { plan, save }
})()
