// Builds the static site into dist/. No dependencies: node build.mjs
import fs from 'fs';
import { GAMES, HEX, COLOR_NAME, SIGNS, CHEQUES, NEWS, TIMELINE, VALUES, BOARD, TEAM, WORDS, RUPEES, SALES_2025, TEN_YEARS, FUND_YEARS, BY_LOTTERY, FAQ } from './data/content.mjs';
import { STAGE, EXTRA, PARTS, WINNERS } from './data/look.mjs';
const IMG = JSON.parse(fs.readFileSync('data/images.json', 'utf8'));
const D = JSON.parse(fs.readFileSync('data/draws.json', 'utf8'));
const MAP = JSON.parse(fs.readFileSync('data/districts.json', 'utf8'));
const DLB = 'https://www.dlb.lk/';
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const money = (n) => 'Rs. ' + Math.floor(n).toLocaleString('en-US');
const short = (n) => (n >= 1e6 ? `Rs. ${+(n / 1e6).toFixed(1)} million` : money(n));
const DAYS = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];
const dow = (d) => (new Date(d + 'T00:00Z').getUTCDay() + 6) % 7;
const nice = (d) => new Date(d + 'T00:00Z').toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'long', timeZone: 'UTC' });
const inkOn = (hex) => { const v = [1, 3, 5].map((i) => parseInt(hex.substr(i, 2), 16) / 255).map((c) => (c <= .03928 ? c / 12.92 : ((c + .055) / 1.055) ** 2.4)); const l = .2126 * v[0] + .7152 * v[1] + .0722 * v[2]; return 1.05 / (l + .05) > (l + .05) / .0555 ? '#fff' : '#2b1a1d'; };
const tone = (g, d) => { const h = g.hex[dow(d)]; return `--t:${h};--ti:${inkOn(h)}`; };
const colour = (c) => COLOR_NAME[c] || c;
const t = (key, en) => `<span data-t="${key}">${en}</span>`;
const gname = (g) => `<span data-g="${g.id}">${g.name}</span>`;
const pal = (g) => { const [a, b, c] = STAGE[g.id]; return `--c1:${a};--c2:${b};--cg:${c}`; };
const img = (name, alt = '', extra = 'loading="lazy"') => { const [w, h] = IMG[name]; return `<img src="{r}img/${name}.webp" width="${w}" height="${h}" alt="${esc(alt)}" ${extra}>`; };
const art = (g, alt, extra = 'loading="lazy"') => `<img src="{r}img/${g.id}-art.webp" width="1500" height="812" alt="${alt}" ${extra}>`;
const logo = (g, small = true, alt = '', extra = 'loading="lazy"') => { const [w, h] = IMG[g.id][0]; return `<img class="logo" data-logo="${g.id}" src="{r}img/${g.id}-logo${small ? '-s' : ''}.webp" width="${w}" height="${h}" alt="${alt}" ${extra}>`; };
const plate = (g, cls = '') => `<span class="plate ${cls}" style="${pal(g)}">${logo(g)}</span>`;
const extraRow = (g) => { const e = EXTRA[g.id]; return e ? `<p class="xtra"><span>${e.name} <small>${money(e.prize)}</small></span><b>${[...e.digits].map((c) => `<i>${c}</i>`).join('')}</b></p>` : ''; };
const tmap = (g, extra = 'loading="lazy"') => { const [w, h] = IMG[g.id][1]; return `<figure class="tmap${w > h ? ' wide' : ''}" data-tilt><img src="{r}img/${g.id}-ticket.webp" width="${w}" height="${h}" alt="A sample ${g.name} ticket" ${extra}>${PARTS[g.id].map(([k, n, , [x, y, a, b]], i) => `<i class="rg" data-k="${k}" data-i="${i}" style="left:${x}%;top:${y}%;width:${a}%;height:${b}%"><b>${i + 1}</b></i>`).join('')}</figure>`; };
const latest = (g) => D.draws[g.id][0];
const LAST = latest(GAMES[0]).d;
const byJackpot = [...GAMES].sort((a, b) => D.jackpots[b.id] - D.jackpots[a.id]);

export const balls = (x) => `<span class="balls">${x.sign ? `<b class="ball sign">${x.sign}</b>` : ''}${x.letter ? `<b class="ball letter">${x.letter}</b>` : ''}${x.nums.map((n) => `<b class="ball">${n}</b>`).join('')}${x.special ? `<b class="ball super" title="Super number">${x.special}</b>` : ''}</span>`;

const I = { // 24px line icons
  arrow: '<path d="M5 12h14m-6-6 6 6-6 6"/>', menu: '<path d="M4 7h16M4 12h16M4 17h16"/>', theme: '<path d="M12 3a9 9 0 1 0 9 9 7 7 0 0 1-9-9z"/>',
  phone: '<path d="M6 3h4l2 5-3 2a12 12 0 0 0 5 5l2-3 5 2v4a2 2 0 0 1-2 2A17 17 0 0 1 4 5a2 2 0 0 1 2-2z"/>', mail: '<path d="M3 6h18v12H3zM3 7l9 7 9-7"/>', pin: '<path d="M12 21s7-6.5 7-12a7 7 0 0 0-14 0c0 5.500 7 12 7 12z"/><circle cx="12" cy="9" r="2.500"/>', play: '<path d="M7 4.500v15l12-7.500z" fill="currentColor"/>', pause: '<path d="M8 5v14M16 5v14"/>', search: '<circle cx="11" cy="11" r="6.5"/><path d="m16 16 5 5"/>', home: '<path d="M4 11l8-7 8 7v9h-5v-6H9v6H4z"/>', balls: '<circle cx="8" cy="8" r="4"/><circle cx="16.500" cy="9" r="3.500"/><circle cx="12" cy="16.500" r="4"/>', ticket: '<path d="M3 7h18v3.500a1.800 1.800 0 0 0 0 3.500V17H3v-3a1.800 1.800 0 0 0 0-3.500zM15 7v10"/>', tick: '<path d="m5 12.500 4.500 4.500L19 7.500"/>', down: '<path d="m6 9 6 6 6-6"/>', left: '<path d="M19 12H5m6-6-6 6 6 6"/>', out: '<path d="M9 5H5v14h14v-4M13 5h6v6M19 5l-9 9"/>',
};
const icon = (n) => `<svg class="i" viewBox="0 0 24 24" aria-hidden="true">${I[n]}</svg>`;
const more = (href, label) => `<a class="more" href="${href}">${label} ${icon('arrow')}</a>`;
const ext = (href, label) => `<a class="more" href="${href}" rel="noopener">${label} ${icon('out')}</a>`;

