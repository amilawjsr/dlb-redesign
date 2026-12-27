// Builds the static site into dist/. No dependencies: node build.mjs
import fs from 'fs';
import { GAMES, HEX, COLOR_NAME, SIGNS, CHEQUES, NEWS, TIMELINE, VALUES, BOARD, TEAM, WORDS } from './data/content.mjs';
const D = JSON.parse(fs.readFileSync('data/draws.json', 'utf8'));
const DLB = 'https://www.dlb.lk/';
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const money = (n) => 'Rs. ' + Math.floor(n).toLocaleString('en-US');
const short = (n) => (n >= 1e6 ? `Rs. ${+(n / 1e6).toFixed(1)} million` : money(n));
const DAYS = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];
const dow = (d) => (new Date(d + 'T00:00Z').getUTCDay() + 6) % 7;
const nice = (d) => new Date(d + 'T00:00Z').toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'long', timeZone: 'UTC' });
const inkOn = (hex) => { const v = [1, 3, 5].map((i) => parseInt(hex.substr(i, 2), 16) / 255).map((c) => (c <= .03928 ? c / 12.92 : ((c + .055) / 1.055) ** 2.4)); const l = .2126 * v[0] + .7152 * v[1] + .0722 * v[2]; return 1.05 / (l + .05) > (l + .05) / .0555 ? '#fff' : '#2b1a1d'; };
const tone = (g, d) => { const h = HEX[g.days[dow(d)]]; return `--t:${h};--ti:${inkOn(h)}`; };
const colour = (c) => COLOR_NAME[c] || c;
const t = (key, en) => `<span data-t="${key}">${en}</span>`;
const gname = (g) => `<span data-g="${g.id}">${g.name}</span>`;
const latest = (g) => D.draws[g.id][0];
const LAST = latest(GAMES[0]).d;
const byJackpot = [...GAMES].sort((a, b) => D.jackpots[b.id] - D.jackpots[a.id]);

export const balls = (x) => `<span class="balls">${x.sign ? `<b class="ball sign">${x.sign}</b>` : ''}${x.letter ? `<b class="ball letter">${x.letter}</b>` : ''}${x.nums.map((n) => `<b class="ball">${n}</b>`).join('')}${x.special ? `<b class="ball super" title="Super number">${x.special}</b>` : ''}</span>`;

const I = { // 24px line icons
  arrow: '<path d="M5 12h14m-6-6 6 6-6 6"/>', menu: '<path d="M4 7h16M4 12h16M4 17h16"/>', theme: '<path d="M12 3a9 9 0 1 0 9 9 7 7 0 0 1-9-9z"/>',
  phone: '<path d="M6 3h4l2 5-3 2a12 12 0 0 0 5 5l2-3 5 2v4a2 2 0 0 1-2 2A17 17 0 0 1 4 5a2 2 0 0 1 2-2z"/>', mail: '<path d="M3 6h18v12H3zM3 7l9 7 9-7"/>', pin: '<path d="M12 21s7-6.5 7-12a7 7 0 0 0-14 0c0 5.500 7 12 7 12z"/><circle cx="12" cy="9" r="2.500"/>', out: '<path d="M9 5H5v14h14v-4M13 5h6v6M19 5l-9 9"/>',
};
const icon = (n) => `<svg class="i" viewBox="0 0 24 24" aria-hidden="true">${I[n]}</svg>`;
const more = (href, label) => `<a class="more" href="${href}">${label} ${icon('arrow')}</a>`;
const ext = (href, label) => `<a class="more" href="${href}" rel="noopener">${label} ${icon('out')}</a>`;

const NAV = [['results', 'Results'], ['check', 'Check a ticket'], ['games', 'Lotteries'], ['impact', 'Impact'], ['about', 'About'], ['help', 'Help']];

