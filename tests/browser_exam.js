// Browser regression tests for the server-graded exam (Codex technical review TECH-01/05/06/08/09/10/12/22).
// Runs Chromium (Playwright) with a fake camera against tools/dev_server.js on a DISPOSABLE
// local database: it imports a synthetic 3-question test as M01 (no real keys).
//   LMS_TEST_DB_URL=postgres://postgres:pg@localhost/lms_test ADMIN_PASSWORD=... SESSION_SECRET=... node tests/browser_exam.js
// Skipped without LMS_TEST_DB_URL or Playwright.
'use strict';
const { spawn } = require('child_process');
const path = require('path');

const url = process.env.LMS_TEST_DB_URL;
let chromium;
try { ({ chromium } = require('playwright')); } catch (e) { /* optional */ }
if (!url || !chromium) { console.log('browser_exam: LMS_TEST_DB_URL or playwright missing, skipped'); process.exit(0); }
if (!/@(localhost|127\.0\.0\.1)(:\d+)?\//.test(url)) { console.error('browser_exam: refuses a non-local database'); process.exit(1); }
Object.assign(process.env, { DATABASE_URL: url, DB_DRIVER: 'pg' });

const ROOT = path.resolve(__dirname, '..');
const PORT = 32411;
const BASE = `http://127.0.0.1:${PORT}`;
const db = require('../api/_lib/db.js');
const exam = require('../api/_lib/exam.js');
const { importOne } = require('../api/_lib/importer.js');

let failed = 0;
const ok = (c, m) => { if (c) console.log('ok  ', m); else { failed++; console.error('FAIL', m); } };
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const MOD = 'M01';
const items = [1, 2, 3].map((n) => ({ id: `${MOD}-SYN-${n}`, type: 'numeric', points: 1, prompt: `Sintetik savol ${n}: ${n} + ${n} = ?`, key: { answer: String(2 * n) } }));

async function setup() {
  await require('../api/_lib/schema.js').migrate();
  await importOne({ module: MOD, items, settings: { attempts: 5, time_limit_min: 30, pass_percent: 50, proctoring: { fullscreen: false, webcam: 'required', away_autosubmit_s: 0, max_violations: 0 } } }, 'logic');
  await db.query('UPDATE exam_settings SET is_open = true, access_code = NULL WHERE module_id = $1', [MOD]);
}

async function startExam(page, sid) {
  await page.goto(`${BASE}/lms/#/m/${MOD}/test`);
  await page.fill('input[placeholder="Familiya Ism"]', 'Brauzer Sinov');
  await page.fill('input[placeholder="Guruh"]', 'TEST-1');
  await page.fill('input[placeholder="Talaba ID"]', sid);
  await page.check('.proctor-intro input[type=checkbox]');
  await page.click('text=Kamerani yoqish va testni boshlash');
  await page.waitForSelector('.exam-item', { timeout: 20000 });
}
const card = (page, n) => page.locator('.card.ex').nth(n);

(async () => {
  await setup();
  const server = spawn(process.execPath, ['tools/dev_server.js', String(PORT)], { cwd: ROOT, env: process.env, stdio: 'ignore' });
  await sleep(800);
  const browser = await chromium.launch({ args: ['--use-fake-device-for-media-stream', '--use-fake-ui-for-media-stream'] });
  try {
    // ------------------------------------------------------------ TECH-01/13: report survives jsonb
    {
      const ctx = await browser.newContext({ permissions: ['camera'] });
      const page = await ctx.newPage();
      await page.goto(`${BASE}/lms/`);
      await page.waitForFunction(() => window.Proctor);
      const make = (legacy) => page.evaluate(async (legacy) => {
        localStorage.clear();
        const box = document.createElement('div'); document.body.append(box);
        const resume = legacy ? { id: 'legacy1', module: 'M01', attempt: 1, student: { name: 'A', group: 'G', id: 'X' }, started_at: new Date().toISOString(), t0: Date.now(),
          config: Proctor.config({ proctoring: { fullscreen: false, webcam: 'optional' } }), events: [], answers: {}, order: null, snapshots: 0, chain: { algo: 'SHA-256', genesis: null } } : null;
        const s = await Proctor.start({ module: 'M01', attempt: 1, student: { name: 'Ali Valiyev', group: 'G-1', id: 'X1' }, config: Proctor.config({ proctoring: { fullscreen: false, webcam: 'optional' } }), mediaBox: box, resume });
        await new Promise((r) => setTimeout(r, 1800)); // reference photo (with a picture)
        s.log('split_screen', { window: '800x600', screen: '1920x1080' });
        s.log('focus_back', { away_s: 3 });
        s.log('no_face', null, true); // with a picture
        return s.finish('submit', { answered: 2, items: 3, graded_by: 'server' });
      }, legacy);
      for (const legacy of [false, true]) {
        const rep = await make(legacy);
        const fresh = await page.evaluate((r) => Proctor.verify(r), rep);
        const back = (await db.one('SELECT $1::jsonb AS r', [JSON.stringify(rep)])).r;
        const rt = await page.evaluate((r) => Proctor.verify(r), back);
        const label = legacy ? 'format 1 (old)' : 'format 2';
        ok(fresh.ok, `${label}: fresh report verifies`);
        ok(rt.ok, `${label}: report read back from PostgreSQL jsonb verifies (${JSON.stringify(rt)})`);
        const snaps = rep.events.filter((e) => e.snapshot).length;
        const shrunk = exam.shrinkReport(back, 10);
        const sv = await page.evaluate((r) => Proctor.verify(r), shrunk);
        ok(snaps > 0 && sv.ok, `${label}: still verifies after the server drops its ${snaps} picture(s)`);
        const tampered = JSON.parse(JSON.stringify(back)); tampered.events.find((e) => e.type === 'focus_back').data.away_s = 0;
        ok(!(await page.evaluate((r) => Proctor.verify(r), tampered)).ok, `${label}: an edited event is still detected`);
      }
      await ctx.close();
    }

    // ------------------------------------------------------------ TECH-08/09/10: dirty mark, restore, timer
    {
      const ctx = await browser.newContext({ permissions: ['camera'] });
      // camera takes 3 s to start: the timer must not gain those seconds (TECH-10)
      await ctx.addInitScript(() => {
        const real = navigator.mediaDevices.getUserMedia.bind(navigator.mediaDevices);
        navigator.mediaDevices.getUserMedia = async (c) => { if (sessionStorage.getItem('deny')) throw new DOMException('denied', 'NotAllowedError'); await new Promise((r) => setTimeout(r, 3000)); return real(c); };
      });
      const page = await ctx.newPage();
      await startExam(page, 'B1');
      const shown = await page.textContent('.timer');
      const mark = await page.$eval('.proctor-mark', (m) => ({ bg: decodeURIComponent(m.style.backgroundImage), pe: getComputedStyle(m).pointerEvents, h: m.offsetHeight, sheet: m.parentElement.offsetHeight }));
      ok(/Brauzer Sinov/.test(mark.bg) && /ID B1/.test(mark.bg) && mark.pe === 'none' && mark.h === mark.sheet, 'the name and ID cover all questions and do not catch clicks');
      const row = await db.one("SELECT extract(epoch FROM deadline_at - now())::int AS left FROM attempts WHERE student_id = 'B1' AND finished_at IS NULL");
      const [mm, ss] = shown.replace(/[^\d:]/g, '').split(':').map(Number);
      ok(Math.abs(mm * 60 + ss - row.left) <= 2, `timer ${shown} matches the server's remaining ${row.left}s`);

      const ids = await page.$$eval('.card.ex', (cs) => cs.map((c) => c.id));
      const answerFor = (id) => String(2 * Number(id.split('-').pop()));
      await card(page, 0).locator('input').fill('0xC');
      await card(page, 0).locator('text=Javobni saqlash').click();
      await page.waitForSelector('.card.ex .feedback.warn');
      ok(/Javob saqlanmadi/.test(await card(page, 0).textContent()) && !(await card(page, 0).evaluate((c) => c.classList.contains('saved'))), 'unreadable number: "not saved" with the reason, not "saved"');
      await card(page, 0).locator('input').fill(answerFor(ids[0]));
      await card(page, 0).locator('text=Javobni saqlash').click();
      await page.waitForSelector('.card.ex.saved');
      await card(page, 0).locator('input').fill('999');
      await sleep(100);
      ok(await card(page, 0).evaluate((c) => c.classList.contains('dirty') && !c.classList.contains('saved')), 'editing a saved answer shows "not saved"');
      await card(page, 0).locator('input').fill(answerFor(ids[0]));
      await sleep(100);
      ok(await card(page, 0).evaluate((c) => c.classList.contains('saved') && !c.classList.contains('dirty')), 'typing the saved value back clears the mark');
      await card(page, 0).locator('input').fill('999');
      await page.click('text=Testni topshirish');
      ok(/saqlanmagan/.test(await page.textContent('.actions + .actions, body')), 'submit confirmation warns about the unsaved change');
      await page.click('text=Bekor qilish');
      await card(page, 0).locator('input').fill(answerFor(ids[0]));

      await page.reload();
      await page.waitForSelector('.exam-item', { timeout: 20000 });
      ok((await card(page, 0).locator('input').inputValue()) === answerFor(ids[0]), 'after reload the saved answer is back in its field');
      ok(await card(page, 0).evaluate((c) => c.classList.contains('saved')), 'and it is marked as saved');

      // ---------------------------------------------------------- TECH-05: camera refused on resume
      await page.evaluate(() => sessionStorage.setItem('deny', '1'));
      await page.reload();
      await page.waitForSelector('text=Qayta urinish', { timeout: 15000 });
      ok(/Qolgan vaqt/.test(await page.textContent('main, body')), 'camera refused after reload: reason, time left and a retry button are shown');
      await page.evaluate(() => sessionStorage.removeItem('deny'));
      await page.click('text=Qayta urinish');
      await page.waitForSelector('.exam-item', { timeout: 20000 });
      ok(true, 'retry continues the same attempt');

      // ---------------------------------------------------------- TECH-06/17: 413 and a lost connection
      let calls = 0;
      await page.route('**/api/exam?action=submit', async (route) => {
        calls++;
        if (calls === 1) return route.fulfill({ status: 413, contentType: 'application/json', body: '{"error":"too large"}' });
        if (calls === 2) return route.abort('failed');
        return route.continue();
      });
      await page.click('text=Testni topshirish');
      await page.click('text=Ha, topshiraman');
      await sleep(1500);
      const unsent = await page.evaluate(() => localStorage.getItem('tiu-exam-unsent-M01'));
      ok(!!unsent, 'an unconfirmed report is kept in the browser');
      await page.unroute('**/api/exam?action=submit');
      // the page is reloaded while the report is still unsent: it is sent on the next visit
      await page.reload();
      await page.waitForSelector('text=Test yakunlandi', { timeout: 30000 });
      const done = await db.one("SELECT finished_at, proctor_report IS NOT NULL AS rep, score FROM attempts WHERE student_id = 'B1' ORDER BY attempt_no DESC LIMIT 1");
      ok(done.finished_at && done.rep && Number(done.score) === 1, `report delivered after reload (score ${done.score})`);
      const left = await page.evaluate(() => [localStorage.getItem('tiu-exam-unsent-M01'), localStorage.getItem('tiu-proctor-reports-v1')]);
      ok(!left[0] && !(left[1] && left[1].includes('"graded_by":"server"')), 'nothing of the server-graded report is left in the browser');
      await ctx.close();
    }

    // ------------------------------------------------------------ phone and gaze: worker -> events -> report
    // (the models themselves are replaced by a scripted worker; the decisions are in proctor_vision_test.js)
    {
      const ctx = await browser.newContext({ permissions: ['camera'] });
      const page = await ctx.newPage();
      let script = '';
      await page.route('**/proctor-worker.js', (r) => r.fulfill({ contentType: 'text/javascript', body: script }));
      const run = async (body) => {
        script = body;
        await page.goto(`${BASE}/lms/`);
        await page.reload();
        await page.waitForFunction(() => window.Proctor);
        return page.evaluate(async () => {
          localStorage.clear();
          const box = document.createElement('div'); document.body.append(box);
          const cfg = Proctor.config({ proctoring: { fullscreen: false, webcam: 'optional', face_check_interval_s: 0.2, look_down_s: 1 } });
          const s = await Proctor.start({ module: 'M01', attempt: 1, student: { name: 'A', group: 'G', id: 'X' }, config: cfg, mediaBox: box });
          await new Promise((r) => setTimeout(r, 7000));
          const v = s.violations();
          const rep = await s.finish('submit', {});
          return { rep, v, ok: (await Proctor.verify(rep)).ok };
        });
      };
      const { rep, v, ok: valid } = await run(`let n = 0; onmessage = (e) => { if (e.data.init) return postMessage({ ready: true }); e.data.frame.close(); n++;
        postMessage({ result: { ms: 5, faces: 1, phone: { score: n >= 3 && n <= 5 ? 0.7 : 0, box: [0.4, 0.4, 0.2, 0.3] }, pose: { yaw: 0, pitch: n > 10 ? -40 : 0, eye_down: 0, eye_side: 0 } } }); };`);
      const of = (t) => rep.events.filter((e) => e.type === t);
      ok(of('phone').length === 1 && /^data:image\/jpeg/.test(of('phone')[0].snapshot || ''), 'phone in the frame: one event with a picture');
      ok(of('look_down').length === 1 && of('look_down')[0].snapshot && of('look_back').length === 1 && of('look_back')[0].data.ended, 'long look down: recorded with a picture, and closed when the test ends');
      ok(v === rep.events.filter((e) => ['phone', 'no_face', 'camera_dark', 'multi_face'].includes(e.type)).length && valid, 'only the phone counts as a violation; the report verifies');
      const bad = await run('throw new Error("boom")');
      ok(bad.rep.events.filter((e) => e.type === 'detector_off').length === 1 && bad.ok, 'worker that cannot start: the test goes on, "detector_off" is recorded');
      await ctx.close();
    }

    // ------------------------------------------------------------ TECH-22: back button out of full view
    {
      const page = await browser.newPage();
      await page.goto(`${BASE}/lms/#/m/M01`);
      await page.waitForSelector('a[href*="/l/"]');
      await page.click('a[href*="/l/"] >> nth=0');
      await page.waitForSelector('.slv');
      await page.click('text=Kattalashtirish');
      ok((await page.evaluate(() => document.body.style.overflow)) === 'hidden', 'full view locks page scrolling');
      await page.goBack();
      await sleep(500);
      ok((await page.evaluate(() => document.body.style.overflow)) === '', 'back button restores page scrolling');
      await page.close();
    }
  } finally {
    await browser.close();
    server.kill();
    await db.end();
  }
  if (failed) { console.error(`browser_exam: ${failed} failed`); process.exit(1); }
  console.log('browser_exam passed');
})().catch((e) => { console.error(e); process.exit(1); });