const NAV = [['results', 'Results'], ['check', 'Check a ticket'], ['games', 'Lotteries'], ['impact', 'Impact'], ['about', 'About'], ['help', 'Help']];

const NEXT = '2026-12-27';
const PANELS = {
  results: `<p>Latest draw, ${nice(LAST)}</p><div class="quick">${byJackpot.map((g) => `<a href="{r}results/?game=${g.id}" class="ql">${plate(g)}<span><b>${gname(g)}</b>${balls(latest(g))}</span></a>`).join('')}</div>`,
  games: `<p>Next jackpots</p><div class="quick">${byJackpot.map((g) => `<a href="{r}games/${g.id}/" class="ql">${plate(g)}<span><b>${gname(g)}</b><small>${short(D.jackpots[g.id])}</small></span></a>`).join('')}</div>`,
  impact: '<a href="{r}impact/#rupees">Where Rs. 40 goes</a><a href="{r}impact/#years">Ten years of sales</a><a href="{r}impact/#lotteries">What each lottery raises</a><a href="{r}impact/#people">People it supports</a>',
  about: '<a href="{r}about/#story">Our story</a><a href="{r}about/#values">Values</a><a href="{r}about/#people">Leadership</a><a href="{r}about/#news">News and documents</a>',
  help: '<a href="{r}help/#claim">Claim a prize</a><a href="{r}help/#faq">Questions</a><a href="{r}help/#agents">Find a distributor</a><a href="{r}help/#contact">Contact</a><a href="{r}help/#report">Report misconduct</a>',
};
const spy = (items) => `<nav class="sub" aria-label="On this page"><div class="wrap">${items.map(([id, l]) => `<a href="#${id}">${l}</a>`).join('')}</div></nav>`;
const nextStep = (items) => `<nav class="band next" aria-label="Where to next"><div class="wrap">${items.map(([h, a, b]) => `<a href="{r}${h}"><b>${a}</b><span>${b}</span>${icon('arrow')}</a>`).join('')}</div></nav>`;
const coins = `<div class="coins" id="coins" role="img" aria-label="Of every 40 rupees spent on tickets in 2025: ${RUPEES.map(([n, , v]) => `${n} ${(v / SALES_2025 * 40).toFixed(2)}`).join(', ')}">${(() => { let k = 0; return RUPEES.map(([n, d, v, c], i) => `<div class="pile${i === 2 ? ' fund' : ''}" tabindex="0" data-tip="${n}|${d}. Rs. ${(v / 1000).toFixed(2)} billion in 2025, ${(v / SALES_2025 * 100).toFixed(1)}% of sales."><div class="stack">${Array.from({ length: c }, (_, j) => `<i style="--n:${j};--k:${k++}"></i>`).join('')}</div><strong>Rs. ${(v / SALES_2025 * 40).toFixed(2)}</strong><b>${n}</b><span>${d}</span></div>`).join(''); })()}</div><p class="note src">Each coin is one rupee, rounded. Worked out from the segment report and income statement in DLB’s 2025 annual report. Unclaimed prizes returned to the Board are taken off prizes, and other income off running costs.</p>`;
const bn = (v) => (v / 1000).toFixed(1);
const maxY = Math.max(...TEN_YEARS.map((y) => y[1]));
const years = `<div class="legend"><span><i class="a"></i>Paid out in prizes</span><span><i class="b"></i>Everything else</span></div><div class="cols10">${TEN_YEARS.map(([y, r, p], i) => `<div class="col" tabindex="0" data-tip="${y}|Revenue Rs. ${bn(r)} billion. Prizes Rs. ${bn(p)} billion, ${Math.round(p / r * 100)}% of revenue." style="--i:${i}"><em>${[0, 6, 9].includes(i) ? bn(r) : ''}</em><u style="height:${(r / maxY * 100).toFixed(2)}%"><s style="flex:${(r - p).toFixed(0)}"></s><s class="p" style="flex:${p.toFixed(0)}"></s></u><small>${y}</small></div>`).join('')}</div>`;
const table = (cap, head, rows) => `<details class="data"><summary>${cap}</summary><table><thead><tr>${head.map((h) => `<th>${h}</th>`).join('')}</tr></thead><tbody>${rows.map((x) => `<tr>${x.map((c) => `<td>${c}</td>`).join('')}</tr>`).join('')}</tbody></table></details>`;
const nf = (v) => Math.round(v).toLocaleString('en-US');
const fundYears = `<div class="cols10 gold4">${FUND_YEARS.map(([y, v], i) => `<div class="col" tabindex="0" data-tip="${y}|Rs. ${nf(v)} million to the President’s Fund" style="--i:${i}"><em>${bn(v)}</em><u style="height:${(v / 7361 * 100).toFixed(2)}%"><s></s></u><small>${y}</small></div>`).join('')}</div>`;
const raises = `<div class="hbars">${BY_LOTTERY.map(([n, v, sale], i) => `<div tabindex="0" data-tip="${n}|Raised Rs. ${nf(v)} million from Rs. ${nf(sale)} million of ticket sales in 2025." style="--w:${(v / BY_LOTTERY[0][1] * 100).toFixed(1)}%;--i:${i}"><span>${n}</span><u><s></s></u><b>${nf(v)}</b></div>`).join('')}</div>`;
const shade = (c) => (c === 0 ? 0 : c === 1 ? 1 : c < 4 ? 2 : c < 6 ? 3 : c < 12 ? 4 : 5);
const slmap = `<div class="map"><svg viewBox="${MAP.viewBox}" id="map" role="group" aria-label="Distributors by district">${MAP.districts.map((d) => `<path d="${d.path}" class="m${shade(d.count)}" tabindex="0" role="button" aria-label="${d.name}, ${d.count} distributors" data-d="${d.name}" data-tip="${d.name}|${d.count || 'No'} distributor${d.count === 1 ? '' : 's'} listed"/>`).join('')}</svg></div>`;