function page(path, title, desc, body, { theme = '' } = {}) {
  const r = path ? '../'.repeat(path.split('/').length) : './';
  const at = path.split('/')[0];
  const html = `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${title}</title><meta name="description" content="${esc(desc)}"><meta name="robots" content="noindex">
<meta name="theme-color" content="#5c0a14"><link rel="icon" href="{r}favicon.svg">
<link rel="preload" href="{r}fonts/latin.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="{r}site.css">
<script>try{const s=localStorage;s.dlbTheme&&(document.documentElement.dataset.theme=s.dlbTheme);s.dlbLang&&(document.documentElement.lang=s.dlbLang)}catch{}</script>
</head>
<body class="${theme}">
<a class="skip" href="#main">Skip to content</a>
<p class="notice">Design concept, not the official DLB website. Always confirm results at <a href="${DLB}">dlb.lk</a></p>
<header class="top"><div class="wrap">
<a class="brand" href="{r}" aria-label="Development Lotteries Board, home"><img src="{r}logo.png" width="174" height="86" alt="DLB Development Lotteries"></a>
<button class="tool menu" aria-expanded="false" aria-controls="nav" aria-label="Menu">${icon('menu')}</button>
<nav id="nav" aria-label="Main">${NAV.map(([k, l]) => `<a href="{r}${k}/"${k === at ? ' aria-current="page"' : ''}>${t(k, l)}</a>`).join('')}</nav>
<div class="tools"><div class="langs" role="group" aria-label="Language"><button data-lang="en">EN</button><button data-lang="si" lang="si">සිං</button><button data-lang="ta" lang="ta">த</button></div>
<button class="tool" id="theme" aria-label="Switch light or dark">${icon('theme')}</button></div>
</div></header>
<main id="main">${body}</main>
<footer class="foot"><div class="wrap">
<div><a class="brand" href="{r}"><img src="{r}logo.png" width="174" height="86" alt="DLB Development Lotteries"></a><p>No 356, Dr Colvin R de Silva Mawatha,<br>Colombo 02, Sri Lanka</p><p><a href="tel:+94114824824">+94 11 482 4824</a><br><a href="mailto:info@dlb.lk">info@dlb.lk</a></p></div>
<div><h2>Play</h2><a href="{r}results/">Results</a><a href="{r}check/">Check a ticket</a><a href="{r}games/">Lotteries and prizes</a><a href="${DLB}apps/">DLB Sweep app</a></div>
<div><h2>The Board</h2><a href="{r}impact/">Where the money goes</a><a href="{r}about/">Our story</a><a href="{r}about/#people">Leadership</a><a href="${DLB}annual_reports/view/en">Annual reports</a><a href="${DLB}tenders/view/en">Tenders</a><a href="${DLB}careers/view/en">Careers</a></div>
<div><h2>Support</h2><a href="{r}help/#claim">Claim a prize</a><a href="{r}help/#contact">Contact</a><a href="{r}help/#report">Report misconduct</a><a href="https://www.facebook.com/developmentLotteriesBoard">Facebook</a><a href="https://www.youtube.com/channel/UCoDHXnBwgNui-gTN870es0A">YouTube</a></div>
</div><p class="wrap fine">Play for fun and within your means. Results and jackpots on this concept were read from dlb.lk on 27 December 2026 and do not update.</p></footer>
<script type="module" src="{r}site.js"></script>
</body></html>`.replaceAll('{r}', r);
  fs.mkdirSync(`dist/${path}`, { recursive: true });
  fs.writeFileSync(`dist/${path ? path + '/' : ''}index.html`, html);
}

const ticket = (g) => { const x = latest(g); return `<article class="ticket" style="${tone(g, x.d)}"><a href="{r}games/${g.id}/">
<header><h3>${gname(g)}</h3><small>No. ${x.n}</small></header>
<div class="win">${balls(x)}</div>
<footer><small>${t('jackpot', 'Next jackpot')}</small><strong>${money(D.jackpots[g.id])}</strong></footer></a></article>`; };

const checker = (id = 'kapruka') => `<form class="checker" id="checker" data-start="${id}">
<div class="row"><label><span data-t="lottery">Lottery</span><select id="c-game">${GAMES.map((g) => `<option value="${g.id}" data-g="${g.id}"${g.id === id ? ' selected' : ''}>${g.name}</option>`).join('')}</select></label>
<label><span data-t="draw">Draw</span><select id="c-draw"></select></label></div>
<div class="fields" id="c-fields"></div>
<button class="btn gold" type="submit">${t('checkBtn', 'Check my ticket')}</button>
<div class="verdict" id="c-out" role="status" aria-live="polite"></div></form>`;

