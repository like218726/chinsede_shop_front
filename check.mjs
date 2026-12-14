import { chromium } from 'playwright-core'
import assert from 'node:assert/strict'
const browser = await chromium.launch({ channel: 'chrome', headless: true })
try {
  const page = await browser.newPage()
  page.setDefaultTimeout(8000)
  page.on('pageerror', console.error)
  page.on('console', (m) => {
    if (m.type() === 'error') console.error(m.text().slice(0, 180))
  })
  await page.goto('http://127.0.0.1:3210/', {
    waitUntil: 'networkidle',
    timeout: 30000,
  })
  for (const width of [1440, 768, 390]) {
    await page.setViewportSize({ width, height: 1000 })
    await page.evaluate(() => document.fonts.ready)
    await page.screenshot({ path: '/private/tmp/aure' + width + '.png' })
    assert(
      await page.evaluate(
        () => document.documentElement.scrollWidth <= innerWidth,
      ),
    )
  }
  const click = (name) =>
    page.getByRole('button', { name, exact: true }).click()
  assert.equal(await page.locator('#best .collection a').count(), 12)
  await page.locator('.callout .outline').click()
  await Promise.all([
    page.waitForEvent('download'),
    page.locator('.brief .cta').click(),
  ])
  await click('Close')
  await click('Search')
  await page.screenshot({
    path: '/private/tmp/olive-search.png',
    animations: 'disabled',
  })
  await page.locator('dialog input').fill('aqua')
  await click('Save')
  await page.locator('dialog .row a').click()
  await page.screenshot({
    path: '/private/tmp/olive-detail.png',
    animations: 'disabled',
  })
  await page.locator('.actions .cta').click()
  await page.screenshot({
    path: '/private/tmp/olive-cart.png',
    animations: 'disabled',
  })
  await click('Increase')
  await page.getByText(/3,780/).waitFor()
  await Promise.all([
    page.waitForEvent('download'),
    page.getByText('Download inquiry').click(),
  ])
  await page.reload({ waitUntil: 'networkidle' })
  await page.locator('header [aria-label="Shopping bag"]').click()
  await page.getByText(/3,780/).waitFor()
  await click('Decrease')
  await click('Decrease')
  await page.getByText(/bag is empty/).waitFor()
  await click('Close')
  await page.goto('http://127.0.0.1:3210/', { waitUntil: 'networkidle' })
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await page.getByRole('button', { name: 'Open menu' }).click()
  await page
    .locator('dialog')
    .getByText('Body Sculpting', { exact: true })
    .click()
  await page.waitForURL('**/shop/body-sculpting')
  await page
    .locator('select[aria-label="Sort by"]')
    .selectOption({ label: 'Lowest price' })
  assert.equal(await page.locator('.listing article').count(), 3)
  assert.equal(
    await page.locator('.listing article h3').first().innerText(),
    'Contour RF Studio',
  )
  await page.screenshot({
    path: '/private/tmp/olive-catalog.png',
    animations: 'disabled',
  })
  await click('Compare Contour RF Studio')
  await click('Compare Form Duo EMS')
  await click('Compare (2/3)')
  assert.equal(await page.locator('.comparelist>div').count(), 2)
  await click('Close')
  await click('Preview Form Duo EMS')
  await page.screenshot({
    path: '/private/tmp/olive-preview.png',
    animations: 'disabled',
  })
  await page.locator('.preview .cta').click()
  await page.getByText(/3,290/).filter({ visible: true }).last().waitFor()
  await click('Close')
  await page.locator('header .brand').click()
  await page.locator('#planner').scrollIntoViewIfNeeded()
  await click('Light studio')
  await page.locator('.pick').last().click()
  await page.locator('#planner .cta').click()
  assert.equal(await page.locator('dialog .row').count(), 4)
  await click('Close')
  await page.locator('#calculator input[type=range]').first().press('End')
  assert.equal(await page.locator('.estimate h2').innerText(), '$19,200')
  await page.locator('.learning button').nth(1).click()
  await page.locator('.learning input').first().check()
  await page.getByText('1 of 9 tasks complete').waitFor()
  await page.locator('#faq button').last().click()
  await page.locator('#faq>div>div:last-child p').waitFor()
  await click('Back to top')
  await page.waitForFunction(() => scrollY < 5)
  await page.setViewportSize({ width: 1440, height: 940 })
  await page.locator('nav button').first().hover()
  await page.locator('.mega').waitFor()
  await page.mouse.move(600, 400)
  await page.mouse.move(600, 700)
  await page.locator('#included button').first().click()
  await page.waitForURL('**/#academy')
  await page.locator('.stepbuttons .cta').click()
  await page
    .locator('.learning .current')
    .filter({ hasText: 'Organizing aftercare' })
    .waitFor()
  await page.locator('.models button').nth(1).click()
  assert.equal(await page.locator('.calc-body h3').innerText(), 'Form Duo EMS')
  await page.reload({ waitUntil: 'networkidle' })
  await page.evaluate(() => localStorage.removeItem('aurevia'))
  await page.reload({ waitUntil: 'networkidle' })
  for (const width of [1440, 390]) {
    await page.setViewportSize({ width, height: 940 })
    await page.locator('#faq').scrollIntoViewIfNeeded()
    await page.evaluate(() =>
      Promise.all(
        Array.from(document.images).map((img) => {
          img.loading = 'eager'
          return img.decode()
        }),
      ),
    )
    await page.evaluate(() => window.scrollTo({ top: 0, behavior: 'instant' }))
    await page.screenshot({
      path: '/private/tmp/aurefull' + width + '.png',
      fullPage: true,
    })
    assert(
      await page.evaluate(
        () => document.documentElement.scrollWidth <= innerWidth,
      ),
    )
  }
  await click('Watch video')
  const playing = (selector, id) =>
    page.waitForFunction(
      ([selector, id]) => {
        const v = document.querySelector(selector)
        return (
          v &&
          v.currentSrc.endsWith(id + '.mp4') &&
          !v.paused &&
          v.currentTime > 0.1 &&
          v.videoWidth === 1280 &&
          Math.round(v.duration) === { cleanse: 12, wand: 15, light: 7 }[id]
        )
      },
      [selector, id],
    )
  await playing('.film-dialog video', 'cleanse')
  await click('Switch to Glass wand facial')
  await playing('.film-dialog video', 'wand')
  await click('Switch to Red light session')
  await playing('.film-dialog video', 'light')
  await click('Close video')
  await page.locator('#films').scrollIntoViewIfNeeded()
  await click('Play Facial cleansing')
  await playing('#films video', 'cleanse')
  await click('Pause Facial cleansing')
  await click('Play Glass wand facial')
  await playing('.feature video', 'wand')
  await click('Play Red light session')
  await playing('.feature:has(video[src*=light]) video', 'light')
  await page
    .locator('#films')
    .screenshot({ path: '/private/tmp/aurevia-film-mobile.png' })
  await page.locator('#guide').scrollIntoViewIfNeeded()
  await page.waitForFunction(() =>
    Array.from(document.querySelectorAll('main video')).every((v) => v.paused),
  )
  await click('Buying wholesale')
  await Promise.all([
    page.waitForEvent('download'),
    page.locator('#guide .cta').click(),
  ])
  await page.setViewportSize({ width: 1440, height: 950 })
  await page.emulateMedia({ reducedMotion: 'no-preference' })
  await page.goto('http://127.0.0.1:3210/#films', { waitUntil: 'networkidle' })
  await page.reload({ waitUntil: 'networkidle' })
  await page.locator('#films').scrollIntoViewIfNeeded()
  await playing('#films video', 'cleanse')
  await page
    .locator('#films')
    .screenshot({ path: '/private/tmp/aurevia-film-desktop.png' })
  await click('Expand Facial cleansing')
  await playing('.film-dialog video', 'cleanse')
  await page.keyboard.press('Escape')
  await page.locator('#films .overlay a').click()
  await page.waitForURL('**/videos')
  await click('Watch Glass wand facial')
  await playing('.film-dialog video', 'wand')
  await page.locator('.film-footer a').click()
  await page.waitForURL('**/#planner')
  await page.goto('http://127.0.0.1:3210/products/halo-led', {
    waitUntil: 'networkidle',
  })
  assert.equal(await page.locator('.product-media button').count(), 0)
  console.log('PASS')
} finally {
  await browser.close()
}
