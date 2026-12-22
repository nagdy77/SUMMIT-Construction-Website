import assert from 'node:assert/strict'
import { access, readFile } from 'node:fs/promises'
import path from 'node:path'

const dist = path.resolve('dist')
const previewBase = process.argv[2]?.replace(/\/$/, '') ?? null
const locales = ['en', 'ar']
const pages = ['about', 'services', 'projects', 'clients', 'contact', 'privacy']
const services = ['construction', 'restoration', 'residential-fit-out', 'retail-fit-out']
const projects = [
  'mohamed-ali-palace', 'st-andrews-church', 'beit-al-razzaz', 'new-capital-administrations-district', 'oriana-cairo-festival-city', 'alto',
  'lakeview-residence', 'marvel', 'bcbg', 'bsb', 'desigual', 'marina-rinaldi', 'sky-offices', 'voda', 'stream-3', 'safi-al-din-gowhar',
  'down-town-1', 'soma-bay', 'la-vista-villa', 'modern-business-innovator',
]
const routes = locales.flatMap((locale) => [
  `/${locale}/`, ...pages.map((page) => `/${locale}/${page}/`),
  ...services.map((slug) => `/${locale}/services/${slug}/`),
  ...projects.map((slug) => `/${locale}/projects/${slug}/`),
])

for (const route of routes) {
  const html = await readFile(path.join(dist, route.slice(1), 'index.html'), 'utf8')
  assert.match(html, /data-prerendered="true"/, `${route} must contain server-rendered HTML`)
  assert.match(html, /<h1[\s>]/, `${route} must have a crawlable primary heading`)
  assert.match(html, new RegExp(`<html lang="${route.startsWith('/ar/') ? 'ar' : 'en'}" dir="${route.startsWith('/ar/') ? 'rtl' : 'ltr'}"`), `${route} must set locale and direction`)
  assert.match(html, /<meta\s+name="description"\s+content="[^"]+"/s, `${route} must have a description`)
  assert.ok(!html.includes('<div class="summit-boot-shell"'), `${route} must not require JavaScript to reveal its content`)
  const languageLink = html.match(/class="language-switch(?:\s[^"]*)?"[^>]*href="([^"]+)"/)
  assert.ok(languageLink, `${route} must expose language switching`)
  const alternateRoute = route.startsWith('/en/') ? route.replace('/en/', '/ar/') : route.replace('/ar/', '/en/')
  assert.ok(languageLink[1].endsWith(alternateRoute), `${route} language switch must preserve the page path`)
  if (previewBase) {
    const response = await fetch(`${previewBase}${route}`)
    const served = await response.text()
    assert.equal(response.status, 200, `${route} must resolve directly from the preview server`)
    assert.match(served, /data-prerendered="true"/, `${route} direct response must contain static content`)
  }
}

for (const route of ['/en/projects/', '/ar/projects/']) {
  const html = await readFile(path.join(dist, route.slice(1), 'index.html'), 'utf8')
  for (const slug of projects) assert.match(html, new RegExp(`/projects/${slug}/`), `${route} links to ${slug}`)
}

// Every gallery page must publish exactly the photographs recorded in the media manifest.
// Beit Al-Razzaz is a bespoke before/after case study without a single gallery counter.
const media = JSON.parse(await readFile(path.resolve('public/assets/projects/portfolio/media-manifest.json'), 'utf8')).projects
assert.deepEqual(Object.keys(media).sort(), [...projects].sort(), 'the route list must cover every project with published media')
for (const slug of projects.filter((item) => item !== 'beit-al-razzaz')) {
  for (const locale of locales) {
    const html = await readFile(path.join(dist, locale, 'projects', slug, 'index.html'), 'utf8')
    const counter = html.match(/class="gallery-count">[^<]*(?:<!-- -->\s*)*<b>(\d+)<\/b>/)
    assert.ok(counter, `/${locale}/projects/${slug}/ must show its gallery photo count`)
    assert.equal(Number(counter[1]), media[slug].images.length, `/${locale}/projects/${slug}/ must publish every manifest photo`)
  }
}

await assert.rejects(access(path.join(dist, 'assets/downloads/summit-company-profile.pdf')), 'the company profile PDF must not be publicly served')
const portfolioPdf = 'assets/company/SUMMIT-Construction-Portfolio.pdf'
assert.equal((await readFile(path.join(dist, portfolioPdf))).subarray(0, 5).toString(), '%PDF-', 'the corporate portfolio must be downloadable')
for (const locale of locales) for (const page of ['projects', 'about']) {
  assert.ok((await readFile(path.join(dist, locale, page, 'index.html'), 'utf8')).includes(`${portfolioPdf}"`), `/${locale}/${page}/ must link to the corporate portfolio`)
}
await access(path.resolve('SUMMIT Profile new 2025 final (1).pdf'))
console.log(`Verified ${routes.length} localized static routes${previewBase ? ' over HTTP' : ''}, all ${projects.length} published projects, exact gallery photo counts, public PDF removal, and preservation of the internal profile source.`)

