/* Teacher / admin panel: attach a video to every micro-lesson slot, open and
 * close thematic control, read results and proctoring reports.
 * Talks to /api/admin (cookie session) and /api/upload (Vercel Blob tokens).
 */
(function () {
  'use strict';
  const app = document.getElementById('app');
  const CONTENT = '../content/modules';
  const h = (tag, attrs = {}, ...kids) => {
    const e = document.createElement(tag);
    for (const [k, v] of Object.entries(attrs || {})) {
      if (k === 'class') e.className = v;
      else if (k.startsWith('on')) e.addEventListener(k.slice(2), v);
      else if (v !== null && v !== undefined && v !== false) e.setAttribute(k, v);
    }
    for (const kid of kids.flat()) if (kid !== null && kid !== undefined) e.append(kid.nodeType ? kid : document.createTextNode(String(kid)));
    return e;
  };
  async function api(action, body, q = '') {
    const r = await fetch(`/api/admin?action=${action}${q}`, body ? { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) } : {});
    const j = await r.json().catch(() => ({ error: `HTTP ${r.status}` }));
    if (r.status === 401 && action !== 'login') { login(); throw new Error(j.error); }
    if (!r.ok) throw new Error(j.error || `HTTP ${r.status}`);
    return j;
  }
  const getJSON = async (u) => { const r = await fetch(u); if (!r.ok) throw new Error(`${u}: ${r.status}`); return r.json(); };
  const fmt = (t) => (t ? new Date(t).toLocaleString('uz-UZ', { dateStyle: 'short', timeStyle: 'short' }) : '—');
  const mb = (n) => (n ? (n / 1048576).toFixed(1) + ' MB' : '');
  let me = { admin: false, blob: false };
  let index = null;
  const blobDiag = () => { const d = me.blob_env || {}; return ['BLOB_STORE_ID', 'BLOB_READ_WRITE_TOKEN', 'BLOB_WEBHOOK_PUBLIC_KEY'].map((k) => k + (d[k] ? ' bor' : ' yo\'q')).join(', '); };

  // ------------------------------------------------------------ login
  function login(err) {
    document.getElementById('logout').style.display = 'none';
    const pw = h('input', { type: 'password', placeholder: 'Parol', autocomplete: 'current-password' });
    const msg = h('div', { class: 'feedback' + (err ? ' bad' : '') }, err || '');
    const go = async () => {
      try { await api('login', { password: pw.value }); await boot(); } catch (e) { msg.className = 'feedback bad'; msg.textContent = e.message; }
    };
    pw.addEventListener('keydown', (e) => { if (e.key === 'Enter') go(); });
    app.replaceChildren(h('div', { class: 'card', style: 'max-width:420px;margin:40px auto' }, h('h2', {}, 'O\'qituvchi paneli'), h('div', { class: 'row' }, pw, h('button', { type: 'button', onclick: go }, 'Kirish')), msg));
    pw.focus();
  }

  // ------------------------------------------------------------ shell
  let tab = 'videos', mod = 'M01';
  async function boot() {
    try { me = await api('me'); } catch (e) { app.replaceChildren(h('div', { class: 'card msg bad' }, 'Server bilan aloqa yo\'q: ' + e.message)); return; }
    if (!me.admin) return login();
    document.getElementById('logout').style.display = '';
    index = index || await getJSON(`${CONTENT}/index.json`);
    draw();
  }
  document.getElementById('logout').onclick = async (e) => { e.preventDefault(); await api('logout', {}); login(); };

  function draw() {
    const tabs = h('div', { class: 'tabs' }, [['videos', 'Videolar'], ['exams', 'Testlar'], ['results', 'Natijalar'], ['students', 'Talabalar'], ['qa', 'Sifat hisoboti']].map(([k, t]) =>
      h('button', { type: 'button', class: tab === k ? 'on' : '', onclick: () => { tab = k; draw(); } }, t)));
    const sel = h('select', { onchange: () => { mod = sel.value; draw(); } }, index.modules.map((m) => h('option', { value: m.id, selected: m.id === mod ? '' : null }, `${m.id} · ${m.week}-hafta: ${m.title}`)));
    const body = h('div');
    app.replaceChildren(...[h('h1', {}, 'O\'qituvchi paneli'), tabs, tab === 'exams' || tab === 'students' ? null : h('div', { class: 'row' }, 'Modul: ', sel), body].filter(Boolean));
    ({ videos: drawVideos, exams: drawExams, results: drawResults, students: drawStudents, qa: drawQA })[tab](body).catch((e) => body.replaceChildren(h('div', { class: 'card msg bad' }, e.message)));
  }

  // ------------------------------------------------------------ videos
  async function drawVideos(box) {
    box.replaceChildren(h('p', { class: 'muted' }, 'Yuklanmoqda…'));
    const d = `${CONTENT}/${mod}`;
    const [segs, lessons, module, saved] = await Promise.all([getJSON(`${d}/video_segments.json`), getJSON(`${d}/micro_lessons.json`), getJSON(`${d}/module.json`), api('videos', null, `&module=${mod}`)]);
    const byVid = Object.fromEntries(saved.videos.map((v) => [v.video_id, v]));
    const lessonOf = Object.fromEntries(lessons.lessons.map((l) => [l.id, l]));
    const slots = segs.segments.map((s) => ({ video_id: s.video_id, label: lessonOf[s.lesson_id] ? `${lessonOf[s.lesson_id].order}. ${lessonOf[s.lesson_id].title}` : s.segment_id, lesson: s.lesson_id }));
    const full = segs.full ? segs.full.video_id : (module.end_of_module || {}).full_video;
    if (full) slots.push({ video_id: full, label: 'To\'liq asl video (modul yakuni)' });
    const done = slots.filter((s) => byVid[s.video_id]).length;
    box.replaceChildren(
      h('div', { class: 'note' }, h('b', {}, `${done} / ${slots.length}`), ' ta video biriktirilgan. ',
        me.blob ? 'Faylni to\'g\'ridan-to\'g\'ri yuklashingiz (Vercel Blob) yoki tayyor havola (YouTube “Ro\'yxatga kiritilmagan”, boshqa https mp4) qo\'yishingiz mumkin.' : 'Vercel Blob serverda topilmadi (' + blobDiag() + '): hozircha faqat havola qo\'yish mumkin. Fayl yuklash uchun Blob store o\'zgaruvchilari Production muhitida bo\'lishi va loyiha qayta deploy qilinishi kerak.'),
      h('div', { class: 'card' }, slots.map((s) => slot(s, byVid[s.video_id]))));
  }

  function slot(s, v) {
    const url = h('input', { type: 'url', placeholder: 'https://youtu.be/… yoki https://…/video.mp4', value: v ? v.url : '' });
    const file = h('input', { type: 'file', accept: 'video/mp4,video/webm,video/quicktime', style: 'display:none' });
    const bar = h('div', { class: 'prog', style: 'display:none' }, h('div'));
    const msg = h('div', { class: 'small' });
    const status = h('div', { class: 'small ' + (v ? 'ok' : 'muted') }, v ? `✓ ${v.kind}${v.size_bytes ? ' · ' + mb(v.size_bytes) : ''} · ${fmt(v.updated_at)}` : 'video yo\'q');
    const save = async (u, extra = {}) => {
      msg.className = 'small muted'; msg.textContent = 'Saqlanmoqda…';
      try {
        const r = await api('video', Object.assign({ module: mod, video_id: s.video_id, url: u, title: s.label }, extra));
        v = r.video; url.value = v.url;
        status.className = 'small ok'; status.textContent = `✓ ${v.kind}${v.size_bytes ? ' · ' + mb(v.size_bytes) : ''} · ${fmt(v.updated_at)}`;
        msg.textContent = 'Saqlandi.';
      } catch (e) { msg.className = 'small bad'; msg.textContent = e.message; }
    };
    file.onchange = async () => {
      const f = file.files[0];
      if (!f) return;
      bar.style.display = ''; msg.className = 'small muted'; msg.textContent = `${f.name} yuklanmoqda (${mb(f.size)})…`;
      try {
        const ext = (f.name.match(/\.\w+$/) || ['.mp4'])[0].toLowerCase();
        // new Blob stores (BLOB_STORE_ID) use presigned uploads, older ones a client token;
        // a private store refuses public blobs, so retry as private (students then get signed links)
        const fn = me.blob === 'oidc' ? VercelBlobClient.uploadPresigned : VercelBlobClient.upload;
        const go = (access) => fn(`videos/${mod}/${s.video_id}${ext}`, f, {
          access, handleUploadUrl: '/api/upload', multipart: f.size > 50 * 1048576, contentType: f.type || 'video/mp4',
          onUploadProgress: (p) => { bar.firstChild.style.width = Math.round(p.percentage) + '%'; },
        });
        let blob;
        try { blob = await go('public'); } catch (e) {
          if (!/private|access/i.test(e.message)) throw e;
          bar.firstChild.style.width = '0'; blob = await go('private');
        }
        await save(blob.url, { blob_path: blob.pathname, size_bytes: f.size });
      } catch (e) { msg.className = 'small bad'; msg.textContent = 'Yuklashda xato: ' + e.message; }
      bar.style.display = 'none'; file.value = '';
    };
    const del = async () => {
      if (!v) return;
      // blob and blob-private: the stored file can be removed too (TECH-14)
      const alsoFile = /^blob/.test(v.kind) && confirm('Faylni Blob omboridan ham o\'chiraymi? (Bekor qilish — faqat darsdan uziladi)');
      msg.className = 'small';
      try {
        const r = await api('video_delete', { module: mod, video_id: s.video_id, delete_file: alsoFile });
        v = null; url.value = ''; status.className = 'small muted'; status.textContent = 'video yo\'q';
        msg.textContent = r.file === 'deleted' ? 'Darsdan uzildi va fayl Blob omboridan o\'chirildi.' : r.file === 'kept' ? 'Darsdan uzildi. Fayl Blob omborida qoldi.' : 'Darsdan uzildi.';
      } catch (e) { msg.className = 'small bad'; msg.textContent = e.message; }
    };
    return h('div', { class: 'slot' },
      h('div', {}, h('b', {}, s.video_id), status),
      h('div', {}, h('div', { class: 'small' }, s.label), url, bar, msg),
      h('div', { class: 'row' },
        h('button', { type: 'button', onclick: () => url.value.trim() && save(url.value.trim()) }, 'Havolani saqlash'),
        h('button', { type: 'button', class: 'secondary', onclick: () => {
          if (me.blob) return file.click();
          msg.className = 'small bad';
          msg.textContent = 'Fayl yuklash o\'chiq: serverda Vercel Blob topilmadi (' + blobDiag() + '). Vercel → Settings → Environment Variables da BLOB_STORE_ID “Production” uchun belgilanganini tekshiring, so\'ng Deployments → Redeploy qiling.';
        } }, 'Fayl yuklash'), file,
        v ? h('a', { href: v.url, target: '_blank', rel: 'noopener', class: 'small' }, 'ko\'rish') : null,
        h('button', { type: 'button', class: 'secondary', onclick: del }, 'O\'chirish')));
  }

  // ------------------------------------------------------------ exams
  function importBox(box) {
    const file = h('input', { type: 'file', accept: '.json,application/json', multiple: '' });
    const log = h('div', { class: 'small' });
    file.onchange = async () => {
      log.replaceChildren();
      for (const f of file.files) {
        const line = h('div', {}, `${f.name}: …`); log.append(line);
        try {
          const data = JSON.parse(await f.text());
          const mod = await getJSON(`${CONTENT}/${data.module}/module.json`).catch(() => ({}));
          const r = await api('import_assessment', { data, dialect: mod.dialect || 'logic' });
          line.className = 'ok'; line.textContent = `✓ ${r.imported.module}: ${r.imported.items} savol yuklandi${r.imported.running_attempts ? ` · davom etayotgan ${r.imported.running_attempts} ta urinish eski versiyada yakunlanadi` : ''}`;
        } catch (e) { line.className = 'bad'; line.textContent = `✗ ${f.name}: ${e.message}`; }
      }
      file.value = '';
      drawExams(box);
    };
    return h('div', { class: 'card' }, h('b', {}, 'Test fayllarini yuklash'),
      h('p', { class: 'small muted' }, 'Yopiq papkadagi M01…M15 assessment.json fayllarini tanlang (bir nechtasini birdaniga). Kalitlar faqat bazaga yoziladi; qayta yuklash eski testni yangilaydi, talabalar natijalari saqlanib qoladi.'),
      file, log);
  }

  async function drawExams(box) {
    const { exams } = await api('exams');
    if (!exams.length) { box.replaceChildren(h('div', { class: 'note' }, 'Bazada hali test yo\'q. Quyida test fayllarini yuklang.'), importBox(box)); return; }
    const rows = exams.map((e) => {
      const open = h('input', { type: 'checkbox', checked: e.is_open ? '' : null });
      const code = h('input', { type: 'text', class: 'short', placeholder: 'kod (ixtiyoriy)', value: e.access_code || '' });
      const att = h('input', { type: 'number', min: 1, max: 20, class: 'short', style: 'width:60px', placeholder: String(e.settings.attempts || 1), value: e.attempts ?? '' });
      const tl = h('input', { type: 'number', min: 1, max: 300, class: 'short', style: 'width:70px', placeholder: String(e.settings.time_limit_min || ''), value: e.time_limit_min ?? '' });
      const pp = h('input', { type: 'number', min: 1, max: 100, class: 'short', style: 'width:60px', placeholder: String(e.settings.pass_percent || 60), value: e.pass_percent ?? '' });
      const msg = h('span', { class: 'small' });
      const save = async () => {
        try { await api('exam_settings', { module: e.module_id, is_open: open.checked, access_code: code.value, attempts: att.value, time_limit_min: tl.value, pass_percent: pp.value }); msg.className = 'small ok'; msg.textContent = '✓ saqlandi'; } catch (x) { msg.className = 'small bad'; msg.textContent = x.message; }
      };
      return h('tr', {}, h('td', {}, h('b', {}, e.module_id)), h('td', {}, e.items), h('td', {}, h('label', {}, open, ' ochiq')), h('td', {}, code), h('td', {}, att), h('td', {}, tl), h('td', {}, pp),
        h('td', {}, `${e.attempts_total}${e.running ? ` (${e.running} davom etmoqda)` : ''}`), h('td', { class: 'small muted' }, fmt(e.imported_at)),
        h('td', {}, h('button', { type: 'button', onclick: save }, 'Saqlash'), ' ', msg));
    });
    box.replaceChildren(
      h('p', { class: 'muted' }, 'Test faqat “ochiq” belgilanganda boshlanadi. Kirish kodini darsda aytsangiz, testni faqat auditoriyadagilar boshlay oladi. Bo\'sh maydon — import qilingan sozlama (kulrang raqam).'),
      h('table', { class: 'tbl' }, h('tr', {}, ['Modul', 'Savol', 'Holat', 'Kirish kodi', 'Urinish', 'Daqiqa', 'O\'tish %', 'Urinishlar', 'Import', ''].map((x) => h('th', {}, x))), rows),
      importBox(box));
  }

  // ------------------------------------------------------------ results
  async function drawResults(box) {
    const { attempts } = await api('attempts', null, `&module=${mod}`);
    const csv = () => {
      const q = (v) => `"${String(v ?? '').replace(/"/g, '""')}"`;
      const lines = [['talaba', 'guruh', 'talaba_id', 'modul', 'urinish', 'ball', 'jami', 'foiz', 'otdi', 'xavf', 'yakun', 'boshlandi', 'tugadi', 'ip'].join(',')]
        .concat(attempts.map((a) => [a.student_name, a.student_group, a.student_id, a.module_id, a.attempt_no, a.score, a.total, a.percent, a.passed, a.risk_level, a.finish_reason, a.started_at, a.finished_at, a.client_ip].map(q).join(',')));
      const a = h('a', { href: URL.createObjectURL(new Blob(['﻿' + lines.join('\n')], { type: 'text/csv' })), download: `${mod}_natijalar.csv` });
      document.body.append(a); a.click(); a.remove();
    };
    const report = async (a) => {
      const { attempt } = await api('attempt', null, `&id=${a.id}`);
      if (!attempt.proctor_report) return alert('Bu urinish uchun nazorat hisoboti yo\'q.');
      // the server's grade travels next to the report (outside its hash chain), so the report page shows it (TECH-12)
      const rep = Object.assign({}, attempt.proctor_report, { server_result: { score: Number(attempt.score), total: Number(attempt.total), percent: attempt.percent, passed: attempt.passed, finish_reason: attempt.finish_reason } });
      const r = h('a', { href: URL.createObjectURL(new Blob([JSON.stringify(rep, null, 1)], { type: 'application/json' })), download: `${a.module_id}_${a.student_name.replace(/[^\p{L}\p{N}]+/gu, '_')}_${a.attempt_no}-urinish.json` });
      document.body.append(r); r.click(); r.remove();
    };
    const act = async (name, a, ask) => { if (ask && !confirm(ask)) return; try { await api(name, { id: a.id }); drawResults(box); } catch (e) { alert(e.message); } };
    box.replaceChildren(
      h('div', { class: 'row' }, h('button', { type: 'button', class: 'secondary', onclick: csv }, 'CSV yuklab olish'), h('button', { type: 'button', class: 'secondary', onclick: () => drawResults(box) }, 'Yangilash'),
        h('a', { href: './#/proctor', class: 'small' }, 'Hisobot butunligini tekshirish sahifasi')),
      attempts.length ? h('table', { class: 'tbl' }, h('tr', {}, ['Talaba', 'Guruh', 'ID', 'Urinish', 'Ball', 'Xavf', 'Yakun', 'Boshlandi', 'Javoblar', ''].map((x) => h('th', {}, x))),
        attempts.map((a) => h('tr', { class: a.risk_level === 'yuqori' ? 'weak' : '' },
          h('td', {}, a.student_name), h('td', {}, a.student_group), h('td', {}, a.student_id || ''), h('td', {}, a.attempt_no),
          h('td', {}, a.finished_at ? `${Number(a.score)}/${Number(a.total)} (${a.percent}%) ${a.passed ? '✓' : '✗'}` : 'davom etmoqda'),
          h('td', {}, a.risk_level || '—'), h('td', {}, a.finish_reason || '—'), h('td', { class: 'small' }, fmt(a.started_at)), h('td', {}, a.answered),
          h('td', { class: 'row' },
            a.finished_at ? h('button', { type: 'button', class: 'secondary', onclick: () => report(a) }, 'Hisobot') : h('button', { type: 'button', class: 'secondary', onclick: () => act('attempt_finish', a, 'Urinishni hozir yakunlab, saqlangan javoblarni baholaymi?') }, 'Yakunlash'),
            h('button', { type: 'button', class: 'secondary', onclick: () => act('attempt_delete', a, `${a.student_name} ning ${a.attempt_no}-urinishini butunlay o'chiraymi? Talaba testni qayta topshira oladi.`) }, 'O\'chirish'))))) : h('p', { class: 'muted' }, 'Hali urinish yo\'q.'));
  }

  // ------------------------------------------------------------ student accounts
  let stQuery = '';
  async function drawStudents(box) {
    const { students, accounts, self_signup: selfSignup, email_domain: dom } = await api('students', null, `&q=${encodeURIComponent(stQuery)}`);
    const search = h('input', { type: 'text', placeholder: 'Qidirish: ism, email, guruh, ID', value: stQuery, style: 'min-width:260px' });
    search.addEventListener('keydown', (e) => { if (e.key === 'Enter') { stQuery = search.value.trim(); drawStudents(box); } });
    const ST = { active: 'faol', pending: 'tasdiqlanmagan', disabled: 'bloklangan' };
    const resetPw = async (s) => {
      const pw = prompt(`${s.full_name} uchun yangi boshlang'ich parol (kamida 8 belgi). Talaba kirgach uni almashtirishi shart bo'ladi; uning boshqa qurilmalardagi sessiyalari yopiladi.`);
      if (!pw) return;
      try { await api('student_password', { id: s.id, password: pw }); alert('Parol boshlang\'ich holatga qaytarildi. Uni talabaga ayting.'); drawStudents(box); } catch (e) { alert(e.message); }
    };
    const act = async (name, body, ask) => { if (ask && !confirm(ask)) return; try { const r = await api(name, body); if (r.sent) alert(r.sent === 'verify' ? 'Tasdiqlash xati qayta yuborildi.' : 'Parolni tiklash havolasi yuborildi.'); drawStudents(box); } catch (e) { alert(e.message); } };
    const csv = () => {
      const q = (v) => `"${String(v ?? '').replace(/"/g, '""')}"`;
      const lines = [['email', 'talaba', 'guruh', 'talaba_id', 'holat', 'royxatdan', 'oxirgi_kirish', 'ochilgan_darslar', 'yechilgan_mashqlar', 'test_urinishlari'].join(',')]
        .concat(students.map((s) => [s.email, s.full_name, s.group_name, s.student_id, s.status, s.created_at, s.last_login_at, s.lessons, s.solved, s.attempts].map(q).join(',')));
      const a = h('a', { href: URL.createObjectURL(new Blob(['﻿' + lines.join('\n')], { type: 'text/csv' })), download: 'talabalar.csv' });
      document.body.append(a); a.click(); a.remove();
    };
    const edit = (s) => {
      const name = h('input', { type: 'text', value: s.full_name }), group = h('input', { type: 'text', class: 'short', value: s.group_name }), sid = h('input', { type: 'text', class: 'short', value: s.student_id });
      const save = h('button', { type: 'button' }, 'Saqlash');
      save.onclick = () => act('student_update', { id: s.id, name: name.value, group: group.value, student_id: sid.value });
      return h('tr', {}, h('td', { colspan: 9 }, h('div', { class: 'row' }, name, group, sid, save, h('button', { type: 'button', class: 'secondary', onclick: () => drawStudents(box) }, 'Bekor'))));
    };
    const detail = async (s, tr) => {
      const { history } = await api('student', null, `&id=${s.id}`);
      tr.after(h('tr', {}, h('td', { colspan: 9 },
        h('b', {}, 'Mavzular: '), history.modules.length ? history.modules.map((m) => `${m.module_id}: ${m.lessons_opened} dars, ${m.exercises_solved}/${m.exercises_tried} mashq`).join(' · ') : 'hali faollik yo\'q',
        h('div', {}, h('b', {}, 'Testlar: '), history.attempts.length ? history.attempts.map((a) => `${a.module} #${a.attempt}: ${a.finished_at ? `${a.score}/${a.total} (${a.percent}%)` : 'davom etmoqda'}`).join(' · ') : 'yo\'q'))));
    };
    const rows = students.map((s) => {
      const tr = h('tr', { class: s.status === 'disabled' ? 'weak' : '' },
        h('td', {}, h('a', { href: 'javascript:void 0', onclick: () => detail(s, tr) }, s.full_name), h('div', { class: 'small muted' }, s.email)),
        h('td', {}, s.group_name), h('td', {}, s.student_id), h('td', {}, ST[s.status] || s.status, s.status === 'active' && s.must_change_password ? h('div', { class: 'small muted' }, 'parol almashtirilmagan') : null),
        h('td', { class: 'small' }, fmt(s.created_at)), h('td', { class: 'small' }, fmt(s.last_login_at)),
        h('td', {}, `${s.lessons} dars · ${s.solved} mashq`), h('td', {}, s.attempts),
        h('td', { class: 'row' },
          h('button', { type: 'button', class: 'secondary', onclick: () => tr.replaceWith(edit(s)) }, 'Tahrirlash'),
          s.status === 'pending' ? h('button', { type: 'button', class: 'secondary', onclick: () => act('student_update', { id: s.id, status: 'active' }, `${s.email} hisobini email tasdig'isiz faollashtiraymi?`) }, 'Faollashtirish') : null,
          s.status !== 'disabled' && selfSignup ? h('button', { type: 'button', class: 'secondary', onclick: () => act('student_resend', { id: s.id }) }, s.status === 'pending' ? 'Xatni qayta yuborish' : 'Parol tiklash xati') : null,
          s.status === 'active' ? h('button', { type: 'button', class: 'secondary', onclick: () => resetPw(s) }, 'Parolni tiklash') : null,
          s.status === 'disabled' ? h('button', { type: 'button', class: 'secondary', onclick: () => act('student_update', { id: s.id, status: 'active' }) }, 'Blokdan chiqarish')
            : h('button', { type: 'button', class: 'secondary', onclick: () => act('student_update', { id: s.id, status: 'disabled' }, `${s.full_name} hisobini bloklaymi? U tizimga kira olmaydi.`) }, 'Bloklash'),
          h('button', { type: 'button', class: 'secondary', onclick: () => act('student_delete', { id: s.id }, `${s.email} hisobini va uning dars/mashq tarixini butunlay o'chiraymi? Test natijalari saqlanib qoladi.`) }, 'O\'chirish')));
      return tr;
    });
    const counts = students.reduce((a, s) => ((a[s.status] = (a[s.status] || 0) + 1), a), {});
    box.replaceChildren(...[
      h('div', { class: 'note' }, accounts
        ? ['Talaba hisoblari ', h('b', {}, 'yoqilgan'), ': darslar va test faqat kirgan talabaga ochiladi. ', selfSignup ? 'Talabalar o\'zi ham ro\'yxatdan o\'ta oladi (email sozlangan).' : 'O\'zi ro\'yxatdan o\'tish o\'chiq (email sozlanmagan): hisoblarni shu yerda ro\'yxat bilan qo\'shasiz.', ' ',
          h('button', { type: 'button', class: 'secondary', onclick: () => act('students_switch', { on: false }, 'Talaba hisoblarini o\'chiraymi? Sayt kirishsiz ishlaydi, test esa ism/guruh/ID formasi bilan boshlanadi.') }, 'O\'chirish')]
        : ['Talaba hisoblari hozir ', h('b', {}, 'o\'chiq'), ': sayt kirishsiz ishlaydi, test ism/guruh/ID formasi bilan boshlanadi. Talabalar ro\'yxatini yuklasangiz, hisoblar o\'zi yoqiladi. ',
          students.length ? h('button', { type: 'button', class: 'secondary', onclick: () => act('students_switch', { on: true }) }, 'Yoqish') : null]),
      studentImportBox(box, dom),
      h('div', { class: 'row' }, search, h('button', { type: 'button', class: 'secondary', onclick: () => { stQuery = search.value.trim(); drawStudents(box); } }, 'Qidirish'),
        h('button', { type: 'button', class: 'secondary', onclick: csv }, 'CSV'),
        h('span', { class: 'muted small' }, `Jami ${students.length}: faol ${counts.active || 0}, tasdiqlanmagan ${counts.pending || 0}, bloklangan ${counts.disabled || 0}`)),
      students.length ? h('table', { class: 'tbl' }, h('tr', {}, ['Talaba', 'Guruh', 'ID', 'Holat', 'Ro\'yxatdan', 'Oxirgi kirish', 'Faollik', 'Test', ''].map((x) => h('th', {}, x))), rows)
        : h('p', { class: 'muted' }, 'Hali ro\'yxatdan o\'tgan talaba yo\'q.')].filter(Boolean));
  }


  // university list -> accounts with one common first password (changed at the first login)
  function parseList(text) {
    const lines = text.replace(/^\ufeff/, '').split(/\r?\n/).map((l) => l.trim()).filter(Boolean);
    if (!lines.length) return [];
    const delim = ['\t', ';', ','].find((d) => lines[0].includes(d)) || ',';
    const split = (l) => { const out = []; let cur = '', q = false; for (const ch of l) { if (ch === '"') q = !q; else if (ch === delim && !q) { out.push(cur.trim()); cur = ''; } else cur += ch; } out.push(cur.trim()); return out; };
    let rows = lines.map(split);
    // a header row decides the column order; without one: email, name, group, student ID
    const head = rows[0].map((x) => x.toLowerCase());
    const find = (re) => head.findIndex((x) => re.test(x));
    let col = { email: 0, name: 1, group: 2, sid: 3 };
    if (!rows[0].some((x) => x.includes('@'))) {
      col = { email: find(/mail|pochta|e-?pochta/), name: find(/ism|fio|f\.i\.o|name|talaba$/), group: find(/guruh|group/), sid: find(/\bid\b|talaba.?id|raqam|student/) };
      rows = rows.slice(1);
    }
    return rows.map((r) => ({ email: r[col.email] || '', name: r[col.name] || '', group: r[col.group] || '', student_id: r[col.sid] || '' }));
  }
  function studentImportBox(box, dom) {
    const ta = h('textarea', { rows: 6, style: 'width:100%;font-family:monospace;font-size:13px', placeholder: `email;familiya ism;guruh;talaba ID\nali.valiyev@${dom};Valiyev Ali;KI-24-01;2410001\n…\n\n(Excel'dan nusxalab qo'yish yoki .csv faylni tanlash mumkin)` });
    const file = h('input', { type: 'file', accept: '.csv,.txt,text/csv' });
    file.onchange = async () => { if (file.files[0]) ta.value = await file.files[0].text(); };
    const pw = h('input', { type: 'text', placeholder: 'umumiy boshlang\'ich parol (kamida 8 belgi)', autocomplete: 'off', style: 'min-width:280px' });
    const log = h('div', { class: 'small' });
    const go = h('button', { type: 'button' }, 'Talabalarni yuklash');
    go.onclick = async () => {
      const rows = parseList(ta.value);
      if (!rows.length) { log.className = 'small bad'; log.textContent = 'Ro\'yxat bo\'sh.'; return; }
      if (pw.value.trim().length < 8) { log.className = 'small bad'; log.textContent = 'Boshlang\'ich parol kamida 8 belgi bo\'lsin.'; return; }
      if (!confirm(`${rows.length} ta qator yuklansinmi? Yangi talabalarga “${pw.value.trim()}” paroli beriladi; mavjud hisoblarning parollari o'zgarmaydi.`)) return;
      go.disabled = true; log.className = 'small'; log.textContent = 'Yuklanmoqda…';
      try {
        const r = await api('students_import', { rows, password: pw.value.trim() });
        log.className = 'small ' + (r.errors.length ? 'bad' : 'ok');
        log.replaceChildren(h('div', {}, `✓ yangi: ${r.created}, yangilangan: ${r.updated}, xato: ${r.errors.length}`),
          ...r.errors.slice(0, 200).map((e) => h('div', {}, `${e.line}-qator ${e.email || ''}: ${e.error}`)));
        if (!r.errors.length) ta.value = '';
        setTimeout(() => drawStudents(box), r.errors.length ? 8000 : 1500);
      } catch (e) { log.className = 'small bad'; log.textContent = e.message; } finally { go.disabled = false; }
    };
    return h('details', { class: 'card' }, h('summary', {}, h('b', {}, 'Talabalar ro\'yxatini yuklash')),
      h('p', { class: 'small muted' }, `Ustunlar: korporativ pochta (@${dom}), familiya ism, guruh, talaba ID. Sarlavha qatori bo'lsa, ustun tartibi undan aniqlanadi. Hammaga bitta boshlang'ich parol beriladi; talaba birinchi kirishda uni albatta o'zgartiradi. Parol saytda va repoda saqlanmaydi, faqat uning xeshi bazada. Qayta yuklash ism/guruh/ID ni yangilaydi, parollarga tegmaydi.`),
      ta, h('div', { class: 'row', style: 'margin-top:8px' }, file, pw, go), log);
  }

  // ------------------------------------------------------------ QA + math findings (moved here from the student pages)
  async function drawQA(box) {
    const d = `${CONTENT}/${mod}`;
    const [qa, me] = await Promise.all([getJSON(`${d}/qa_report.json`), getJSON(`${d}/math_errors_report.json`).catch(() => ({ findings: [] }))]);
    const str = (x) => (typeof x === 'string' ? x : JSON.stringify(x));
    const list = (arr, f = str) => ((arr || []).length ? h('ul', {}, arr.map((x) => h('li', {}, f(x)))) : h('p', { class: 'muted' }, 'yo\'q'));
    box.replaceChildren(
      h('p', { class: 'muted' }, 'Kontent sifati bo\'yicha avtomatik tekshiruvlar va ma\'ruzadagi matematik/notatsion topilmalar. Bu sahifa faqat o\'qituvchi va ekspertlar uchun; talabalar ko\'rmaydi.'),
      h('div', { class: 'card' }, h('b', {}, 'Xulosa: '), h('span', { class: 'mono small' }, JSON.stringify(qa.summary || {}))),
      h('h3', {}, `Xatolar (${(qa.errors || []).length})`), list(qa.errors),
      h('h3', {}, `Ogohlantirishlar (${(qa.warnings || []).length})`), list(qa.warnings),
      h('h3', {}, 'Yetishmayotgan kontent'), list(qa.missing_content, (x) => (typeof x === 'string' ? x : `${x.what}: ${x.impact || ''}`)),
      h('h3', {}, `Matematik va notatsion topilmalar (${(me.findings || []).length})`),
      h('table', { class: 'tbl' }, h('tr', {}, ['ID', 'Turi', 'Joyi', 'Tavsif'].map((x) => h('th', {}, x))),
        (me.findings || []).map((f) => h('tr', {}, h('td', {}, f.id), h('td', {}, f.category || f.severity || ''), h('td', {}, f.location ? Object.values(f.location).flat().join(', ') : ''), h('td', {}, f.finding || '')))),
      h('h3', {}, 'Avtomatik tekshiruvlar'),
      h('table', { class: 'tbl' }, (qa.checks || []).map((c) => h('tr', { class: c.status === 'pass' ? '' : 'weak' }, h('td', {}, c.status === 'pass' ? '✓' : '✗'), h('td', {}, c.check), h('td', {}, c.detail || '')))));
  }

  boot();
})();