function page(path, title, desc, body, { theme = '', sub = '' } = {}) {
  const r = path ? '../'.repeat(path.split('/').length) : './';
  const at = path.split('/')[0];
  const html = `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${title}</title><meta name="description" content="${esc(desc)}"><meta name="robots" content="noindex">
<meta name="theme-color" content="#5c0a14"><link rel="icon" href="{r}favicon.svg">
<link rel="preload" href="{r}fonts/latin.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="{r}site.css"><link rel="stylesheet" href="{r}wow.css">
<script>try{const s=localStorage;s.dlbTheme&&(document.documentElement.dataset.theme=s.dlbTheme);s.dlbLang&&(document.documentElement.lang=s.dlbLang)}catch{}</script>
</head>
<body class="${theme}">
<a class="skip" href="#main">Skip to content</a>
<p class="notice">Design concept, not the official DLB website. Always confirm results at <a href="${DLB}">dlb.lk</a></p>
<header class="top"><div class="wrap">
<a class="brand" href="{r}" aria-label="Development Lotteries Board, home"><img src="{r}logo.png" width="174" height="86" alt="DLB Development Lotteries"></a>
<nav id="nav" aria-label="Main">${NAV.map(([k, l]) => { const p = PANELS[k]; return `<div class="mi${p ? ' has' : ''}"><a href="{r}${k}/"${k === at ? ' aria-current="page"' : ''}>${t(k, l)}</a>${p ? `<button aria-expanded="false" aria-label="More in ${l}">${icon('down')}</button><div class="panel ${k}">${p}</div>` : ''}</div>`; }).join('')}</nav>
<div class="tools"><button class="find" id="find" aria-haspopup="dialog">${icon('search')}<span>Search</span><kbd>/</kbd></button>
<div class="langs" role="group" aria-label="Language"><button data-lang="en">EN</button><button data-lang="si" lang="si">සිං</button><button data-lang="ta" lang="ta">த</button></div>
<button class="tool" id="theme" aria-label="Switch light or dark">${icon('theme')}</button></div>
</div></header>
${sub}<main id="main">${body}</main>
<footer class="foot"><div class="wrap">
<div><a class="brand" href="{r}"><img src="{r}logo.png" width="174" height="86" alt="DLB Development Lotteries"></a><p>No 356, Dr Colvin R de Silva Mawatha,<br>Colombo 02, Sri Lanka</p><p><a href="tel:+94114824824">+94 11 482 4824</a><br><a href="mailto:info@dlb.lk">info@dlb.lk</a></p></div>
<div><h2>Play</h2><a href="{r}results/">Results</a><a href="{r}check/">Check a ticket</a><a href="{r}games/">Lotteries and prizes</a><a href="${DLB}apps/">DLB Sweep app</a></div>
<div><h2>The Board</h2><a href="{r}impact/">Where the money goes</a><a href="{r}about/">Our story</a><a href="{r}about/#people">Leadership</a><a href="${DLB}annual_reports/view/en">Annual reports</a><a href="${DLB}tenders/view/en">Tenders</a><a href="${DLB}careers/view/en">Careers</a></div>
<div><h2>Support</h2><a href="{r}help/#claim">Claim a prize</a><a href="{r}help/#contact">Contact</a><a href="{r}help/#report">Report misconduct</a><a href="https://www.facebook.com/developmentLotteriesBoard">Facebook</a><a href="https://www.youtube.com/channel/UCoDHXnBwgNui-gTN870es0A">YouTube</a></div>
</div><p class="wrap fine">Play for fun and within your means. Results and jackpots on this concept were read from dlb.lk on 27 December 2026 and do not update.</p></footer>
<nav class="tabs" aria-label="Quick">${[['', 'home', 'Home'], ['results', 'balls', 'Results'], ['check', 'tick', 'Check'], ['games', 'ticket', 'Lotteries']].map(([k, i, l]) => `<a href="{r}${k ? k + '/' : ''}"${k === at ? ' aria-current="page"' : ''}>${icon(i)}<span>${l}</span></a>`).join('')}<button id="menu" aria-haspopup="dialog">${icon('menu')}<span>Menu</span></button></nav>
<dialog id="sheet" aria-label="Menu"><form method="dialog"><button class="btn plain">Close</button></form><div class="cols"><div><h2>Play</h2><a href="{r}results/">Results</a><a href="{r}check/">Check a ticket</a><a href="{r}games/">All lotteries</a>${GAMES.map((g) => `<a class="mini" href="{r}games/${g.id}/">${plate(g)}${gname(g)}</a>`).join('')}</div><div><h2>The Board</h2><a href="{r}impact/">Impact</a><a href="{r}impact/#years">Ten years of sales</a><a href="{r}about/">Our story</a><a href="{r}about/#people">Leadership</a><a href="{r}about/#news">News</a><h2>Help</h2><a href="{r}help/#claim">Claim a prize</a><a href="{r}help/#faq">Questions</a><a href="{r}help/#agents">Find a distributor</a><a href="{r}help/#contact">Contact</a><a href="{r}help/#report">Report misconduct</a></div></div></dialog>
<dialog id="palette" aria-label="Search"><div class="ask">${icon('search')}<input id="q" type="search" placeholder="A lottery, draw number, date or question" autocomplete="off" aria-controls="hits" aria-label="Search the site"><button id="q-x" aria-label="Close search">Esc</button></div><ul id="hits"></ul><p>Try “2563”, “shanida”, “24 dec” or “claim”.</p></dialog>
<div id="tip" role="tooltip" hidden></div>
<dialog id="replay" aria-label="Draw replay"></dialog>
<script type="module" src="{r}site.js"></script>
</body></html>`.replaceAll('{r}', r);
  fs.mkdirSync(`dist/${path}`, { recursive: true });
  fs.writeFileSync(`dist/${path ? path + '/' : ''}index.html`, html);
}

