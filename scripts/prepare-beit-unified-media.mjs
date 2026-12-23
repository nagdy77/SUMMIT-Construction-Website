import { mkdir, readdir } from 'node:fs/promises'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import sharp from 'sharp'

const repositoryRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const portfolioRoot = path.join(repositoryRoot, 'public', 'assets', 'projects', 'portfolio')
const beitRoot = path.join(portfolioRoot, 'beit-al-razzaz')
const documentationRoot = path.join(repositoryRoot, 'client-media-archive', 'BEIT AL RAZZAZ', 'restoration-documentation')
const phaseOneArchiveRoot = path.join(repositoryRoot, 'client-media-archive', 'BEIT AL RAZZAZ', 'Phase 1')

const beitEntries = await readdir(beitRoot, { withFileTypes: true })
const rawContainer = beitEntries
  .filter((entry) => entry.isDirectory() && entry.name.startsWith('بيت الرزاز-'))
  .sort((a, b) => b.name.localeCompare(a.name, 'ar'))[0]
if (!rawContainer) throw new Error('The newly supplied Beit Al-Razzaz media folder was not found.')

const suppliedRoot = path.join(beitRoot, rawContainer.name, 'بيت الرزاز')
const westernRoot = path.join(suppliedRoot, 'الجناح الغربي')
const beforeAfterRoot = path.join(westernRoot, 'before & After')
const northernSourceRoot = path.join(suppliedRoot, 'الكتلة الشمالية', 'بعد')
const qaitbaySourceRoot = path.join(suppliedRoot, 'مقعد قايتباي القاعة الرئيسية')
const carpentrySourceRoot = path.join(suppliedRoot, 'ورشة لنجارة')

const portfolioEntries = await readdir(portfolioRoot, { withFileTypes: true })
const qaitbayExistingRoot = path.join(portfolioRoot, portfolioEntries.find((entry) => entry.isDirectory() && entry.name.startsWith('Qaitbay'))?.name ?? '')
const carpentryExistingRoot = path.join(portfolioRoot, portfolioEntries.find((entry) => entry.isDirectory() && entry.name === 'Carpentry Workshop')?.name ?? '')

// The 1200px "-large" files use WebP quality 76, the site-wide setting (see
// prepare-project-portfolio-media.mjs): 15-19% smaller than q80+ with no visible change at 100%.
// The 480px and 720px files keep their lower settings.
const largeQuality = 76

async function optimizedCopies(source, outputDirectory, stem) {
  await mkdir(outputDirectory, { recursive: true })
  await Promise.all([
    sharp(source).rotate().resize({ width: 480, withoutEnlargement: true }).webp({ quality: 73, effort: 6, smartSubsample: true }).toFile(path.join(outputDirectory, `${stem}-mobile.webp`)),
    sharp(source).rotate().resize({ width: 720, withoutEnlargement: true }).webp({ quality: 75, effort: 6, smartSubsample: true }).toFile(path.join(outputDirectory, `${stem}-small.webp`)),
    sharp(source).rotate().resize({ width: 1200, withoutEnlargement: true }).webp({ quality: largeQuality, effort: 6, smartSubsample: true }).toFile(path.join(outputDirectory, `${stem}-large.webp`)),
  ])
}

async function optimizedDocumentationCopies(source, outputDirectory, stem) {
  await mkdir(outputDirectory, { recursive: true })
  await Promise.all([
    sharp(source).rotate().resize({ width: 480, withoutEnlargement: true }).webp({ quality: 72, effort: 6, smartSubsample: true }).toFile(path.join(outputDirectory, `${stem}-mobile.webp`)),
    sharp(source).rotate().resize({ width: 720, withoutEnlargement: true }).webp({ quality: 74, effort: 6, smartSubsample: true }).toFile(path.join(outputDirectory, `${stem}-small.webp`)),
    sharp(source).rotate().resize({ width: 1200, withoutEnlargement: true }).webp({ quality: largeQuality, effort: 6, smartSubsample: true }).toFile(path.join(outputDirectory, `${stem}-large.webp`)),
  ])
}

