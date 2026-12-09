import assert from 'node:assert/strict'
import { spawn } from 'node:child_process'
import { mkdir, mkdtemp, readFile, rm, writeFile } from 'node:fs/promises'
import { createServer } from 'node:net'
import os from 'node:os'
import path from 'node:path'

const edgePath = 'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe'
const base = (process.argv[2] ?? 'http://127.0.0.1:4173').replace(/\/$/, '')
const outputDirectory = path.resolve('references', 'qa', 'home-statistics-organisations')
const delay = (milliseconds) => new Promise((resolve) => setTimeout(resolve, milliseconds))

class CdpClient {
  constructor(socket) {
    this.socket = socket
    this.nextId = 1
    this.pending = new Map()
    socket.addEventListener('message', (event) => {
      const message = JSON.parse(String(event.data))
      const pending = this.pending.get(message.id)
      if (!pending) return
      this.pending.delete(message.id)
      clearTimeout(pending.timeout)
      if (message.error) pending.reject(new Error(message.error.message))
      else pending.resolve(message.result)
    })
  }

  send(method, params = {}) {
    const id = this.nextId++
    return new Promise((resolve, reject) => {
      const timeout = setTimeout(() => reject(new Error(`CDP timed out: ${method}`)), 30000)
      this.pending.set(id, { resolve, reject, timeout })
      this.socket.send(JSON.stringify({ id, method, params }))
    })
  }
}

async function freePort() {
  return new Promise((resolve, reject) => {
    const server = createServer()
    server.on('error', reject)
    server.listen(0, '127.0.0.1', () => {
      const address = server.address()
      server.close(() => resolve(address.port))
    })
  })
}

async function connect(port) {
  for (let attempt = 0; attempt < 100; attempt += 1) {
    try {
      const targets = await fetch(`http://127.0.0.1:${port}/json/list`).then((response) => response.json())
      const target = targets.find((item) => item.type === 'page')
      if (target?.webSocketDebuggerUrl) {
        const socket = new WebSocket(target.webSocketDebuggerUrl)
        await new Promise((resolve, reject) => {
          socket.addEventListener('open', resolve, { once: true })
          socket.addEventListener('error', reject, { once: true })
        })
        return new CdpClient(socket)
      }
    } catch { /* Edge is starting. */ }
    await delay(100)
  }
  throw new Error('Could not connect to the temporary Edge instance.')
}

const prerenderedHome = await readFile('dist/en/index.html', 'utf8')
assert.match(prerenderedHome, /<strong>20<\/strong><span>\+<\/span>/)
assert.match(prerenderedHome, /<strong>80<\/strong><span>\+<\/span>/)
assert.match(prerenderedHome, /<strong>110,000<\/strong><span>\+<\/span><small>m²<\/small>/)
assert.match(prerenderedHome, /Clients &amp; Partners|Clients & Partners/)

await mkdir(outputDirectory, { recursive: true })
const profileDirectory = await mkdtemp(path.join(os.tmpdir(), 'summit-statistics-organisations-'))
const port = await freePort()
const browser = spawn(edgePath, [
  '--headless=new', '--disable-gpu', '--hide-scrollbars', '--no-first-run',
  `--remote-debugging-port=${port}`, `--user-data-dir=${profileDirectory}`, 'about:blank',
], { stdio: 'ignore', windowsHide: true })