const ticket = (g) => { const x = latest(g); return `<article class="ticket" style="${tone(g, x.d)}" data-tilt><a href="{r}games/${g.id}/">
<header style="${pal(g)}">${logo(g)}<div><h3>${gname(g)}</h3><small>Draw ${x.n}</small></div></header>
<div class="win">${balls(x)}${extraRow(g)}</div>
<footer><small>${t('jackpot', 'Next jackpot')}</small><strong>${money(D.jackpots[g.id])}</strong></footer></a></article>`; };

const checker = (id = 'kapruka') => `<form class="checker" id="checker" data-start="${id}">
<div class="row"><label><span data-t="lottery">Lottery</span><select id="c-game">${GAMES.map((g) => `<option value="${g.id}" data-g="${g.id}"${g.id === id ? ' selected' : ''}>${g.name}</option>`).join('')}</select></label>
<label><span data-t="draw">Draw</span><select id="c-draw"></select></label></div>
<div class="fields" id="c-fields"></div>
<button class="btn gold" type="submit">${t('checkBtn', 'Check my ticket')}</button>
<div class="verdict" id="c-out" role="status" aria-live="polite"></div></form>`;

const hero = () => { const g = byJackpot[0]; return `<section class="hero stage" id="stage" style="${pal(g)}">
<canvas id="drum" role="img" aria-label="The nine DLB tickets fanned behind a gold draw machine. The chosen lottery’s winning balls sit in front."></canvas>
<div class="wrap"><div class="pitch"><div class="h-logo">${logo(g, false, '', 'id="h-logo" fetchpriority="high"')}</div>
<h1><span class="lead">${t('jackpot', 'Next jackpot')}: <span id="h-name" data-g="${g.id}">${g.name}</span></span><span class="amount" id="h-amt" data-v="${Math.floor(D.jackpots[g.id])}">${money(D.jackpots[g.id])}</span></h1>
<p class="clock"><span id="clock" class="digits" aria-hidden="true"><i>00</i><i>00</i><i>00</i></span><span>${t('countdown', 'to the draw show')}<br><small>Every night at 9.00 pm on Rupavahini</small></span></p>
<p class="acts"><button class="btn gold" data-replay>${icon('play')} <span>Play last night’s draws</span></button><a class="btn glass" id="h-more" href="{r}games/${g.id}/">See the prizes</a></p></div>
<div class="tray"><div id="h-balls">${balls(latest(g))}</div><p><span data-t="lastDraw">Last draw</span> <span id="h-draw">${latest(g).n}, ${nice(LAST)}</span></p></div></div>
<div class="rail" role="group" aria-label="Choose a lottery"><button class="tool" id="tour" aria-label="Pause the tour">${icon('pause')}</button><div>${byJackpot.map((x, i) => `<button data-pick="${x.id}" aria-pressed="${!i}" style="${pal(x)}">${logo(x, true, '', '')}<span>${gname(x)}</span><small>${short(D.jackpots[x.id])}</small></button>`).join('')}</div></div></section>`; };

fs.rmSync('dist', { recursive: true, force: true });
fs.mkdirSync('dist');
fs.cpSync('src', 'dist', { recursive: true });
fs.writeFileSync('dist/.nojekyll', '');

const newsList = (n) => `<ol class="news">${NEWS.slice(0, n).map(([id, d, h, s]) => `<li><a href="${DLB}news_detail/${id}/en">${img('n' + id, '')}<div><time>${d}</time><h3>${h}</h3><p>${s}</p></div></a></li>`).join('')}</ol>`;
const maxC = Math.max(...CHEQUES.map((c) => c.total));
const cheques = `<div class="bars">${CHEQUES.map((c) => `<a href="${DLB}news_detail/${c.id}/en" style="--w:${(c.total / maxC * 100).toFixed(1)}%"><span>${c.when}</span><i></i><strong>${short(c.total)}</strong><small>${c.winners} winners</small></a>`).join('')}</div>`;

