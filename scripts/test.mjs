// node scripts/test.mjs : prize matching and data checks
import assert from 'assert'; import fs from 'fs';
import { matchTicket } from '../src/match.js'; import { GAMES, CHEQUES } from '../data/content.mjs';
const { draws, jackpots } = JSON.parse(fs.readFileSync('data/draws.json', 'utf8')); const g = (id) => GAMES.find((x) => x.id === id);
const pay = (id, n, t) => matchTicket(g(id), draws[id].find((d) => d.n === n), t).hit?.[1] ?? 0;
for (const x of GAMES) { assert.equal(x.days.length, 7); assert(jackpots[x.id] >= 1); assert.equal(x.tiers[0][1], Math.max(...x.tiers.map((t) => t[1])), x.id);
  for (const d of draws[x.id]) { assert.equal(d.nums.length, x.count); assert.equal(!!d.letter, !!x.letter); assert.equal(!!d.special, !!x.special); assert.equal(!!d.sign, !!x.sign); assert(matchTicket(x, d, d).top, 'the winning line wins the top prize'); } }
assert.equal(pay('kapruka', 2563, { letter: 'F', nums: ['5', '8', '28', '72'], special: '1' }), 1e7);
assert.equal(pay('kapruka', 2563, { letter: 'A', nums: ['1', '2', '3', '4'], special: '14' }), 40);
assert.equal(pay('kapruka', 2563, { letter: 'A', nums: ['1', '2', '3', '4'], special: '1' }), 0);
assert.equal(pay('shanida', 5548, { letter: 'J', nums: ['63', '54', '1', '2'] }), 2000);
assert.equal(pay('lagna-wasana', 5099, { sign: 'Virgo', nums: ['30', '1', '2', '3'] }), 120);
const sds = (nums, letter = 'A') => pay('supiri-dhana-sampatha', 1121, { letter, nums: [...nums] }); // C 144354
assert.equal(sds('144354'), 25e5); assert.equal(sds('944354'), 1e5); assert.equal(sds('144359'), 1e5); assert.equal(sds('144999'), 200);
assert.equal(sds('453441'), 500); assert.equal(sds('999994'), 40); assert.equal(sds('999999', 'C'), 40); assert.equal(sds('999999'), 0);
assert.equal(pay('jaya-sampatha', 595, { letter: 'C', nums: [...'9354'] }), 4000); assert.equal(pay('jaya-sampatha', 595, { letter: 'A', nums: [...'4351'] }), 0);
assert.equal(pay('waasi', 87, { letter: 'I', nums: ['11', '2'], special: '11' }), 1000); assert.equal(pay('sasiri', 1217, { nums: ['27', '9', '1'] }), 400);
draws['jaya-sampatha'].forEach((d, i) => { const s = draws['supiri-dhana-sampatha'][i]; assert.equal(d.nums.join(''), s.nums.slice(2).join('')); assert.equal(d.letter, s.letter); });
{ // the published accounts, the map and every coin have to add up
  const { default: a } = await import('node:assert'); const fs = await import('node:fs'); const c = await import('../data/content.mjs');
  a.ok(Math.abs(c.RUPEES.reduce((t, r) => t + r[2], 0) - c.SALES_2025) < .01, 'rupees add up to sales'); a.equal(c.RUPEES.reduce((t, r) => t + r[3], 0), 40);
  for (const r of c.RUPEES) a.equal(Math.round(r[2] / c.SALES_2025 * 40), r[3], r[0]);
  a.ok(Math.abs(c.BY_LOTTERY.reduce((t, r) => t + r[1], 0) - c.FUND_YEARS.at(-1)[1]) < 1, 'lotteries add up to the Fund');
  const d = JSON.parse(fs.readFileSync('data/districts.json')).districts; a.equal(d.length, 25); a.equal(d.reduce((t, x) => t + x.count, 0), 84);
}
console.log('All checks pass');