let client
let assertions = 4
try {
  client = await connect(port)
  await Promise.all([client.send('Page.enable'), client.send('Runtime.enable')])

  const evaluate = async (expression, awaitPromise = false) => {
    const response = await client.send('Runtime.evaluate', { expression, returnByValue: true, awaitPromise })
    if (response.exceptionDetails) throw new Error(response.exceptionDetails.exception?.description ?? response.exceptionDetails.text)
    return response.result.value
  }
  const waitFor = async (expression, timeout = 15000) => {
    const started = Date.now()
    while (Date.now() - started < timeout) {
      if (await evaluate(expression)) return
      await delay(75)
    }
    throw new Error(`Timed out waiting for ${expression}`)
  }
  const navigate = async (route, width, height, mobile, reducedMotion = false) => {
    await client.send('Emulation.setDeviceMetricsOverride', { width, height, deviceScaleFactor: 1, mobile })
    await client.send('Emulation.setTouchEmulationEnabled', { enabled: mobile, maxTouchPoints: mobile ? 5 : 1 })
    await client.send('Emulation.setEmulatedMedia', { features: [{ name: 'prefers-reduced-motion', value: reducedMotion ? 'reduce' : 'no-preference' }] })
    await client.send('Page.navigate', { url: `${base}${route}` })
    await waitFor("document.readyState === 'complete' && document.querySelector('#root')?.dataset.clientReady === 'true'")
    if (await evaluate("Boolean(document.querySelector('[data-skip-intro]'))")) {
      await evaluate("document.querySelector('[data-skip-intro]').click(); true")
      await waitFor("!document.querySelector('[data-skip-intro]')")
    }
    await evaluate('document.fonts.ready', true)
  }
  const setTheme = async (theme) => {
    if (await evaluate(`document.documentElement.dataset.theme !== '${theme}'`)) {
      await evaluate(`document.querySelector('button[aria-label="Switch to ${theme} theme"]')?.click(); true`)
      await waitFor(`document.documentElement.dataset.theme === '${theme}'`)
    }
  }
  const carouselOffset = (selector) => evaluate(`(() => { const transform = getComputedStyle(document.querySelector(${JSON.stringify(selector)})).transform; return transform === 'none' ? 0 : new DOMMatrix(transform).m41; })()`)

  for (const [locale, width, height] of [['en', 1440, 1080], ['ar', 390, 844]]) {
    const mobile = width < 768
    await navigate(`/${locale}/`, width, height, mobile)
    await setTheme('dark')
    await evaluate("document.querySelector('.home-special-partner').scrollIntoView({ block: 'center' }); true")
    await waitFor("document.querySelector('.home-special-partner img').complete && document.querySelector('.home-special-partner img').naturalWidth > 0")
    const page = await evaluate(`(() => {
      const main = document.querySelector('main')
      const hero = main.querySelector('.cinematic-hero')
      const statistics = main.querySelector('.company-statistics')
      const organisations = main.querySelector('.home-organisations')
      const specialPartner = main.querySelector('.home-special-partner')
      const founders = main.querySelector('.about-section')
      const originalCards = organisations.querySelectorAll('.client-logo-set:not([aria-hidden="true"]) .client-logo-card')
      const pattern = getComputedStyle(statistics, '::after')
      return {
        lang: document.documentElement.lang,
        dir: document.documentElement.dir,
        ordered: hero.compareDocumentPosition(statistics) & Node.DOCUMENT_POSITION_FOLLOWING
          && statistics.compareDocumentPosition(organisations) & Node.DOCUMENT_POSITION_FOLLOWING
          && organisations.compareDocumentPosition(specialPartner) & Node.DOCUMENT_POSITION_FOLLOWING
          && specialPartner.compareDocumentPosition(founders) & Node.DOCUMENT_POSITION_FOLLOWING,
        specialPartnerLabel: specialPartner.querySelector('.special-partner-feature__copy p')?.textContent.trim(),
        specialPartnerLogoReady: specialPartner.querySelector('img')?.complete && specialPartner.querySelector('img')?.naturalWidth > 0,
        originalCards: originalCards.length,
        duplicateCards: organisations.querySelectorAll('.client-logo-set[aria-hidden="true"] .client-logo-card').length,
        links: organisations.querySelectorAll('a').length,
        controls: organisations.querySelectorAll('.organisation-carousel-controls button').length,
        failedImages: [...organisations.querySelectorAll('img')].filter((image) => image.complete && image.naturalWidth === 0).length,
        logoStyles: [...originalCards].map((card) => ({ background: getComputedStyle(card.querySelector('.client-logo-image')).backgroundColor, fit: getComputedStyle(card.querySelector('img')).objectFit })),
        patternMask: pattern.maskImage || pattern.webkitMaskImage,
        pageWidth: document.documentElement.scrollWidth,
        viewport: innerWidth,
      }
    })()`)
    assert.equal(page.lang, locale)
    assert.equal(page.dir, locale === 'ar' ? 'rtl' : 'ltr')
    assert.ok(page.ordered)
    assert.equal(page.originalCards, 10)
    assert.equal(page.duplicateCards, 10)
    assert.equal(page.specialPartnerLabel, locale === 'en' ? 'Special Partner' : 'شريك خاص')
    assert.equal(page.specialPartnerLogoReady, true)
    assert.equal(page.links, 0)
    assert.equal(page.controls, 2)
    assert.equal(page.failedImages, 0)
    assert.ok(page.logoStyles.every((style) => style.background === 'rgb(255, 255, 255)' && style.fit === 'contain'))
    assert.match(page.patternMask, /summit-reference-pattern-mask\.png/)
    assert.ok(page.pageWidth <= page.viewport)
    assertions += 13

    await evaluate("document.querySelector('.company-statistics').scrollIntoView({ block: 'center' }); true")
    await waitFor("document.querySelector('.company-statistics').dataset.entered === 'true'")
    const expectedValues = locale === 'en' ? ['20', '80', '110,000'] : ['٢٠', '٨٠', '١١٠٬٠٠٠']
    await waitFor(`${JSON.stringify(expectedValues)}.every((value, index) => document.querySelectorAll('.company-statistic__value strong')[index].textContent === value)`, 6000)
    const labels = await evaluate("[...document.querySelectorAll('.company-statistic__label')].map((node) => node.textContent.trim())")
    assert.deepEqual(labels, locale === 'en'
      ? ['Years of Experience', 'Completed Projects', 'Area Delivered']
      : ['سنوات من الخبرة', 'مشروعًا منجزًا', 'متر مربع من الأعمال المنفذة'])
    assertions += 2

    await evaluate("document.querySelector('.home-organisations').scrollIntoView({ block: 'center' }); true")
    await delay(250)
    const beforeAuto = await carouselOffset('.home-organisations .client-logo-track')
    await delay(500)
    const afterAuto = await carouselOffset('.home-organisations .client-logo-track')
    assert.ok(Math.abs(afterAuto - beforeAuto) > 5, `${locale} homepage logo carousel should move automatically`)
    assertions += 1
  }

  await navigate('/en/', 1440, 1080, false)
  await setTheme('dark')
  await evaluate("document.querySelector('.home-organisations').scrollIntoView({ block: 'center' }); true")
  const bounds = await evaluate(`(() => { const node = document.querySelector('.home-organisations .client-logo-carousel'); const rect = node.getBoundingClientRect(); return { left: rect.left, right: rect.right, x: rect.left + rect.width / 2, y: rect.top + rect.height / 2 }; })()`)
  await client.send('Input.dispatchMouseEvent', { type: 'mouseMoved', x: bounds.x, y: bounds.y })
  await delay(180)
  const hoverStart = await carouselOffset('.home-organisations .client-logo-track')
  await delay(500)
  const hoverEnd = await carouselOffset('.home-organisations .client-logo-track')
  assert.ok(Math.abs(hoverEnd - hoverStart) < .75, 'Hover should pause automatic movement')
  await client.send('Input.dispatchMouseEvent', { type: 'mousePressed', x: bounds.right - 80, y: bounds.y, button: 'left', buttons: 1, clickCount: 1 })
  await client.send('Input.dispatchMouseEvent', { type: 'mouseMoved', x: bounds.left + 120, y: bounds.y, button: 'left', buttons: 1 })
  await client.send('Input.dispatchMouseEvent', { type: 'mouseReleased', x: bounds.left + 120, y: bounds.y, button: 'left', buttons: 0, clickCount: 1 })
  const afterDrag = await carouselOffset('.home-organisations .client-logo-track')
  assert.ok(Math.abs(afterDrag - hoverEnd) > 100, 'Desktop mouse dragging should move the logo track')
  await client.send('Input.dispatchMouseEvent', { type: 'mouseMoved', x: 1, y: 1 })
  await delay(1700)
  const resumeStart = await carouselOffset('.home-organisations .client-logo-track')
  await delay(500)
  const resumeEnd = await carouselOffset('.home-organisations .client-logo-track')
  assert.ok(Math.abs(resumeEnd - resumeStart) > 5, 'Automatic movement should resume after manual interaction')
  const arrowStart = resumeEnd
  await evaluate("document.querySelectorAll('.home-organisations .organisation-carousel-controls button')[1].click(); true")
  await delay(700)
  const arrowEnd = await carouselOffset('.home-organisations .client-logo-track')
  assert.ok(Math.abs(arrowEnd - arrowStart) > 100, 'Desktop navigation arrows should move the logo track')
  assertions += 4

  await navigate('/en/clients/', 1440, 1080, false)
  const clientsPage = await evaluate(`(() => ({
    clients: document.querySelectorAll('.client-logo-group .client-logo-set:not([aria-hidden="true"]) .client-logo-card').length,
    clientDuplicates: document.querySelectorAll('.client-logo-group .client-logo-set[aria-hidden="true"] .client-logo-card').length,
    partners: document.querySelectorAll('.partner-logo-grid .client-logo-card').length,
    partnerCarousel: document.querySelectorAll('#partners-category-heading ~ .client-logo-carousel').length,
    links: document.querySelectorAll('.client-logo-groups a').length,
    controls: document.querySelectorAll('.client-logo-group .organisation-carousel-controls button').length,
    pageWidth: document.documentElement.scrollWidth,
    viewport: innerWidth,
  }))()`)
  assert.deepEqual(clientsPage, { clients: 8, clientDuplicates: 8, partners: 2, partnerCarousel: 0, links: 0, controls: 2, pageWidth: 1440, viewport: 1440 })
  assertions += 7

  await navigate('/ar/', 390, 844, true)
  await evaluate("document.querySelector('.home-organisations').scrollIntoView({ block: 'center' }); true")
  const touchBounds = await evaluate(`(() => { const rect = document.querySelector('.home-organisations .client-logo-carousel').getBoundingClientRect(); return { left: rect.left, right: rect.right, y: rect.top + rect.height / 2 }; })()`)
  const touchStart = await carouselOffset('.home-organisations .client-logo-track')
  await client.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: [{ x: touchBounds.right - 30, y: touchBounds.y, radiusX: 4, radiusY: 4, force: 1 }] })
  await client.send('Input.dispatchTouchEvent', { type: 'touchMove', touchPoints: [{ x: touchBounds.left + 35, y: touchBounds.y, radiusX: 4, radiusY: 4, force: 1 }] })
  await client.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] })
  const touchEnd = await carouselOffset('.home-organisations .client-logo-track')
  assert.ok(Math.abs(touchEnd - touchStart) > 100, 'Mobile touch swiping should move the logo track')
  assert.equal(await evaluate("document.querySelectorAll('.home-organisations .organisation-carousel-controls button')[1].textContent"), '←')
  assertions += 2

  await client.send('Emulation.setEmulatedMedia', { features: [{ name: 'prefers-reduced-motion', value: 'reduce' }] })
  await client.send('Page.reload', { ignoreCache: true })
  await waitFor("document.querySelector('#root')?.dataset.clientReady === 'true'")
  if (await evaluate("Boolean(document.querySelector('[data-skip-intro]'))")) await evaluate("document.querySelector('[data-skip-intro]').click(); true")
  await evaluate("document.querySelector('.home-organisations').scrollIntoView({ block: 'center' }); true")
  const reducedStart = await carouselOffset('.home-organisations .client-logo-track')
  await delay(650)
  const reducedEnd = await carouselOffset('.home-organisations .client-logo-track')
  assert.ok(Math.abs(reducedEnd - reducedStart) < .75, 'Reduced motion should disable automatic carousel movement')
  assertions += 1

  for (const [filename, route, width, height, theme, selector] of [
    ['homepage-enhancements-desktop-dark.png', '/en/', 1440, 1080, 'dark', '.company-statistics'],
    ['homepage-enhancements-mobile-ar-dark.png', '/ar/', 390, 844, 'dark', '.company-statistics'],
    ['clients-page-desktop-light.png', '/en/clients/', 1440, 1080, 'light', '.client-logo-groups'],
  ]) {
    await navigate(route, width, height, width < 768, true)
    await setTheme(theme)
    await evaluate(`document.querySelector(${JSON.stringify(selector)}).scrollIntoView({ block: 'start' }); true`)
    await delay(180)
    const screenshot = await client.send('Page.captureScreenshot', { format: 'png', fromSurface: true })
    await writeFile(path.join(outputDirectory, filename), Buffer.from(screenshot.data, 'base64'))
  }

  console.log(`Verified ${assertions} homepage statistics and organisation-carousel assertions across EN/AR, dark/light themes, desktop/mobile, mouse drag, touch swipe, controls, autoplay, pause/resume, static partners, reduced motion, and prerendered HTML.`)
} finally {
  if (client) {
    try { await client.send('Browser.close') } catch { /* Browser may already be closed. */ }
  }
  browser.kill()
  await delay(250)
  await rm(profileDirectory, { recursive: true, force: true, maxRetries: 3, retryDelay: 150 })
}