const quickly = `<nav class="want" aria-label="I want to"><div class="wrap">${[['results/', 'balls', 'See the results', 'Every draw since 2 December'], ['check/', 'tick', 'Check my ticket', 'Type it in, see the prize'], ['help/#claim', 'ticket', 'Claim a prize', 'Four steps, who to call'], ['help/#agents', 'pin', 'Find a distributor', '84 across the island']].map(([h, i, a, b]) => `<a href="{r}${h}">${icon(i)}<span><b>${a}</b><small>${b}</small></span></a>`).join('')}</div></nav>`;
const checkBand = (h, first) => `<section class="band deep checkband${first ? ' first' : ''}" style="${pal(byJackpot[0])}"><div class="wrap"><div class="where"><div id="c-map">${tmap(byJackpot[0])}</div></div><div><${h}>${t('checkTitle', 'Did your ticket win?')}</${h}><p>Type what is printed on your ticket. The picture shows you where to look.</p>${checker()}</div></div></section>`;
page('', 'Development Lotteries Board', 'Tonight’s jackpots, the latest results and a ticket checker for all nine DLB lotteries.', `${hero()}${quickly}
<section class="band"><div class="wrap"><div class="head"><h2>What was drawn last night</h2><p>${nice(LAST)}, all nine lotteries. Pick a card for its prizes.</p><div class="more2"><button class="btn plain" data-replay>${icon('play')} Play the draws</button>${more('{r}results/', 'All draws')}</div></div>
<div class="tickets">${byJackpot.map(ticket).join('')}</div></div></section>
<section class="xmas" id="special">${img('naththal-wasi', 'DLB’s banner for the Kapruka “Naththal Wasi” special draw: a white car with a red bow, two motorcycles and gifts', 'loading="lazy" class="banner"')}<div class="wrap"><div><h2>Kapruka “Naththal Wasi” special draw</h2><p id="special-when" class="when">Wednesday 30 December 2026</p><p>One Rs. 100 ticket plays the usual Kapruka prizes, two extra prizes of Rs. 10 million, and three special numbers.</p>${ext(DLB + 'news_detail/423/en', 'Read the announcement')}</div>
<div><div class="count" id="special-count" aria-hidden="true"></div><ul class="gifts"><li><b>A motor car</b>Match the 7-digit number</li><li><b>A motorcycle</b>Match the second number, 6 digits</li><li><b>Rs. 100,000</b>Match the third number, 6 digits</li></ul></div></div></section>
<section class="record" id="winners"><div class="wrap"><figure>${img('w62', 'The Kapruka super jackpot winner receives a cheque for Rs. 629,855,919 on stage with DLB officials')}</figure><div><h2>One ticket won over 62 crore</h2><p class="colossal" data-count="629855919">Rs. 629,855,919</p><p>The Kapruka super jackpot, won with a ticket sold in Girandurukotte. DLB calls it the biggest in the island.</p></div></div>
<div class="reel"><div>${[0, 1].map((k) => WINNERS.map(([f, c]) => `<figure${k ? ' aria-hidden="true"' : ''}>${img(f, k ? '' : `Cheque presentation: ${c}`)}<figcaption>${c}</figcaption></figure>`).join('')).join('')}</div></div>
<p class="wrap note">Photos from the ${ext(DLB + 'gallery/view/en', 'DLB gallery')}</p></section>
${checkBand('h2')}
<section class="band tint"><div class="wrap"><div class="head"><h2>Where your Rs. 40 goes</h2><p>${t('moneyTitle', 'Win or not, your ticket helps someone in need.')}</p>${more('{r}impact/', 'See the full picture')}</div>${coins}</div></section>
<section class="band"><div class="wrap"><div class="head"><h2>${t('newsTitle', 'News')}</h2>${more('{r}about/#news', 'All news')}</div>${newsList(5)}<div class="handed"><h3>Prize money handed over at recent ceremonies</h3>${cheques}</div></div></section>
<section class="band app"><div class="wrap split"><div><h2>Carry every draw in your pocket</h2><p>DLB Sweep sells tickets, scans the QR code on a printed ticket and pays winnings to your bank account.</p><p class="acts"><a class="btn deepb" href="https://play.google.com/store/apps/details?id=com.epic.dlbsweep">Google Play</a><a class="btn deepb" href="https://apps.apple.com/lk/app/dlb-sweep/id1416403645">App Store</a></p></div>
<div class="phone" aria-hidden="true"><div>${byJackpot.slice(0, 4).map((g) => `<p style="${pal(g)}">${logo(g)}<span><b>${g.name}</b>${short(D.jackpots[g.id])}</span></p>`).join('')}</div></div></div></section>`);

page('results', 'Lottery results', 'Every DLB draw from 2 to 26 December 2026, by night or by lottery.', `<section class="band first resultsband"><div class="wrap"><div class="head"><h1>${t('results', 'Results')}</h1><form id="jump-no"><label>Draw number<input id="f-no" inputmode="numeric" placeholder="${latest(GAMES[0]).n}"></label><button class="btn plain">Go</button></form></div>
<div class="gamebar" role="group" aria-label="Lottery"><button data-f="" aria-pressed="true">All lotteries</button>${byJackpot.map((g) => `<button data-f="${g.id}" aria-pressed="false">${plate(g)}${gname(g)}</button>`).join('')}</div>
<div class="twocol"><div class="calbox"><h2 id="cal-title">December 2026</h2><div class="cal" id="cal"></div><p class="note" id="cal-note"></p></div>
<div><div class="nighthead"><button class="tool" id="prev" aria-label="Previous night">${icon('left')}</button><h2 id="night" aria-live="polite">${nice(LAST)}</h2><button class="tool" id="next" aria-label="Next night">${icon('arrow')}</button></div><p class="playnight"><button class="btn gold" data-replay="night">${icon('play')} <span>Play this night’s draws</span></button></p><div id="list" class="list"><noscript>${GAMES.map((g) => `<p>${g.name} ${latest(g).n} ${balls(latest(g))}</p>`).join('')}</noscript></div></div></div>
<p class="note">Looking for an older draw? ${ext(DLB + 'result/en', 'Search the full archive on dlb.lk')}</p></div></section>${nextStep([['check/', 'Check a ticket', 'Type your numbers and see the prize'], ['games/', 'See every prize', 'All nine lotteries, side by side']])}`);

page('check', 'Check a ticket', 'Type the numbers on your DLB ticket and see which prize they match.', `${checkBand('h1', true)}
<section class="band"><div class="wrap duo"><div><h2>If you have won</h2><p>Keep the ticket safe, then <a href="{r}help/#claim">follow the four claim steps</a>.</p></div><p class="note">This checker is a guide built on the prize tables published by DLB, for draws from 2 to 26 December 2026. Only DLB can confirm a win. Lucky Chance, Super Cash and special-draw numbers are not covered.</p></div></section>`);

