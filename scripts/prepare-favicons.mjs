// Builds search-engine and device favicons from the SUMMIT mountain symbol.
// Google Search needs a square favicon whose size is a multiple of 48px, so
// the symbol is centred on a square brand-black tile (readable on light and
// dark result pages). Outputs: public/favicon.ico (32 + 48px) and PNGs in
// public/icons/. The source symbol is read only, never modified.
import { mkdir, writeFile } from 'node:fs/promises'
import path from 'node:path'
import sharp from 'sharp'

const source = path.resolve('public/assets/brand/summit-mountain-symbol.webp')
const iconDirectory = path.resolve('public/icons')
const background = '#171816'
const gold = '#d5b452'

async function squareIcon(size, symbolScale = 0.74) {
  const symbolWidth = Math.round(size * symbolScale)
  const shape = await sharp(source).resize({ width: symbolWidth, fit: 'inside' }).ensureAlpha().raw().toBuffer({ resolveWithObject: true })
  // The source symbol is dark grey; recolour it in the site's brand gold using its alpha as a mask.
  const symbol = await sharp({ create: { width: shape.info.width, height: shape.info.height, channels: 4, background: gold } })
    .composite([{ input: shape.data, raw: { width: shape.info.width, height: shape.info.height, channels: 4 }, blend: 'dest-in' }])
    .png()
    .toBuffer()
  return sharp({ create: { width: size, height: size, channels: 4, background } })
    .composite([{ input: symbol, gravity: 'centre' }])
    .png({ compressionLevel: 9 })
    .toBuffer()
}

/** ICO container holding PNG-encoded images (supported by every modern browser). */
function icoFromPngs(images) {
  const header = Buffer.alloc(6)
  header.writeUInt16LE(0, 0)
  header.writeUInt16LE(1, 2)
  header.writeUInt16LE(images.length, 4)
  const entries = []
  let offset = 6 + 16 * images.length
  for (const { size, data } of images) {
    const entry = Buffer.alloc(16)
    entry.writeUInt8(size >= 256 ? 0 : size, 0)
    entry.writeUInt8(size >= 256 ? 0 : size, 1)
    entry.writeUInt8(0, 2)
    entry.writeUInt8(0, 3)
    entry.writeUInt16LE(1, 4)
    entry.writeUInt16LE(32, 6)
    entry.writeUInt32LE(data.length, 8)
    entry.writeUInt32LE(offset, 12)
    entries.push(entry)
    offset += data.length
  }
  return Buffer.concat([header, ...entries, ...images.map(({ data }) => data)])
}

await mkdir(iconDirectory, { recursive: true })
const outputs = { 'favicon-48.png': 48, 'favicon-96.png': 96, 'favicon-192.png': 192 }
for (const [name, size] of Object.entries(outputs)) {
  await writeFile(path.join(iconDirectory, name), await squareIcon(size))
}
// Apple touch icons are shown with iOS rounded corners; keep extra margin.
await writeFile(path.join(iconDirectory, 'apple-touch-icon-180.png'), await squareIcon(180, 0.66))
await writeFile(path.resolve('public/favicon.ico'), icoFromPngs([
  { size: 32, data: await squareIcon(32, 0.8) },
  { size: 48, data: await squareIcon(48) },
]))
console.log('Favicons written to public/favicon.ico and public/icons/.')