const hero = () => { const g = byJackpot[0]; return `<section class="hero"><div class="wrap">
<div class="pitch"><h1><span class="lead">${t('jackpot', 'Next jackpot')}: <span id="h-name" data-g="${g.id}">${g.name}</span></span><span class="amount" id="h-amt" data-v="${Math.floor(D.jackpots[g.id])}">${money(D.jackpots[g.id])}</span></h1>
<p class="clock"><span id="clock" class="digits" aria-hidden="true">00:00:00</span><span>${t('countdown', 'to the draw show')}<br><small>Every night, 9.00 pm on Rupavahini. Tamil at 9.30 pm on Nethra TV.</small></span></p>
<p class="acts"><a class="btn gold" href="{r}results/">${t('seeResults', 'See the results')}</a><a class="btn line" href="{r}check/">${t('check', 'Check a ticket')}</a></p></div>
<div class="machine"><canvas id="drum" role="img" aria-label="A glass drum of tumbling lottery balls"></canvas>
<div class="tray"><p><span data-t="lastDraw">Last draw</span> <span id="h-draw">${latest(g).n}, ${nice(LAST)}</span></p><div id="h-balls">${balls(latest(g))}</div></div></div>
</div><div class="picker" role="group" aria-label="Choose a lottery"><div>${byJackpot.map((x, i) => `<button data-pick="${x.id}" aria-pressed="${!i}" style="${tone(x, LAST)}">${gname(x)}</button>`).join('')}</div></div></section>`; };

const flow = `<svg class="flow" viewBox="0 0 1120 330" role="img" aria-label="Your ticket funds prizes. The profit goes to the President's Fund, which supports people in need and scholarships.">
<path class="pipe" d="M210 165H420M560 165H740M860 165C930 165 910 80 980 80M860 165C930 165 910 250 980 250"/><path class="run" d="M210 165H420M560 165H740M860 165C930 165 910 80 980 80M860 165C930 165 910 250 980 250"/>
<g class="tk"><path d="M40 105h170v42a18 18 0 0 0 0 36v42H40v-42a18 18 0 0 0 0-36z"/><path class="dash" d="M165 112v106"/><circle cx="72" cy="165" r="13"/><circle cx="104" cy="165" r="13"/><circle cx="136" cy="165" r="13"/></g>
<circle class="node" cx="490" cy="165" r="70"/><path class="gl" d="M462 182h56M468 182v-26M490 182v-26M512 182v-26M458 152l32-20 32 20z"/>
<circle class="node g" cx="800" cy="165" r="62"/><path class="gl d" d="M800 190c-32-22-34-46-15-48 9-1 15 9 15 9s6-10 15-9c19 2 17 26-15 48z"/>
<circle class="node" cx="1030" cy="80" r="50"/><path class="gl" d="M1030 58v44M1008 80h44"/><circle class="node" cx="1030" cy="250" r="50"/><path class="gl" d="M1002 244l28-13 28 13-28 13zM1013 250v14c10 8 24 8 34 0v-14"/></svg>
<ol class="flowkey"><li><b>Your ticket</b>Bought from an agent or in the app.</li><li><b>The Board</b>Pays prizes, sellers and running costs.</li><li><b>The President’s Fund</b>Receives all of DLB’s profit.</li><li><b>People</b>Patients, students and families in need.</li></ol>`;

fs.rmSync('dist', { recursive: true, force: true });
fs.mkdirSync('dist');
fs.cpSync('src', 'dist', { recursive: true });
fs.writeFileSync('dist/.nojekyll', '');

const newsList = (n) => `<ol class="news">${NEWS.slice(0, n).map(([id, d, h, s]) => `<li><time>${d}</time><a href="${DLB}news_detail/${id}/en"><h3>${h}</h3><p>${s}</p></a></li>`).join('')}</ol>`;
const maxC = Math.max(...CHEQUES.map((c) => c.total));
const cheques = `<div class="bars">${CHEQUES.map((c) => `<a href="${DLB}news_detail/${c.id}/en" style="--w:${(c.total / maxC * 100).toFixed(1)}%"><span>${c.when}</span><i></i><strong>${short(c.total)}</strong><small>${c.winners} winners</small></a>`).join('')}</div>`;