const DL = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
page('games', 'Lotteries and prizes', 'All nine DLB lotteries: jackpots to scale and the ticket colour for every night.', `<section class="band first accband"><div class="wrap"><h1>Nine lotteries, every night</h1><p class="intro">Pick one to see its prizes, its ticket and its results.</p></div><div class="acc">${byJackpot.map((g) => `<a href="{r}games/${g.id}/" style="${pal(g)}">${art(g, '', '')}${logo(g, false)}<span class="cap"><b>${gname(g)}</b><small>${g.pick}</small><strong>${short(D.jackpots[g.id])}</strong></span></a>`).join('')}</div></section>
<section class="band jackband"><div class="wrap"><h2>The next jackpots, drawn to scale</h2><p class="intro">Each ball’s area is the size of its jackpot.</p>
<div class="scale">${byJackpot.map((g, i) => `<a href="{r}games/${g.id}/" style="${tone(g, NEXT)};--s:${Math.sqrt(D.jackpots[g.id] / D.jackpots.kapruka).toFixed(4)};--i:${i};${pal(g)}"><i>${logo(g)}</i><b>${gname(g)}</b><span>${short(D.jackpots[g.id])}</span></a>`).join('')}</div></div></section>
<section class="band" id="week"><div class="wrap"><div class="head"><h2>The week in tickets</h2><p>Every lottery is drawn every night, and each night has its own ticket colour. Pick a ticket to see its latest result.</p></div>
<div class="weekgrid"><div class="wh"><span></span>${DL.map((d) => `<b>${d}</b>`).join('')}</div>${byJackpot.map((g) => `<div class="wr"><a href="{r}games/${g.id}/">${plate(g)}<strong>${gname(g)}</strong><small>${g.pick}</small></a>${g.days.map((c, k) => { const x = D.draws[g.id].find((q) => dow(q.d) === k); return `<a class="tkt" href="{r}results/?game=${g.id}&date=${x.d}" style="--t:${g.hex[k]};--ti:${inkOn(g.hex[k])};--i:${k}" aria-label="${g.name}, ${DAYS[k]}, ${colour(c)}" data-tip="${g.name}, ${DAYS[k]}|A ${colour(c)} ticket. Latest: draw ${x.n}, ${[x.sign, x.letter, ...x.nums, x.special].filter(Boolean).join(' ')}"><span>${DL[k][0]}</span></a>`; }).join('')}</div>`).join('')}</div></div></section>${nextStep([['check/', 'Check a ticket', 'Type your numbers and see the prize'], ['results/', 'Latest results', 'Every draw, night by night']])}`);

for (const g of GAMES) {
  const i = byJackpot.indexOf(g), next = byJackpot[(i + 1) % byJackpot.length], prev = byJackpot[(i + 8) % 9], x = latest(g);
  const sub = `<nav class="sub games" aria-label="Lotteries"><div class="wrap">${byJackpot.map((o) => `<a href="{r}games/${o.id}/"${o === g ? ' aria-current="page"' : ''}>${plate(o)}${gname(o)}</a>`).join('')}</div></nav>`;
  page(`games/${g.id}`, `${g.name} lottery`, `${g.name}: ${g.pick}. Prizes, ticket colours and recent results.`, `<section class="gamehead stage" style="${pal(g)}"><div class="wrap"><div><p class="crumb"><a href="{r}games/">${t('games', 'Lotteries')}</a></p><h1><span class="h-logo">${logo(g, false, '', 'id="lotlogo"')}</span><span class="gn">${gname(g)}</span></h1><p class="intro">${g.pick}. ${g.line}</p><small class="lab">${t('jackpot', 'Next jackpot')}</small><strong class="amount">${money(D.jackpots[g.id])}</strong><p class="acts"><a class="btn gold" href="{r}check/?game=${g.id}">${t('check', 'Check a ticket')}</a><a class="btn glass" href="#try">See the prizes</a></p></div>
<div class="herot">${tmap(g, 'fetchpriority="high"')}</div></div><div class="laststrip"><div class="wrap"><span>Draw ${x.n}<small>${nice(LAST)}</small></span>${balls(x)}${extraRow(g)}<button class="btn glass" data-replay="${g.id}">${icon('play')} Replay</button></div></div></section>
<section class="band" id="read"><div class="wrap readt"><div>${tmap(g)}</div><div><h2>Read your ticket</h2><p>What each part means. Point at a line to find it on the ticket.</p><ol class="parts">${PARTS[g.id].map(([, n, d], i) => `<li tabindex="0" data-i="${i}"><b>${n}</b><span>${d}</span></li>`).join('')}</ol></div></div></section>
<section class="band tint" id="try"><div class="wrap"><div class="head"><h2>Tap balls to see what they win</h2><p>This is the line drawn on ${nice(LAST)}. Light up the ones a ticket has matched.</p></div>
<div class="explore" id="explore" data-game="${g.id}"><div class="line3"></div><p class="pay" role="status"></p><ol class="ladder">${g.tiers.map(([l, p], k) => `<li style="--w:${(Math.log10(p / 20) / Math.log10(g.tiers[0][1] / 20) * 100).toFixed(1)}%"><button data-tier="${k}"><span>${l}</span><b>${money(p)}${k ? '' : ' <small>or jackpot</small>'}</b></button></li>`).join('')}</ol></div></div></section>
${g.digits ? '' : `<section class="band"><div class="wrap"><div class="head"><h2>Where the numbers landed</h2><p>Each row is one night, each dot a number drawn. There is no pattern to follow: every draw starts fresh, so past numbers say nothing about the next.</p></div><div id="field" data-game="${g.id}"></div></div></section>`}
<section class="weekart" style="${pal(g)}">${art(g, `DLB’s picture of all seven ${g.name} tickets, one colour for each night`)}<ul class="nights">${g.days.map((c, k) => `<li style="--t:${g.hex[k]}"><span>${DAYS[k]}</span><small>${colour(c)}</small></li>`).join('')}</ul></section>
<section class="band"><div class="wrap"><div class="head"><h2>Recent draws</h2>${more(`{r}results/?game=${g.id}`, 'See the calendar')}</div><div class="list">${D.draws[g.id].slice(0, 7).map((q) => `<div class="drawrow two" style="${tone(g, q.d)}"><span><b>${q.n}</b><small>${nice(q.d)}</small></span>${balls(q)}</div>`).join('')}</div></div></div></section>${nextStep([[`games/${prev.id}/`, prev.name, 'Previous lottery, ' + short(D.jackpots[prev.id])], [`games/${next.id}/`, next.name, 'Next lottery, ' + short(D.jackpots[next.id])]])}`, { sub });
}

