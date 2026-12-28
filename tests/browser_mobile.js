// The student site and the exam in phone browsers (Playwright Chromium in phone mode, fake camera,
// tools/dev_server.js on a DISPOSABLE local database with a synthetic test, no real keys).
// An iPhone is imitated by removing the full-screen API and using its user agent and window sizes:
// this is not real Safari, so the camera itself still needs a check on a device.
//   LMS_TEST_DB_URL=postgres://postgres:pg@localhost/lms_test node tests/browser_mobile.js
'use strict';
const { spawn } = require('child_process');
const path = require('path');

const url = process.env.LMS_TEST_DB_URL;
let chromium, devices;
try { ({ chromium, devices } = require('playwright')); } catch (e) { /* optional */ }
if (!url || !chromium) { console.log('browser_mobile: LMS_TEST_DB_URL or playwright missing, skipped'); process.exit(0); }
if (!/@(localhost|127\.0\.0\.1)(:\d+)?\//.test(url)) { console.error('browser_mobile: refuses a non-local database'); process.exit(1); }
Object.assign(process.env, { DATABASE_URL: url, DB_DRIVER: 'pg', STUDENT_LOGIN_REQUIRED: '0' });

const ROOT = path.resolve(__dirname, '..');
const PORT = 32412;
const BASE = `http://127.0.0.1:${PORT}`;
const db = require('../api/_lib/db.js');
const { importOne } = require('../api/_lib/importer.js');

let failed = 0;
const ok = (c, m) => { if (c) console.log('ok  ', m); else { failed++; console.error('FAIL', m); } };
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const MOD = 'M01';
const items = [
  { id: 'M01-SYN-1', type: 'numeric', points: 1, prompt: '$2 - 7 = ?$', key: { answer: '-5' } },
  { id: 'M01-SYN-2', type: 'formula_input', points: 1, prompt: 'Uzun formula: $(p \\to q) \\land (q \\to r) \\land (r \\to s) \\land (s \\to t) \\equiv ?$', key: { answer: 'p -> q', match: 'equivalent', variables: ['p', 'q'], column: ['T', 'F', 'T', 'T'] } },
];

async function startExam(page, sid) {
  await page.goto(`${BASE}/lms/#/m/${MOD}/test`);
  await page.fill('input[placeholder="Familiya Ism"]', 'Telefon Sinov');
  await page.fill('input[placeholder="Guruh"]', 'TEST-1');
  await page.fill('input[placeholder="Talaba ID"]', sid);
  await page.check('.proctor-intro input[type=checkbox]');
  await page.tap('text=Kamerani yoqish va testni boshlash');
  await page.waitForSelector('.exam-item', { timeout: 20000, state: 'attached' });
}
const events = (page) => page.evaluate(() => JSON.parse(localStorage.getItem('tiu-proctor-active-v1')).events);
const types = async (page) => (await events(page)).map((e) => e.type);
const covered = (page) => page.evaluate(() => document.querySelector('.proctor-cover').classList.contains('on'));
const fits = (page) => page.evaluate(() => document.documentElement.scrollWidth <= document.documentElement.clientWidth + 1);
// Playwright cannot send a tab to the background, so visibility is switched by hand
const setHidden = (page, on) => page.evaluate((on) => {
  Object.defineProperty(document, 'hidden', { configurable: true, get: () => on });
  document.dispatchEvent(new Event('visibilitychange'));
}, on);

(async () => {
  await require('../api/_lib/schema.js').migrate();
  await importOne({ module: MOD, items, settings: { attempts: 20, time_limit_min: 30, pass_percent: 50, proctoring: { max_violations: 0 } } }, 'logic');
  await db.query('UPDATE exam_settings SET is_open = true, access_code = NULL WHERE module_id = $1', [MOD]);
  const server = spawn(process.execPath, ['tools/dev_server.js', String(PORT)], { cwd: ROOT, env: process.env, stdio: 'ignore' });
  await sleep(800);
  const browser = await chromium.launch({ args: ['--use-fake-device-for-media-stream', '--use-fake-ui-for-media-stream'] });
  const phone = async (name, init) => {
    const d = Object.assign({}, devices[name]); delete d.defaultBrowserType;
    const ctx = await browser.newContext(Object.assign(d, { permissions: ['camera'] }));
    if (init) await ctx.addInitScript(init);
    return ctx;
  };
  const noFullscreen = () => { delete Element.prototype.requestFullscreen; delete Element.prototype.webkitRequestFullscreen; Object.defineProperty(document, 'fullscreenEnabled', { get: () => undefined }); };
  try {
    // ------------------------------------------------------------ iPhone: no full screen
    {
      const ctx = await phone('iPhone 13', noFullscreen);
      const page = await ctx.newPage();
      await startExam(page, 'IP1');
      await sleep(5000); // past two window-size checks
      ok(!(await covered(page)), 'iPhone: questions are visible although full screen is not available');
      let t = await types(page);
      ok(t.includes('fullscreen_unsupported'), 'iPhone: the missing full screen is recorded for the teacher');
      ok(!t.some((x) => ['split_screen', 'devtools', 'focus_lost', 'camera_off', 'tab_hidden'].includes(x)), `iPhone: no false violations (${t.join(', ')})`);
      ok(await fits(page), 'iPhone: the exam fits the screen width');

      const input = page.locator('.exam-item input[inputmode=decimal]');
      await input.tap();
      await page.locator('.exam-item .touch-keys button').first().tap();
      await page.keyboard.type('5');
      ok(/^[−-]5$/.test(await input.inputValue()), 'a negative number can be typed with the minus button');
      await page.locator('.card.ex', { has: page.locator('input[inputmode=decimal]') }).locator('text=Javobni saqlash').tap();
      await page.waitForSelector('.card.ex.saved');
      ok(true, 'and the server accepts it');

      // turned on its side: iOS keeps reporting the portrait screen
      await page.evaluate(() => { document.activeElement.blur(); for (const [k, v] of [['outerWidth', 844], ['outerHeight', 390]]) Object.defineProperty(window, k, { configurable: true, get: () => v }); });
      await page.setViewportSize({ width: 844, height: 340 });
      await sleep(4500);
      t = await types(page);
      ok(!t.includes('split_screen') && !t.includes('devtools'), 'turning the phone is not a violation');
      await page.evaluate(() => { for (const [k, v] of [['outerWidth', 390], ['outerHeight', 400]]) Object.defineProperty(window, k, { configurable: true, get: () => v }); });
      await sleep(4500);
      ok((await types(page)).includes('split_screen'), 'half a screen (split view) still is');

      // another app: the phone stops the camera; it must come back and count once
      await setHidden(page, true);
      await page.evaluate(() => { const tr = document.querySelector('video.proctor-cam').srcObject.getVideoTracks()[0]; tr.stop(); tr.dispatchEvent(new Event('ended')); });
      await sleep(300);
      await setHidden(page, false);
      await sleep(1500);
      const live = await page.evaluate(() => { const v = document.querySelector('video.proctor-cam'); return !v.paused && v.srcObject.getVideoTracks()[0].readyState; });
      t = await types(page);
      ok(live === 'live', 'after switching apps the camera is running again');
      ok(t.filter((x) => x === 'tab_hidden').length === 1 && !t.includes('camera_off'), 'switching apps is recorded once, not also as a camera fault');
      // timers are frozen in the background: a long absence is noticed on return
      await setHidden(page, true);
      await page.evaluate(() => { const real = Date.now; Date.now = () => real() + 95000; });
      await setHidden(page, false);
      await page.waitForSelector('text=Test yakunlandi', { timeout: 20000 });
      ok(/uzoq vaqt/.test(await page.textContent('main')), 'an absence over the limit ends the test on return');
      await ctx.close();
    }

    // ------------------------------------------------------------ Android: full screen is required
    {
      const ctx = await phone('Pixel 7');
      const page = await ctx.newPage();
      await startExam(page, 'AN1');
      await sleep(700);
      ok(await covered(page), 'Android: questions are hidden until full screen is on');
      await page.tap('text=To\'liq ekranga o\'tish');
      await sleep(900);
      ok(!(await covered(page)) && (await types(page)).includes('fullscreen_enter'), 'Android: one tap opens full screen and the questions');
      await page.evaluate(() => document.exitFullscreen());
      const left = await page.waitForFunction(() => document.querySelector('.proctor-cover').classList.contains('on')
        && JSON.parse(localStorage.getItem('tiu-proctor-active-v1')).events.some((e) => e.type === 'fullscreen_exit'), null, { timeout: 10000 }).catch(() => null);
      ok(!!left, 'Android: leaving full screen is still a violation');
      await ctx.close();
    }
    // an in-app browser that offers full screen and refuses it
    {
      const ctx = await phone('Pixel 7', () => { Element.prototype.requestFullscreen = () => Promise.reject(new TypeError('refused')); });
      const page = await ctx.newPage();
      await startExam(page, 'AN2');
      await sleep(700);
      await page.tap('text=To\'liq ekranga o\'tish'); await sleep(200);
      ok(await covered(page), 'refused once: the cover stays');
      await page.tap('text=To\'liq ekranga o\'tish'); await sleep(800);
      ok(!(await covered(page)) && (await types(page)).includes('fullscreen_unsupported'), 'refused twice on a phone: the student is let in and it is recorded');
      await ctx.close();
    }
    // no camera API at all (e.g. a link opened inside another app)
    {
      const ctx = await phone('iPhone 13', () => { Object.defineProperty(navigator, 'mediaDevices', { get: () => undefined }); });
      const page = await ctx.newPage();
      await startExam(page, 'IP2').catch(() => {});
      ok(/Safari \(iPhone\)/.test(await page.textContent('main')), 'without a camera API the student is told to open Chrome or Safari');
      await ctx.close();
    }

    // ------------------------------------------------------------ pages fit a small phone
    {
      const ctx = await browser.newContext({ viewport: { width: 360, height: 740 }, isMobile: true, hasTouch: true });
      const page = await ctx.newPage();
      // the widest content of the course: long tables, formulas, code, a matrix exercise, a chart
      for (const p of ['', 'm/M01', 'm/M01/review', 'm/M03/l/M03-ML-05', 'm/M05/l/M05-ML-17', 'm/M08/l/M08-ML-13', 'm/M11/formulas', 'm/M12/lecture', 'm/M13/l/M13-ML-09', 'm/M14/l/M14-ML-06', 'm/M15/l/M15-ML-18']) {
        await page.goto(`${BASE}/lms/#/${p}`);
        await page.waitForFunction(() => !document.querySelector('.loading-page'));
        await sleep(250);
        ok(await fits(page), `360 px: #/${p} has no sideways scrolling`);
      }
      await ctx.close();
    }
  } finally {
    await browser.close();
    server.kill();
    await db.end();
  }
  if (failed) { console.error(`browser_mobile: ${failed} failed`); process.exit(1); }
  console.log('browser_mobile passed');
})().catch((e) => { console.error(e); process.exit(1); });
