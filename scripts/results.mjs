import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { rtmDropSigma, rtmDropUnits } from '../web/js/model.js';
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const data = JSON.parse(fs.readFileSync(path.join(root, 'web/data/study.json'), 'utf8'));
const rows = data.markers.map(m=>({ ...m, sig: rtmDropSigma(m.rho, 1.5), drop: rtmDropUnits(m.rho, 1.5, m.sd) }));
const pain = rows[0], bp = rows[1];
fs.writeFileSync(path.join(root, 'results/results.csv'), ['marker,rho,phantom_drop_sigma,phantom_drop_units,unit', ...rows.map(r=>`${r.id},${r.rho},${r.sig.toFixed(3)},${r.drop.toFixed(2)},${r.unit}`)].join('\n') + '\n');
fs.writeFileSync(path.join(root, 'results/RESULTS.md'), [
  '# Results — Regression-to-the-Mean Mirage', '',
  `Selecting only patients above **+1.5σ** guarantees a fake 'recovery' with **zero treatment**: **−${pain.sig.toFixed(2)}σ (−${pain.drop.toFixed(1)} ${pain.unit})** on daily pain scores (ρ=0.40) and **−${bp.drop.toFixed(1)} mmHg** on single-visit systolic blood pressure (ρ=0.65).`, '',
  '## What This Calculation Cannot Say',
  '- A proper randomized control group suffers the exact same RTM, cancelling it out in the between-arm difference.',
  '- Skewed biomarker distributions slightly alter the truncated-normal Inverse Mills factor.', ''
].join('\n'));
console.log('Wrote RTM mirage results');