page('impact', 'Where the money goes', 'Where every Rs. 40 of DLB ticket sales goes, with ten years of audited figures.', `<section class="band first deep"><div class="wrap"><h1>${t('moneyTitle', 'Win or not, your ticket helps someone in need.')}</h1><p class="colossal">Rs. 40,598 million</p><p class="intro">Sent to the President’s Fund in 42 years. In 2025 alone it was Rs. 7,361 million, the most in a year since at least 2022.</p></div></section>
<section class="band" id="rupees"><div class="wrap"><div class="head"><h2>Where your Rs. 40 goes</h2><p>In 2025 people spent Rs. 42.8 billion on DLB tickets. This is every Rs. 40 of it.</p></div>${coins}</div></section>
<section class="band tint" id="years"><div class="wrap duo wideleft"><div><h2>Sales have nearly tripled in ten years</h2><p>Yearly revenue after VAT, in Rs. billion.</p>${years}${table('Show the ten years as a table', ['Year', 'Revenue, Rs. million', 'Prizes, Rs. million'], TEN_YEARS.map(([y, a, b]) => [y, nf(a), nf(b)]))}</div>
<div><h2>The Fund’s share has more than doubled since 2022</h2><p>Sent to the President’s Fund each year since 2022, in Rs. billion.</p>${fundYears}</div></div></section>
<section class="band" id="lotteries"><div class="wrap duo"><div><h2>Kapruka raises the most</h2><p>What each lottery earned for the Fund in 2025, in Rs. million. Waasi started in October 2026, so it is not here yet.</p></div>${raises}</div></section>
<section class="band deep" id="people"><div class="wrap photo"><figure>${img('students', 'Three graduates in gowns holding their certificates, from dlb.lk')}</figure><div><h2>The people behind every sale</h2><dl class="facts"><div><dt>289,137</dt><dd>scholarships for students in need, from the Board’s founding to 2018</dd></div><div><dt>20,000+</dt><dd>sales assistants earning a living from tickets</dd></div><div><dt>2,500+</dt><dd>sales agents across the island</dd></div><div><dt>550</dt><dd>differently abled people in work, nearly</dd></div></dl></div></div></section>
<section class="band"><div class="wrap duo"><div><h2>And to the winners</h2><p>Totals from recent cheque ceremonies.</p></div>${cheques}</div><p class="wrap note">Figures as published by DLB. ${ext(DLB + 'contributions/en', 'Contributions')} ${ext(DLB + 'annual_reports/view/en', 'Annual reports')}</p></section>${nextStep([['about/', 'Our story', 'From one office in 1983 to nine nightly draws'], ['games/', 'The lotteries', 'Nine jackpots, drawn to scale']])}`, { sub: spy([['rupees', 'Rs. 40'], ['years', 'Ten years'], ['lotteries', 'By lottery'], ['people', 'People']]) });

page('about', 'About DLB', 'The story, values and leadership of the Development Lotteries Board since 1983.', `<section class="band first"><div class="wrap"><h1>Raising funds for the public since 1983</h1><p class="intro">Our vision is to be the premier fortune making public entity in Sri Lanka. Our mission is to run innovative, attractive lotteries with state of the art technology, upholding trust and serving every stakeholder well.</p></div></section>
<section class="band deep" id="story"><div class="wrap"><h2>The story so far</h2><ol class="story">${TIMELINE.map(([y, h, p]) => `<li><b>${y}</b><div><h3>${h}</h3><p>${p}</p></div></li>`).join('')}</ol></div></section>
<section class="band" id="values"><div class="wrap"><h2>What we hold to</h2><dl class="values">${VALUES.map(([a, b]) => `<div><dt>${a}</dt><dd>${b}</dd></div>`).join('')}</dl></div></section>
<section class="band tint" id="people"><div class="wrap"><h2>Board of directors</h2><ul class="faces big">${BOARD.map(([a, b], i) => `<li>${img('p' + i, '')}<b>${a}</b><span>${b}</span></li>`).join('')}</ul><h2>Management</h2><ul class="faces">${TEAM.map(([a, b], i) => `<li>${img('p' + (i + 5), '')}<b>${a}</b><span>${b}</span></li>`).join('')}</ul></div></section>
<section class="band" id="news"><div class="wrap"><h2>${t('newsTitle', 'News')}</h2>${newsList(5)}<div class="docs"><h2>Documents</h2><p>Annual reports in Sinhala, Tamil and English, open tenders and vacancies are published on dlb.lk.</p><p class="stack">${ext(DLB + 'annual_reports/view/en', 'Annual reports')}${ext(DLB + 'tenders/view/en', 'Tenders')}${ext(DLB + 'careers/view/en', 'Careers')}${ext(DLB + 'gallery/view/en', 'Gallery')}</p></div></div></section>${nextStep([['impact/', 'Where the money goes', 'Every Rs. 40, coin by coin'], ['help/#contact', 'Contact', 'Call, write or visit']])}`, { sub: spy([['story', 'Story'], ['values', 'Values'], ['people', 'Leadership'], ['news', 'News']]) });

