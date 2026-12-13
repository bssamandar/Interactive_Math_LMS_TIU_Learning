// Grades every exercise with the answer from its own key (must be accepted) and
// checks that the student copy of an item (publicItem) carries no key.
// Usage: node tests/js_grading_runner.js <exercises.json|assessment.json> ...
const fs = require('fs');
const G = require('../lms/js/grading.js');

const { correctValue } = require('../api/_lib/keyvalue.js');
module.exports = { correctValue };
if (require.main !== module) return;
let bad = 0, n = 0;
for (const f of process.argv.slice(2)) {
  const d = JSON.parse(fs.readFileSync(f, 'utf8'));
  const dir = require('path').dirname(f);
  let dialect = 'logic';
  const mid = d.module || require('path').basename(dir);
  for (const m of [dir + '/module.json', `${__dirname}/../content/modules/${mid}/module.json`]) {
    try { dialect = JSON.parse(fs.readFileSync(m, 'utf8')).dialect || 'logic'; break; } catch (e) { /* try next */ }
  }
  if (d.dialect) dialect = d.dialect;
  for (const ex of d.exercises || d.items || []) {
    ex._dialect = ex._dialect || dialect;
    n++;
    const r = G.grade(ex, correctValue(ex), ex._dialect);
    if (!r || !r.ok) { bad++; console.log('REJECTED', f, ex.id, ex.type, JSON.stringify(r)); }
    const pub = JSON.stringify(G.publicItem(ex));
    if (/"(answer|answers|correct|why|source|fingerprint|column|structure|order|values|example)"/.test(pub)) { bad++; console.log('LEAK', ex.id, pub.slice(0, 200)); }
  }
}
console.log(`${n} checked, ${bad} problems`);
process.exit(bad ? 1 : 0);
