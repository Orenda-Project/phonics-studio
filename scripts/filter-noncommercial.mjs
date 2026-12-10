// Builds a commercial-safe copy of the audio: drops takes from the listed models, deletes their mp3 files,
// recomputes the "Closest" (top) flags, and optionally removes the shipped human/jugnu comparison clips.
//
//   node scripts/filter-noncommercial.mjs [--public public] [--drop "F5-TTS,Fish S2-Pro"] [--no-rc] [--dry-run]
//
// Run it on a COPY of the repo or in CI before a commercial build, not in your working tree: it deletes files.
import fs from 'node:fs';
import path from 'node:path';

const args = process.argv.slice(2);
const opt = (name, dflt) => (args.includes(name) ? args[args.indexOf(name) + 1] : dflt);
const root = opt('--public', 'public');
const drop = new Set(opt('--drop', 'F5-TTS,Fish S2-Pro').split(',').map((s) => s.trim()));
const dry = args.includes('--dry-run');
const noRc = args.includes('--no-rc');

const rm = (f) => { if (!dry && fs.existsSync(f)) fs.rmSync(f); };
let removed = 0;

// voices: <accent>/<sound>/<n>.mp3
const vf = path.join(root, 'voices/manifest.json');
const vm = JSON.parse(fs.readFileSync(vf, 'utf8'));
for (const [acc, sounds] of Object.entries(vm.accents)) {
  for (const [id, takes] of Object.entries(sounds)) {
    for (const t of takes.filter((t) => drop.has(t.model))) { rm(path.join(root, 'voices', acc, id, `${t.n}.mp3`)); removed++; }
    const keep = takes.filter((t) => !drop.has(t.model));
    const top = new Set([...keep].filter((t) => typeof t.close === 'number').sort((a, b) => b.close - a.close).slice(0, 3).map((t) => t.n));
    for (const t of keep) { if (top.has(t.n)) t.top = true; else if ('top' in t) t.top = false; }
    sounds[id] = keep;
  }
}
if (!dry) fs.writeFileSync(vf, JSON.stringify(vm));

// sentences: <accent>/<sound>/<id>.mp3
const sf = path.join(root, 'sentences/manifest.json');
const sm = JSON.parse(fs.readFileSync(sf, 'utf8'));
for (const [acc, sounds] of Object.entries(sm.accents)) {
  for (const [id, items] of Object.entries(sounds)) {
    for (const s of items.filter((s) => drop.has(s.model))) { rm(path.join(root, 'sentences', acc, id, `${s.id}.mp3`)); removed++; }
    sounds[id] = items.filter((s) => !drop.has(s.model));
  }
}
if (!dry) fs.writeFileSync(sf, JSON.stringify(sm));

if (noRc) {
  const rc = path.join(root, 'rc');
  for (const f of fs.readdirSync(rc)) if (/^(human|jugnu)-.*\.mp3$/.test(f)) { rm(path.join(rc, f)); removed++; }
  if (!dry) fs.writeFileSync(path.join(rc, 'index.json'), '[]\n');
}
console.log(`${dry ? 'would remove' : 'removed'} ${removed} files; models dropped: ${[...drop].join(', ')}${noRc ? '; rc clips removed' : ''}`);