async function optimizedArchiveCopies(source, outputDirectory, stem) {
  await mkdir(outputDirectory, { recursive: true })
  await Promise.all([
    sharp(source).rotate().resize({ width: 480, withoutEnlargement: true }).webp({ quality: 68, effort: 6, smartSubsample: true }).toFile(path.join(outputDirectory, `${stem}-mobile.webp`)),
    sharp(source).rotate().resize({ width: 720, withoutEnlargement: true }).webp({ quality: 70, effort: 6, smartSubsample: true }).toFile(path.join(outputDirectory, `${stem}-small.webp`)),
    sharp(source).rotate().resize({ width: 1200, withoutEnlargement: true }).webp({ quality: largeQuality, effort: 6, smartSubsample: true }).toFile(path.join(outputDirectory, `${stem}-large.webp`)),
  ])
}

const documentationGroup = (code, ...parts) => path.join(documentationRoot, `${code}-20261111`, code, ...parts)

const northernComparisonOutput = path.join(beitRoot, 'phase-1-northern', 'comparisons')
const northernComparisons = [
  [documentationGroup('E3-00-27-01', '1', 'E3-1-27-01 (7).jpg'), '01-before'],
  [documentationGroup('E3-00-27-01', '1', 'DSC_6653.jpg'), '01-after'],
  [documentationGroup('E3-00-27-01', '2', '2..jpg'), '02-before'],
  [documentationGroup('E3-00-27-01', '2', '2.jpg'), '02-after'],
  [documentationGroup('E3-00-27-01', '3', 'E3-1-27-01 (6).jpg'), '03-before'],
  [documentationGroup('E3-00-27-01', '3', '3.jpg'), '03-after'],
]
for (const [source, outputStem] of northernComparisons) {
  await optimizedDocumentationCopies(source, northernComparisonOutput, outputStem)
}
await optimizedDocumentationCopies(path.join(phaseOneArchiveRoot, 'WhatsApp Image 2025-12-30 21.jpeg'), northernComparisonOutput, '04-before')
await optimizedCopies(path.join(qaitbayExistingRoot, 'Golden-Hour Rooftop Glass Pavilion.png'), northernComparisonOutput, '04-after')

const westernComparisonOutput = path.join(beitRoot, 'phase-2-western-wing', 'comparisons')
await optimizedDocumentationCopies(documentationGroup('E3-01-37-05', 'DSC_3207.jpg'), westernComparisonOutput, '01-before')
await optimizedDocumentationCopies(documentationGroup('E3-01-37-05', 'DSC_6699.JPG'), westernComparisonOutput, '01-after')
await optimizedCopies(path.join(beforeAfterRoot, '1', 'E3-1-37-07 (29).jpg.jpeg'), westernComparisonOutput, '02-before')
await optimizedCopies(path.join(beforeAfterRoot, '1', 'DSC_6741.JPG.jpeg'), westernComparisonOutput, '02-after')
await optimizedCopies(path.join(beforeAfterRoot, '2', 'DSC_1467.JPG.jpeg'), westernComparisonOutput, '03-before')
await optimizedCopies(path.join(beforeAfterRoot, '2', 'DSC_6627.JPG.jpeg'), westernComparisonOutput, '03-after')

const generalOutput = path.join(beitRoot, 'phase-2-western-wing', 'gallery')
const existingGeneral = [
  documentationGroup('E3-01-37-03', '1..jpg'),
  documentationGroup('E3-01-37-03', '1.jpg'),
  documentationGroup('E3-01-37-07', '1', '2025.01.27 - E3-1-15-02 (7).jpg'),
  documentationGroup('E3-01-37-07', '1', 'DSC_6738.jpg'),
  documentationGroup('E3-01-37-07', '2', '2..jpg'),
  documentationGroup('E3-01-37-07', '2', '2.jpg'),
  documentationGroup('E3-01-37-07', '3', '3...jpg'),
  documentationGroup('E3-01-37-07', '3', '3.jpg'),
  documentationGroup('E3-01-37-09', '1', '09..jpg'),
  documentationGroup('E3-01-37-09', '1', '09.jpg'),
  documentationGroup('E3-01-37-09', '2', '09...2.jpg'),
  documentationGroup('E3-01-37-09', '2', '09..2.jpg'),
]
for (let index = 0; index < existingGeneral.length; index += 1) {
  await optimizedDocumentationCopies(existingGeneral[index], generalOutput, String(index + 1).padStart(2, '0'))
}
const additionalGeneral = [
  path.join(beforeAfterRoot, '3', 'DSC_6623.JPG.jpeg'),
  path.join(westernRoot, 'IMG_0631.JPG'),
  path.join(westernRoot, 'IMG_0636.JPG'),
  path.join(westernRoot, 'IMG_7382.JPG'),
]
for (let index = 0; index < additionalGeneral.length; index += 1) {
  await optimizedCopies(additionalGeneral[index], generalOutput, String(existingGeneral.length + index + 1).padStart(2, '0'))
}