page('', 'Development Lotteries Board', 'Tonight’s jackpots, the latest results and a ticket checker for all nine DLB lotteries.', `${hero()}
<section class="band"><div class="wrap"><div class="head"><h2>${t('resultsTitle', 'Latest results')}</h2><p>${nice(LAST)}. Each card wears the colour of that night’s printed ticket.</p>${more('{r}results/', 'All draws')}</div>
<div class="tickets">${byJackpot.map(ticket).join('')}</div></div></section>
<section class="band deep"><div class="wrap split"><div><h2>${t('checkTitle', 'Did your ticket win?')}</h2><p>Pick the lottery and the draw, type what is printed on your ticket, and see the prize it matches. It covers every draw from 2 to 26 December.</p></div>${checker()}</div></section>
<section class="band special" id="special"><div class="wrap split"><div class="bigticket" aria-hidden="true"><div class="stub"><span>Rs.</span>100</div><div class="face"><b>Naththal Wasi</b><span>Kapruka special draw</span><div class="tree">${[1, 2, 3, 4].map((n) => `<span>${'<i></i>'.repeat(n)}</span>`).join('')}</div><em>30.12.2026</em></div></div>
<div><h2>Kapruka “Naththal Wasi” special draw</h2><p class="when" id="special-when">Wednesday 30 December 2026</p><p>One Rs. 100 ticket plays the usual Kapruka prizes, two extra prizes of Rs. 10 million, and three special numbers.</p>
<ul class="gifts"><li><b>A motor car</b>Match the 7-digit number</li><li><b>A motorcycle</b>Match the second number, 6 digits</li><li><b>Rs. 100,000</b>Match the third number, 6 digits</li></ul>${ext(DLB + 'news_detail/423/en', 'Read the announcement')}</div></div></section>
<section class="band"><div class="wrap"><div class="head"><h2>${t('moneyTitle', 'Win or not, your ticket helps someone in need.')}</h2><p>In 42 years DLB has sent <strong>Rs. 40,598 million</strong> to the President’s Fund.</p>${more('{r}impact/', 'Follow the money')}</div>${flow}</div></section>
<section class="band tint"><div class="wrap duo"><div><h2>Prize money handed over</h2><p>Totals from recent cheque ceremonies.</p>${cheques}</div><div><h2>${t('newsTitle', 'News')}</h2>${newsList(4)}</div></div></section>
<section class="band app"><div class="wrap split"><div><h2>Carry every draw in your pocket</h2><p>DLB Sweep sells tickets, scans the QR code on a printed ticket and pays winnings to your bank account.</p><p class="acts"><a class="btn deepb" href="https://play.google.com/store/apps/details?id=com.epic.dlbsweep">Google Play</a><a class="btn deepb" href="https://apps.apple.com/lk/app/dlb-sweep/id1416403645">App Store</a></p></div>
<div class="phone" aria-hidden="true"><div>${byJackpot.slice(0, 4).map((g) => `<p style="${tone(g, LAST)}"><b>${g.name}</b>${short(D.jackpots[g.id])}</p>`).join('')}</div></div></div></section>`);

page('results', 'Lottery results', 'Every DLB draw from 2 to 26 December 2026, by lottery, date or draw number.', `<section class="band first"><div class="wrap"><h1>${t('results', 'Results')}</h1><p class="intro">Nine lotteries, every night. Filter by lottery and date, or type a draw number.</p>
<form class="filters" id="filters"><label>${t('lottery', 'Lottery')}<select id="f-game"><option value="" data-t="all">All</option>${GAMES.map((g) => `<option value="${g.id}" data-g="${g.id}">${g.name}</option>`).join('')}</select></label>
<label>Date<input type="date" id="f-date" min="2026-12-02" max="${LAST}"></label><label>Draw number<input id="f-no" inputmode="numeric" placeholder="${latest(GAMES[0]).n}"></label><button type="reset" class="btn plain">Clear</button></form>
<p id="f-count" role="status"></p><div id="list" class="list"><noscript>${GAMES.map((g) => `<p>${g.name} ${latest(g).n} ${balls(latest(g))}</p>`).join('')}</noscript></div>
<button class="btn plain wide" id="f-more" hidden>Show earlier draws</button><p class="note">Looking for an older draw? ${ext(DLB + 'result/en', 'Search the full archive on dlb.lk')}</p></div></section>`);

