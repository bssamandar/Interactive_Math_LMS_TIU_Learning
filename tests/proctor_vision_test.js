// Phone and gaze decision logic of lms/js/proctor.js (pure functions, no camera, no models).
'use strict';
global.window = global;
require('../lms/js/proctor.js');
const { phoneTracker, gazeTracker, lookTotals, risk, EVENTS, defaults } = global.Proctor;

let failed = 0;
const ok = (c, m) => { if (c) console.log('ok  ', m); else { failed++; console.error('FAIL', m); } };
// one check every 2 s; returns the events with their time in seconds
const run = (step, values) => values.map((v, i) => [i * 2, step(v, i * 2000)]).filter((x) => x[1]).map(([t, e]) => Object.assign({ t }, e));
const rep = (n, v) => Array(n).fill(v);
const pose = (yaw, pitch, eye_side = 0, eye_down = 0.2) => ({ yaw, pitch, eye_side, eye_down });
const types = (a) => a.map((e) => e.type).join(',');

// ---- phone
ok(types(run(phoneTracker(), [0, 0.4, 0, 0, 0, 0.4, 0, 0, 0])) === '', 'phone: single weak detections are ignored');
ok(types(run(phoneTracker(), [0, 0.4, 0, 0.4, 0.5, 0.5])) === 'phone', 'phone: 2 of 3 checks report it once');
ok(types(run(phoneTracker(), [0.7])) === 'phone', 'phone: one clear detection is enough');
{
  const ev = run(phoneTracker(), [0.7, 0.7, 0.7, 0, 0, 0]);
  ok(types(ev) === 'phone,phone_gone', 'phone: leaving the frame is recorded');
  const flicker = run(phoneTracker(), [].concat(...rep(20, [0.7, 0, 0, 0])));
  ok(flicker.filter((e) => e.type === 'phone').length <= 3, 'phone: flicker during 160 s counts at most 3 times');
}
// ---- gaze
const g = () => gazeTracker(defaults).step;
const front = rep(10, pose(0, 0));
ok(types(run(g(), rep(60, pose(4, -3)))) === '', 'gaze: looking at the screen gives nothing');
ok(types(run(g(), rep(60, pose(15, -20, 0, 0.3)))) === '', 'gaze: a camera standing above and beside is calibrated away');
ok(types(run(g(), [...front, ...rep(4, pose(0, -35)), ...front])) === '', 'gaze: a short look down (8 s) is not recorded');
{
  const ev = run(g(), [...front, ...rep(15, pose(0, -35)), ...front]);
  ok(types(ev) === 'look_down,look_back' && ev[1].away_s >= 28 && ev[1].away_s <= 34, `gaze: a long look down is recorded with its length (${JSON.stringify(ev)})`);
}
ok(types(run(g(), [...front, ...rep(8, pose(50, 0)), ...front])) === 'look_aside,look_back', 'gaze: a long look aside with the head');
ok(types(run(g(), [...front, ...rep(8, pose(0, 0, 0.95)), ...front])) === 'look_aside,look_back', 'gaze: a long look aside with the eyes only');
ok(types(run(g(), [...front, ...rep(15, pose(35, -10, -0.8)), ...front])) === '', 'gaze: head turned but eyes on the screen gives nothing');
ok(types(run(g(), [...front, ...rep(3, pose(0, -35)), ...rep(6, null), ...front])) === 'look_down,look_back', 'gaze: the face lost while bending down is still a look down');
ok(types(run(g(), [...front, ...rep(20, null), ...front])) === '', 'gaze: no face without looking down is left to no_face');
{
  const t = gazeTracker(defaults);
  run(t.step, [...front, ...rep(10, pose(0, -35))]);
  const e = t.end(40000);
  ok(e && e.type === 'look_back' && e.away_s === 20, 'gaze: a look still going on at the end is closed');
}
// ---- weights
ok(EVENTS.phone[0] >= 2 && EVENTS.look_down[0] < 2 && EVENTS.look_aside[0] < 2, 'only the phone counts toward automatic submission');
ok(risk(rep(200, { type: 'look_down' })).level === 'past' && risk(rep(200, { type: 'look_aside' })).level === 'past', 'any number of looks away alone keeps the risk low');
ok(JSON.stringify(lookTotals([{ type: 'look_down' }, { type: 'look_back', data: { from: 'down', away_s: 30 } }])) === '{"look_down":{"n":1,"s":30},"look_aside":{"n":0,"s":0}}', 'totals for the teacher');

if (failed) { console.error(`proctor_vision_test: ${failed} failed`); process.exit(1); }
console.log('proctor_vision_test passed');