const northernOutput = path.join(beitRoot, 'northern-side')
const northernAdditions = [
  path.join(northernSourceRoot, '1', 'DSC_0528.JPG'),
  path.join(northernSourceRoot, '1', 'DSC_0718.JPG'),
  path.join(northernSourceRoot, '2', 'DSC_0532.JPG'),
  path.join(northernSourceRoot, '2', 'DSC_2358.JPG'),
  path.join(northernSourceRoot, 'DSC_0406.JPG'),
  path.join(northernSourceRoot, 'DSC_0417.JPG'),
  path.join(northernSourceRoot, 'DSC_0536.JPG'),
]
for (let index = 0; index < northernAdditions.length; index += 1) {
  await optimizedCopies(northernAdditions[index], northernOutput, String(index + 6).padStart(2, '0'))
}
const newlySuppliedNorthernGallery = [
  path.join(beitRoot, 'IMG_7862.JPG.jpeg'),
  path.join(beitRoot, 'IMG_7880.JPG.jpeg'),
]
for (let index = 0; index < newlySuppliedNorthernGallery.length; index += 1) {
  await optimizedCopies(newlySuppliedNorthernGallery[index], northernOutput, String(index + 13).padStart(2, '0'))
}
// Client-enhanced photographs added 11 December 2026.
// 15: courtyard under scaffolding beside the mashrabiya (same courtyard as the project hero); shown in Phase 2.
await optimizedCopies(path.join(beitRoot, '1000419343.jpg.jpeg'), northernOutput, '15')
// 16: brickwork supplied in the Main Hall folder; shown in the Phase 2 courtyard and rooftop gallery.
await optimizedCopies(path.join(qaitbaySourceRoot, 'IMG_7150.JPG'), northernOutput, '16')
// 17: Western Wing façade during plastering (same façade as Western Wing gallery photograph 16).
await optimizedCopies(path.join(beitRoot, '1000417565.jpg.jpeg'), path.join(beitRoot, 'phase-2-western-wing', 'gallery'), '17')

const archiveOutput = path.join(beitRoot, 'archive-views')
for (const [index, filename] of ['1.jpg', '1970-1972.jpg', '5.jpg'].entries()) {
  await optimizedArchiveCopies(path.join(suppliedRoot, filename), archiveOutput, String(index + 1).padStart(2, '0'))
}