page('help', 'Help and contact', 'How to claim a DLB prize, find an agent, contact the Board or report misconduct.', `<section class="band first"><div class="wrap"><h1>How can we help?</h1><p class="intro">Claims, questions, distributors and contacts, all on this page.</p></div></section>
<section class="band deep" id="claim"><div class="wrap"><h2>Claim a prize</h2><ol class="claim"><li><h3>Check it</h3><p>Match your ticket to the draw number, here or in the Sweep app.</p></li><li><h3>Keep it safe</h3><p>Keep the original ticket flat, dry and unmarked.</p></li><li><h3>Call first</h3><p>Ring <a href="tel:+94114824824">011 482 4824</a>. Ask where your prize is paid, what to bring and the last date to claim.</p></li><li><h3>Collect</h3><p>Bought in the Sweep app? Withdraw winnings to your bank account from the app.</p></li></ol></div></section>
<section class="band" id="faq"><div class="wrap duo"><h2>Questions people ask</h2><div class="faq">${FAQ.map(([q, a]) => `<details><summary>${q}</summary><p>${a}</p></details>`).join('')}</div></div></section>
<section class="band deep" id="agents"><div class="wrap split"><div><h2>Find a distributor</h2><p>Distributors supply the agents who sell tickets. Pick your district on the map or in the list.</p><label class="pick">District<select id="d-pick"><option value="">Choose a district</option>${MAP.districts.map((d) => d.name).sort().map((n) => `<option>${n}</option>`).join('')}</select></label><p class="dout" id="d-out" role="status"><strong>84</strong> distributors listed across the island</p><div class="ramp" aria-hidden="true"><span>None</span>${[0, 1, 2, 3, 4, 5].map((n) => `<i class="m${n}"></i>`).join('')}<span>17</span></div>${ext(DLB + 'our_agents/view/en', 'Names and addresses on dlb.lk')}<p class="note">Counted from DLB’s list on 27 December 2026. District outlines by svg-maps, CC BY 4.0.</p></div>${slmap}</div></section>
<section class="band" id="contact"><div class="wrap"><h2>Contact</h2><div class="contact"><a href="tel:+94114824824">${icon('phone')}<b>+94 11 482 4824</b><span>Call the Board</span></a><a href="mailto:info@dlb.lk">${icon('mail')}<b>info@dlb.lk</b><span>Write to us</span></a><a href="https://www.google.com/maps/search/?api=1&query=Development+Lotteries+Board+Colombo">${icon('pin')}<b>No 356, Dr Colvin R de Silva Mawatha</b><span>Colombo 02, open in Maps</span></a></div></div></section>
<section class="band tint" id="report"><div class="wrap duo"><h2>Report misconduct</h2><div><p>The Internal Affairs Unit looks into misconduct, policy violations and ethical concerns. Reports are confidential, and people who report in good faith are protected from retaliation.</p><p class="stack"><a class="more" href="tel:+94114824829">Call 011 482 4829</a><a class="more" href="https://wa.me/94740321652">WhatsApp 074 032 1652</a><a class="more" href="mailto:iau@dlb.lk">iau@dlb.lk</a></p></div></div></section>`, { sub: spy([['claim', 'Claim a prize'], ['faq', 'Questions'], ['agents', 'Find a distributor'], ['contact', 'Contact'], ['report', 'Report misconduct']]) });

const INDEX = [['Results', 'Every draw, night by night', 'results/'], ['Check a ticket', 'See what your numbers win', 'check/'], ['All lotteries', 'Jackpots and ticket colours', 'games/'], ['Where your Rs. 40 goes', 'Prizes, sellers, the President’s Fund', 'impact/#rupees'], ['Ten years of sales', 'Revenue, prizes and profit', 'impact/#years'], ['Our story', 'Since 1983', 'about/#story'], ['Leadership', 'Board of directors and management', 'about/#people'], ['News', 'Cheques, awards and launches', 'about/#news'], ['Claim a prize', 'Four steps', 'help/#claim'], ['Find a distributor', 'By district, agents, shops', 'help/#agents'], ['Contact', 'Phone, email and address', 'help/#contact'], ['Report misconduct', 'Internal Affairs Unit, complaint', 'help/#report'], ...FAQ.map(([q, a]) => [q, a, 'help/#faq'])];
// Data the browser needs
const slim = GAMES.map(({ id, name, si, ta, count, letter, special, sign, digits, hex, tiers }) => ({ id, name, si, ta, count, letter, special, sign, digits, days: hex.map((c) => [c, inkOn(c)]), tiers, pal: STAGE[id], L: IMG[id][0], T: IMG[id][1] }));
fs.writeFileSync('dist/data.js', `export const GAMES=${JSON.stringify(slim)};\nexport const DRAWS=${JSON.stringify(D.draws)};\nexport const JACKPOTS=${JSON.stringify(D.jackpots)};\nexport const SIGNS=${JSON.stringify(SIGNS)};\nexport const WORDS=${JSON.stringify(WORDS)};\nexport const EXTRA=${JSON.stringify(EXTRA)};\nexport const PARTS=${JSON.stringify(PARTS)};\nexport const PAGES=${JSON.stringify(INDEX)};\nexport const DISTRICTS=${JSON.stringify(Object.fromEntries(MAP.districts.map((d) => [d.name, d.count])))};\n`);
fs.writeFileSync('dist/404.html', fs.readFileSync('dist/index.html', 'utf8').replace(/<main[\s\S]*<\/main>/, '<main id="main"><section class="band first"><div class="wrap"><h1>That page is not here</h1><p class="intro">Try the results or the ticket checker from the menu.</p></div></section></main>'));
console.log('Built', fs.readdirSync('dist', { recursive: true }).filter((f) => f.endsWith('.html')).length, 'pages');
