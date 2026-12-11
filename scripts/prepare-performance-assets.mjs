import { mkdir, stat } from 'node:fs/promises'
import path from 'node:path'
import sharp from 'sharp'

const root = process.cwd()

const variants = [
  {
    source: 'public/assets/clients/acc.webp',
    directory: 'public/assets/clients',
    stem: 'acc',
    widths: [320, 640],
    quality: 80,
  },
  {
    source: 'public/assets/clients/gama.webp',
    directory: 'public/assets/clients',
    stem: 'gama',
    widths: [160, 231],
    quality: 80,
  },
  // Client and partner logos supplied at 1300-2800px are shown at about 150-240px.
  {
    source: 'public/assets/clients/rowad.webp',
    directory: 'public/assets/clients',
    stem: 'rowad',
    widths: [320, 640],
    quality: 80,
  },
  {
    source: 'public/assets/clients/WAJHA.webp',
    directory: 'public/assets/clients',
    stem: 'wajha',
    widths: [320, 640],
    quality: 80,
  },
  {
    source: 'public/assets/clients/abt.webp',
    directory: 'public/assets/clients',
    stem: 'abt',
    widths: [320, 640],
    quality: 80,
  },
  {
    source: 'public/assets/clients/the-stone-shop.webp',
    directory: 'public/assets/clients',
    stem: 'the-stone-shop',
    widths: [320, 640],
    quality: 80,
  },
  {
    source: 'public/assets/brand/summit-logo-gold.png',
    directory: 'public/assets/brand',
    stem: 'summit-logo-gold',
    widths: [96, 128, 160, 320, 480],
    quality: 70,
  },
  {
    source: 'public/assets/brand/summit-mountain-symbol.webp',
    directory: 'public/assets/brand',
    stem: 'summit-mountain-symbol',
    widths: [96, 128, 160],
    quality: 80,
  },
]

const outputs = []
for (const definition of variants) {
  const source = path.resolve(root, definition.source)
  const sourceMetadata = await sharp(source).metadata()
  if (!sourceMetadata.width || !sourceMetadata.height) throw new Error(`Missing source dimensions: ${definition.source}`)
  const directory = path.resolve(root, definition.directory)
  await mkdir(directory, { recursive: true })

  for (const requestedWidth of definition.widths) {
    const output = path.join(directory, `${definition.stem}-${requestedWidth}.webp`)
    const info = await sharp(source)
      .resize({ width: requestedWidth, fit: 'inside', withoutEnlargement: true })
      .webp({ quality: definition.quality, alphaQuality: 100, effort: 6, smartSubsample: true })
      .toFile(output)
    if (info.width > sourceMetadata.width) throw new Error(`Upscaling detected: ${output}`)
    outputs.push({
      path: path.relative(root, output).split(path.sep).join('/'),
      width: info.width,
      height: info.height,
      bytes: (await stat(output)).size,
    })
  }
}

console.log(JSON.stringify(outputs, null, 2))