const qaitbayOutput = path.join(beitRoot, 'qaitbay-main-hall')
const qaitbayExisting = [
  'Restoring an Ornate Historic Ceiling.png',
  'Meticulous Mural Restoration in Warm Light.png',
  'Ornate Wall Restoration Test Grid.png',
  'Ceiling Restoration Conservators at Work.png',
  'Golden-Hour Rooftop Glass Pavilion.png',
  'Symmetrical Warm Wood Atrium Skylight.png',
]
const qaitbayNew = [
  'DSC_5768.JPG', 'DSC_5887.JPG', 'DSC_9053.JPG', 'IMG_2001.JPG', 'IMG_6629.JPG', 'IMG_7150.JPG',
  'IMG_7195.JPG', 'IMG_7233.JPG', 'IMG_7267.JPG', 'IMG_8374.JPG', 'IMG_8941.JPG',
]
for (let index = 0; index < qaitbayExisting.length; index += 1) {
  if (index === 4) continue // Excluded from the verified public presentation; source remains untouched.
  await optimizedCopies(path.join(qaitbayExistingRoot, qaitbayExisting[index]), qaitbayOutput, String(index + 1).padStart(2, '0'))
}
for (let index = 0; index < qaitbayNew.length; index += 1) {
  if (qaitbayNew[index] === 'IMG_7150.JPG') continue // Published as northern-side/16.
  await optimizedCopies(path.join(qaitbaySourceRoot, qaitbayNew[index]), qaitbayOutput, String(qaitbayExisting.length + index + 1).padStart(2, '0'))
}
// The original stays in its supplied folder. Publish this window detail only in the Main Hall.
await optimizedCopies(path.join(portfolioRoot, 'DownTown 1', 'Sunlit Scaffold Interior in Renovation.png'), qaitbayOutput, '18')
// 19 and 20: full ceiling views supplied by the owners for the Main Hall in December 2026.
await optimizedCopies(path.join(beitRoot, 'IMG_7840.JPG.jpeg'), qaitbayOutput, '19')
await optimizedCopies(path.join(beitRoot, 'IMG_7829.JPG.jpeg'), qaitbayOutput, '20')
// 21: client-edited copy of DSC_9053 (09) with the scaffolding digitally removed.
const scaffoldEditRoot = path.join(repositoryRoot, 'project-inbox', 'heritage-restoration', 'qaitbay-scaffold-edit')
await optimizedCopies(path.join(scaffoldEditRoot, 'before-no scaffold.jpg'), qaitbayOutput, '21')
// 23-27: unedited photographs of the finished exterior supplied by the owners in December 2026.
// 23 is cropped to the framing of 21 so the before/after slider lines up. 22 (an edited "after") is retired.
const realExteriorRoot = path.join(repositoryRoot, 'project-inbox', 'heritage-restoration', 'qaitbay-real-photos-2026-12-23')
await optimizedCopies(await sharp(path.join(realExteriorRoot, 'IMG_8792.JPG.jpeg')).rotate().extract({ left: 1185, top: 288, width: 3480, height: 2320 }).toBuffer(), qaitbayOutput, '23')
for (const [stem, file] of [['24', 'IMG_8790'], ['25', 'IMG_8795'], ['26', 'IMG_8793'], ['27', 'IMG_8791']]) {
  await optimizedCopies(path.join(realExteriorRoot, `${file}.JPG.jpeg`), qaitbayOutput, stem)
}

const carpentryOutput = path.join(beitRoot, 'carpentry-workshop')
const carpentryExisting = [
  'Warm Stone Restoration Interior.png',
  'Gothic Stone Room in Warm Light.png',
  'Rustic Timber and Stone Ceiling.png',
  'Cinematic Stone Hall with Arched Windows.png',
  'Historic Stone Corridor with Timber Door.png',
  'Rustic Walnut Beam Ceiling.png',
]
const carpentryNew = [
  path.join(carpentrySourceRoot, 'ceiling', 'DSCF3583.JPG'),
  path.join(carpentrySourceRoot, 'ceiling', 'DSCF3585.JPG'),
  path.join(carpentrySourceRoot, 'IMG_6971.JPG'),
  path.join(carpentrySourceRoot, 'IMG_6983.JPG'),
  path.join(carpentrySourceRoot, 'perspective 1', 'Before.JPG'),
]
for (let index = 0; index < carpentryExisting.length; index += 1) {
  await optimizedCopies(path.join(carpentryExistingRoot, carpentryExisting[index]), carpentryOutput, String(index + 1).padStart(2, '0'))
}
for (let index = 0; index < carpentryNew.length; index += 1) {
  if (index === 0) continue // Client-excluded ceiling photograph; preserve only the original source.
  await optimizedCopies(carpentryNew[index], carpentryOutput, String(carpentryExisting.length + index + 1).padStart(2, '0'))
}

console.log(JSON.stringify({
  generatedComparisonDerivativePairs: { northernSide: 4, westernWing: 3 },
  publicComparisonPairs: { phase1: 2, phase2: 14, phase3: 2 },
  publicOrdinaryGalleryPhotos: { phase1: 7, phase2: 29, phase3: 6, archiveViews: 3 },
  westernWingSourcePhotos: 16,
  northernSideAdditions: northernAdditions.length + newlySuppliedNorthernGallery.length,
  archiveViews: 3,
  qaitbayMainHallPhotos: qaitbayExisting.length + qaitbayNew.length + 7,
  carpentryPhotos: carpentryExisting.length + carpentryNew.length,
}, null, 2))