page('check', 'Check a ticket', 'Type the numbers on your DLB ticket and see which prize they match.', `<section class="band first deep tall"><div class="wrap split"><div><h1>${t('checkTitle', 'Did your ticket win?')}</h1><p class="intro">Type what is printed on your ticket. The result shows the highest prize your numbers match.</p><ol class="steps"><li>Pick the lottery and the draw number printed on the ticket.</li><li>Enter the letter, sign or numbers in the order printed.</li><li><span>If it matches, keep the ticket safe and <a href="{r}help/#claim">read how to claim</a>.</span></li></ol></div>${checker()}</div></section>
<section class="band"><div class="wrap"><p class="note">This checker is a guide built on the prize tables published by DLB. Only DLB can confirm a win. Special-draw and second-chance numbers are not covered.</p></div></section>`);

page('games', 'Lotteries and prizes', 'All nine DLB lotteries, how to play each and what every match pays.', `<section class="band first"><div class="wrap"><h1>${t('games', 'Lotteries')}</h1><p class="intro">All nine are drawn every night of the week. The colour of the ticket tells you which night.</p>
<div class="games">${byJackpot.map((g) => `<a href="{r}games/${g.id}/"><h2>${gname(g)}</h2><p>${g.pick}</p><div class="week" aria-hidden="true">${g.days.map((c) => `<i style="background:${HEX[c]}"></i>`).join('')}</div><p class="top-prize"><small>${t('jackpot', 'Next jackpot')}</small>${short(D.jackpots[g.id])}</p></a>`).join('')}</div></div></section>`);

for (const g of GAMES) {
  const top = g.tiers[0][1]; const lg = (v) => (Math.log10(v / 30) / Math.log10(top / 30) * 100).toFixed(1);
  const i = byJackpot.indexOf(g), next = byJackpot[(i + 1) % byJackpot.length];
  page(`games/${g.id}`, `${g.name} lottery`, `${g.name}: ${g.pick}. Prizes, ticket colours and recent results.`, `<section class="band first gamehead" style="${tone(g, LAST)}"><div class="wrap split"><div><p class="crumb"><a href="{r}games/">${t('games', 'Lotteries')}</a></p><h1>${gname(g)}</h1><p class="intro">${g.line}</p><p>${g.pick}.</p></div>
<div class="now"><small>${t('jackpot', 'Next jackpot')}</small><strong>${money(D.jackpots[g.id])}</strong><hr><small>Draw ${latest(g).n}, ${nice(LAST)}</small>${balls(latest(g))}</div></div></section>
<section class="band"><div class="wrap duo wideleft"><div><h2>${t('prizes', 'Prizes')}</h2><table class="prizes"><thead><tr><th>Match</th><th>Prize</th></tr></thead><tbody>${g.tiers.map(([l, p], k) => `<tr><td>${l}</td><td style="--w:${lg(p)}%">${money(p)}${k ? '' : ' <small>or the jackpot</small>'}</td></tr>`).join('')}</tbody></table></div>
<div><h2>Ticket colour by night</h2><ul class="nights">${g.days.map((c, k) => `<li><i style="background:${HEX[c]}"></i><span>${DAYS[k]}</span><small>${colour(c)}</small></li>`).join('')}</ul></div></div></section>
<section class="band tint"><div class="wrap"><div class="head"><h2>Recent draws</h2>${more(`{r}results/?game=${g.id}`, 'All ' + g.name + ' draws')}</div><div class="list">${D.draws[g.id].slice(0, 7).map((x) => `<div class="drawrow" style="${tone(g, x.d)}"><span><b>${x.n}</b><small>${nice(x.d)}</small></span>${balls(x)}</div>`).join('')}</div></div></section>
<section class="band deep"><div class="wrap split"><div><h2>${t('checkTitle', 'Did your ticket win?')}</h2><p>Enter the numbers on your ${g.name} ticket.</p>${more(`{r}games/${next.id}/`, 'Next lottery: ' + next.name)}</div>${checker(g.id)}</div></section>`);
}

