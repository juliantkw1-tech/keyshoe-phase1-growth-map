/* Local, read-only ZIP viewer. Only the directory and requested pictures are read.
   Names are labels, never URLs or output paths. No recursive extraction. */
(() => {
  'use strict';
  const MB = 1024 * 1024;
  const maxImage = 100 * MB;
  const types = {
    jpg:'jpeg', jpeg:'jpeg', png:'png', webp:'webp', gif:'gif', bmp:'bmp',
    avif:'avif', heic:'heic', heif:'heif', tif:'tiff', tiff:'tiff'
  };
  const utf8 = new TextDecoder();
  const u16 = (v, i) => v.getUint16(i, true);
  const u32 = (v, i) => v.getUint32(i, true);
  const u64 = (v, i) => Number(v.getBigUint64(i, true));
  function check(ok) {
    if (!ok) throw new Error('Invalid or unsupported ZIP data.');
  }
  async function part(file, start, length) {
    check(start >= 0 && length >= 0 && start + length <= file.size);
    return new DataView(await file.slice(start, start + length).arrayBuffer());
  }

  async function directory(file) {
    const start = Math.max(0, file.size - 65557);
    const tail = await part(file, start, file.size - start);
    let i = tail.byteLength - 22;
    while (i >= 0 && !(u32(tail,i) === 0x06054b50 && i + 22 + u16(tail,i+20) === tail.byteLength)) i--;
    check(i >= 0 && u32(tail,i+4) === 0 && u16(tail,i+8) === u16(tail,i+10));
    let count = u16(tail,i+10), length = u32(tail,i+12), offset = u32(tail,i+16);
    let end = start + i;
    if (count === 0xffff || length === 0xffffffff || offset === 0xffffffff) {
      const loc = await part(file, end - 20, 20);
      check(u32(loc,0) === 0x07064b50 && u32(loc,4) === 0 && u32(loc,16) === 1);
      end = u64(loc,8);
      const zip64 = await part(file, end, 56);
      check(u32(zip64,0) === 0x06064b50 && u64(zip64,16) === 0 && u64(zip64,24) === u64(zip64,32));
      count = u64(zip64,32);
      length = u64(zip64,40);
      offset = u64(zip64,48);
    }
    check(count <= 100000 && length <= 32 * MB && offset + length <= end);
    return {count, offset, view:await part(file, offset, length)};
  }

  // ZIP64 extra field 1 holds just the values whose 32-bit fields overflowed.
  function sizes(v, i, end, fields) {
    if (!fields.includes(0xffffffff)) return fields;
    while (i + 4 <= end) {
      const next = i + 4 + u16(v,i+2);
      check(next <= end);
      if (u16(v,i) === 1) {
        i += 4;
        return fields.map(n => {
          if (n !== 0xffffffff) return n;
          check(i + 8 <= next);
          i += 8;
          return u64(v,i-8);
        });
      }
      i = next;
    }
    throw new Error('Missing ZIP64 metadata.');
  }

  const crcTable = Uint32Array.from({length:256}, (_, x) => {
    for (let i = 0; i < 8; i++) x = (x >>> 1) ^ (x & 1 ? 0xedb88320 : 0);
    return x;
  });
  function raster(b, type) {
    const s = String.fromCharCode(...b.subarray(0,32));
    switch (type) {
      case 'jpeg': return b[0] === 255 && b[1] === 216 && b[2] === 255;
      case 'png': return s.startsWith('\x89PNG\r\n\x1a\n');
      case 'gif': return /^GIF8[79]a/.test(s);
      case 'webp': return s.startsWith('RIFF') && s.slice(8,12) === 'WEBP';
      case 'bmp': return s.startsWith('BM');
      case 'tiff': return /^(II[*+]\0|MM\0[*+])/.test(s);
      default: return /^ftyp(avif|avis|hei[cfmxs]|hev[cx]|mif1|msf1)/.test(s.slice(4));
    }
  }

  async function extract(file, limit, {offset, size, packed, method, crc, type}) {
    const header = await part(file, offset, 30);
    check(u32(header,0) === 0x04034b50 && !(u16(header,6) & 0x2041) && u16(header,8) === method);
    const start = offset + 30 + u16(header,26) + u16(header,28);
    check(start + packed <= limit);
    let stream = file.slice(start, start + packed).stream();
    if (method === 8) stream = stream.pipeThrough(new DecompressionStream('deflate-raw'));
    const reader = stream.getReader();
    const bytes = new Uint8Array(size);
    let pos = 0, sum = -1;
    try {
      for (;;) {
        const {done, value} = await reader.read();
        if (done) break;
        check(pos + value.length <= size);
        bytes.set(value, pos);
        pos += value.length;
        for (let j=0; j<value.length; j++) sum = (sum >>> 8) ^ crcTable[(sum ^ value[j]) & 255];
      }
    } finally { await reader.cancel().catch(() => {}); }
    check(pos === size && (~sum >>> 0) === crc && raster(bytes, type));
    return new Blob([bytes], {type:'image/' + type});
  }

  async function list(file) {
    const {count, offset:limit, view:v} = await directory(file);
    const entries = [];
    let skipped = 0, pos = 0;
    for (let n=0; n<count; n++) {
      const i = pos;
      check(i + 46 <= v.byteLength && u32(v,i) === 0x02014b50);
      const nameLen = u16(v,i+28), extra = i + 46 + nameLen, end = extra + u16(v,i+30);
      pos = end + u16(v,i+32);
      check(pos <= v.byteLength);
      const path = utf8.decode(new Uint8Array(v.buffer, i+46, nameLen)).replaceAll('\\','/');
      if (/(^|\/)(__MACOSX\/|\._)/i.test(path)) continue;
      const ext = /\.([a-z]+)$/i.exec(path)?.[1].toLowerCase();
      if (!Object.hasOwn(types, ext)) continue;
      const [size, packed, offset] = sizes(v, extra, end, [u32(v,i+24),u32(v,i+20),u32(v,i+42)]);
      const method = u16(v,i+10), crc = u32(v,i+16);
      if (nameLen > 4096 || /(^\/|(^|\/)\.\.?\/|[:\x00-\x1f\u202a-\u202e])/.test(path) ||
          u16(v,i+34) || (u16(v,i+8) & 0x2041) || ![0,8].includes(method) ||
          !size || !packed || size > maxImage || packed > maxImage + MB ||
          size > Math.max(8 * MB, packed * 300) || offset + 30 + packed > limit ||
          (method === 0 && packed !== size)) { skipped++; continue; }
      const info = {offset, size, packed, method, crc, type:types[ext]};
      entries.push({path, size, crc, read:() => extract(file, limit, info)});
    }
    return {entries, skipped};
  }
  async function photo(file) {
    const ext = /\.([a-z]+)$/i.exec(file.name)?.[1].toLowerCase();
    if (!Object.hasOwn(types, ext) || !file.size || file.size > maxImage ||
        !raster(new Uint8Array(await file.slice(0,32).arrayBuffer()), types[ext])) {
      throw new Error('Unsupported image file.');
    }
    return file.slice(0, file.size, 'image/' + types[ext]);
  }
  globalThis.KeyshoeZip = {list, photo};
})();