page('impact', 'Where the money goes', 'All DLB profit goes to the President’s Fund: Rs. 40,598 million in 42 years.', `<section class="band first deep"><div class="wrap"><h1>${t('moneyTitle', 'Win or not, your ticket helps someone in need.')}</h1><p class="colossal">Rs. 40,598 million</p><p class="intro">Sent to the President’s Fund in 42 years. DLB was set up to fund it, and is the only public institution that gives its dividends to it.</p></div></section>
<section class="band"><div class="wrap"><h2>How one ticket travels</h2>${flow}</div></section>
<section class="band tint"><div class="wrap"><h2>What a sale supports along the way</h2><dl class="facts"><div><dt>289,137</dt><dd>scholarships for students in need, from the Board’s founding to 2018</dd></div><div><dt>20,000+</dt><dd>sales assistants earning a living from tickets</dd></div><div><dt>2,500+</dt><dd>sales agents across the island</dd></div><div><dt>550</dt><dd>differently abled people in work, nearly</dd></div></dl></div></section>
<section class="band"><div class="wrap duo"><div><h2>And to the winners</h2><p>Totals from recent cheque ceremonies.</p></div>${cheques}</div><p class="wrap note">Figures as published by DLB. ${ext(DLB + 'contributions/en', 'Contributions')} ${ext(DLB + 'annual_reports/view/en', 'Annual reports')}</p></section>`);

page('about', 'About DLB', 'The story, values and leadership of the Development Lotteries Board since 1983.', `<section class="band first"><div class="wrap"><h1>Raising funds for the public since 1983</h1><p class="intro">Our vision is to be the premier fortune making public entity in Sri Lanka. Our mission is to run innovative, attractive lotteries with state of the art technology, upholding trust and serving every stakeholder well.</p></div></section>
<section class="band deep"><div class="wrap"><h2>The story so far</h2><ol class="story">${TIMELINE.map(([y, h, p]) => `<li><b>${y}</b><div><h3>${h}</h3><p>${p}</p></div></li>`).join('')}</ol></div></section>
<section class="band"><div class="wrap"><h2>What we hold to</h2><dl class="values">${VALUES.map(([a, b]) => `<div><dt>${a}</dt><dd>${b}</dd></div>`).join('')}</dl></div></section>
<section class="band tint" id="people"><div class="wrap duo"><div><h2>Board of directors</h2><ul class="people">${BOARD.map(([a, b]) => `<li><b>${a}</b>${b}</li>`).join('')}</ul></div><div><h2>Management</h2><ul class="people">${TEAM.map(([a, b]) => `<li><b>${a}</b>${b}</li>`).join('')}</ul></div></div></section>
<section class="band"><div class="wrap duo"><div><h2>${t('newsTitle', 'News')}</h2>${newsList(5)}</div><div><h2>Documents</h2><p>Annual reports in Sinhala, Tamil and English, open tenders and vacancies are published on dlb.lk.</p><p class="stack">${ext(DLB + 'annual_reports/view/en', 'Annual reports')}${ext(DLB + 'tenders/view/en', 'Tenders')}${ext(DLB + 'careers/view/en', 'Careers')}${ext(DLB + 'gallery/view/en', 'Gallery')}</p></div></div></section>`);

const faq = [
  ['When are the draws?', 'Every night. The DLB Lottery Show is on Rupavahini at 9.00 pm in Sinhala and on Channel Eye (Nethra TV) at 9.30 pm in Tamil. The full Waasi draw is on the DLB Lottery Show YouTube channel.'],
  ['Why does my ticket have a colour?', 'Each lottery prints a different colour for each night of the week, so you can tell at a glance which draw it is for. Every lottery page shows its seven colours.'],
  ['Where can I buy a ticket?', 'From more than 2,500 sales agents across the island, or in the DLB Sweep app with a card or bank account.'],
  ['Can I check a ticket without typing?', 'Yes. The DLB Sweep app scans the QR code on a printed ticket and shows what it won.'],
  ['How far back can I look up results?', 'This concept holds 2 to 26 December 2026. The Sweep app shows the past six months, and dlb.lk holds the longer archive.'],
  ['Is the Sweep app safe?', 'Install it only from Google Play or the App Store. DLB asks you not to install it from any other website.'],
];
page('help', 'Help and contact', 'How to claim a DLB prize, find an agent, contact the Board or report misconduct.', `<section class="band first"><div class="wrap"><h1>How can we help?</h1><nav class="jump" aria-label="On this page"><a href="#claim">Claim a prize</a><a href="#faq">Questions</a><a href="#contact">Contact</a><a href="#report">Report misconduct</a></nav></div></section>
<section class="band deep" id="claim"><div class="wrap"><h2>Claim a prize</h2><ol class="claim"><li><h3>Check it</h3><p>Match your ticket to the draw number, here or in the Sweep app.</p></li><li><h3>Keep it safe</h3><p>Keep the original ticket flat, dry and unmarked.</p></li><li><h3>Call first</h3><p>Ring <a href="tel:+94114824824">011 482 4824</a>. Ask where your prize is paid, what to bring and the last date to claim.</p></li><li><h3>Collect</h3><p>Bought in the Sweep app? Withdraw winnings to your bank account from the app.</p></li></ol></div></section>
<section class="band" id="faq"><div class="wrap duo"><h2>Questions people ask</h2><div class="faq">${faq.map(([q, a]) => `<details><summary>${q}</summary><p>${a}</p></details>`).join('')}</div></div></section>
<section class="band tint" id="contact"><div class="wrap"><h2>Contact</h2><div class="contact"><a href="tel:+94114824824">${icon('phone')}<b>+94 11 482 4824</b><span>Call the Board</span></a><a href="mailto:info@dlb.lk">${icon('mail')}<b>info@dlb.lk</b><span>Write to us</span></a><a href="https://www.google.com/maps/search/?api=1&query=Development+Lotteries+Board+Colombo">${icon('pin')}<b>No 356, Dr Colvin R de Silva Mawatha</b><span>Colombo 02, open in Maps</span></a></div><p>${ext(DLB + 'our_agents/view/en', 'Find an agent by district')}</p></div></section>
<section class="band" id="report"><div class="wrap duo"><h2>Report misconduct</h2><div><p>The Internal Affairs Unit looks into misconduct, policy violations and ethical concerns. Reports are confidential, and people who report in good faith are protected from retaliation.</p><p class="stack"><a class="more" href="tel:+94114824829">Call 011 482 4829</a><a class="more" href="https://wa.me/94740321652">WhatsApp 074 032 1652</a><a class="more" href="mailto:iau@dlb.lk">iau@dlb.lk</a></p></div></div></section>`);

// Data the browser needs
const slim = GAMES.map(({ id, name, si, ta, count, letter, special, sign, digits, days, tiers }) => ({ id, name, si, ta, count, letter, special, sign, digits, days: days.map((c) => [HEX[c], inkOn(HEX[c])]), tiers }));
fs.writeFileSync('dist/data.js', `export const GAMES=${JSON.stringify(slim)};\nexport const DRAWS=${JSON.stringify(D.draws)};\nexport const JACKPOTS=${JSON.stringify(D.jackpots)};\nexport const SIGNS=${JSON.stringify(SIGNS)};\nexport const WORDS=${JSON.stringify(WORDS)};\n`);
fs.writeFileSync('dist/404.html', fs.readFileSync('dist/index.html', 'utf8').replace(/<main[\s\S]*<\/main>/, '<main id="main"><section class="band first"><div class="wrap"><h1>That page is not here</h1><p class="intro">Try the results or the ticket checker from the menu.</p></div></section></main>'));
console.log('Built', fs.readdirSync('dist', { recursive: true }).filter((f) => f.endsWith('.html')).length, 'pages');
