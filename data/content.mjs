// Everything the site says about DLB lives here. Source for each block is noted.
// Weekday ticket colours, prize tables and names: dlb.lk/lottery/{en,si,ta}, read 27 Dec 2026.

import { TICKET_HEX, TICKET_NAME } from './look.mjs';

export const HEX = {
  red: '#d3202c', blue: '#1f5fc4', lightblue: '#3fb2e3', darkblue: '#1b3a8f', purple: '#7b3fa8', pink: '#e2559a',
  yellow: '#f2c230', green: '#2f9a4c', orange: '#ec7d22', brown: '#8a5634', lightbrown: '#b98554', black: '#2a2527',
};
export const COLOR_NAME = { lightblue: 'light blue', darkblue: 'dark blue', lightbrown: 'light brown', lightgreen: 'light green', bluegreen: 'blue green', redorange: 'red orange', darkred: 'dark red' };

// tier: [label, prize, rule]. rule n = numbers matched, l = letter, s = super number, z = zodiac sign,
// first/last = digits in order from the front/back, all = every digit in order, any = every digit in any order.
const letterGame = (jackpot) => [
  ['4 numbers + letter', jackpot, { n: 4, l: 1 }],
  ['4 numbers', 2e6, { n: 4 }],
  ['3 numbers + letter', 2e5, { n: 3, l: 1 }],
  ['3 numbers', 4000, { n: 3 }],
  ['2 numbers + letter', 2000, { n: 2, l: 1 }],
  ['2 numbers', 200, { n: 2 }],
  ['1 number + letter', 200, { n: 1, l: 1 }],
  ['1 number', 40, { n: 1 }],
  ['Letter only', 40, { l: 1 }],
];

export const GAMES = [
  {
    id: 'kapruka', name: 'Kapruka', si: 'කප්රුක', ta: 'கப்ருக',
    pick: 'A letter, four numbers and a super number', line: 'The biggest prize on the board.',
    count: 4, letter: 1, special: 1,
    days: ['green', 'pink', 'lightblue', 'orange', 'lightbrown', 'red', 'yellow'],
    tiers: [
      ['4 numbers + letter + super number', 15e7, { n: 4, l: 1, s: 1 }],
      ['4 numbers + super number', 1e7, { n: 4, s: 1 }],
      ...letterGame(1e7),
      ['Super number only', 40, { s: 1 }],
    ],
  },
  {
    id: 'shanida', name: 'Shanida', si: 'ශනිදා', ta: 'சனிதா',
    pick: 'A letter and four numbers', line: 'The name that brought DLB draws to television in 1987.',
    count: 4, letter: 1, days: ['blue', 'lightblue', 'purple', 'red', 'orange', 'green', 'pink'], tiers: letterGame(5e7),
  },
  {
    id: 'ada-kotipathi', name: 'Ada Kotipathi', si: 'අද කෝටිපති', ta: 'அத கோடிபதி',
    pick: 'A letter and four numbers', line: 'A daily draw since August 2017.',
    count: 4, letter: 1, days: ['red', 'lightblue', 'pink', 'darkblue', 'purple', 'yellow', 'green'], tiers: letterGame(5e7),
  },
  {
    id: 'super-ball', name: 'Super Ball', si: 'සුපර් බෝල්', ta: 'சுப்பர் போல்',
    pick: 'A letter and four numbers', line: 'Four balls, one letter.',
    count: 4, letter: 1, days: ['purple', 'lightblue', 'orange', 'green', 'pink', 'blue', 'red'], tiers: letterGame(5e7),
  },
  {
    id: 'supiri-dhana-sampatha', name: 'Supiri Dhana Sampatha', si: 'සුපිරි ධන සම්පත', ta: 'சுபிரி தன சம்பத',
    pick: 'A letter and six digits in order', line: 'Fourteen ways to win, from the front or the back.',
    count: 6, letter: 1, digits: 1, days: ['purple', 'red', 'green', 'yellow', 'pink', 'blue', 'brown'],
    tiers: [
      ['All 6 digits + letter', 2e7, { all: 1, l: 1 }], ['All 6 digits', 25e5, { all: 1 }],
      ['Last 5 digits', 1e5, { last: 5 }], ['First 5 digits', 1e5, { first: 5 }],
      ['Last 4 digits', 2e4, { last: 4 }], ['First 4 digits', 2000, { first: 4 }],
      ['Last 3 digits', 2000, { last: 3 }], ['All 6 digits in any order', 500, { any: 1 }],
      ['First 3 digits', 200, { first: 3 }], ['Last 2 digits', 200, { last: 2 }],
      ['First 2 digits', 120, { first: 2 }], ['First digit', 40, { first: 1 }],
      ['Last digit', 40, { last: 1 }], ['Letter only', 40, { l: 1 }],
    ],
  },
  {
    id: 'lagna-wasana', name: 'Lagna Wasana', si: 'ලග්න වාසනාව', ta: 'லக்கின அதிர்ஷ்டம்',
    pick: 'Your zodiac sign and four numbers', line: 'The one you play with your lagna.',
    count: 4, sign: 1, days: ['yellow', 'red', 'green', 'brown', 'blue', 'lightblue', 'purple'],
    tiers: [
      ['4 numbers + sign', 3e6, { n: 4, z: 1 }], ['4 numbers', 1e6, { n: 4 }], ['3 numbers + sign', 2e4, { n: 3, z: 1 }],
      ['3 numbers', 2000, { n: 3 }], ['2 numbers + sign', 400, { n: 2, z: 1 }], ['2 numbers', 200, { n: 2 }],
      ['1 number + sign', 120, { n: 1, z: 1 }], ['1 number', 40, { n: 1 }], ['Sign only', 40, { z: 1 }],
    ],
  },
  {
    id: 'waasi', name: 'Waasi', si: 'වාසි', ta: 'வாசி',
    pick: 'A letter, two numbers and a super number', line: 'The newest game: a digital draw, daily since October 2026.',
    count: 2, letter: 1, special: 1, days: ['yellow', 'orange', 'blue', 'purple', 'red', 'green', 'black'],
    tiers: [
      ['2 numbers + letter + super number', 1e6, { n: 2, l: 1, s: 1 }], ['2 numbers + letter', 5e5, { n: 2, l: 1 }],
      ['2 numbers + super number', 5e4, { n: 2, s: 1 }], ['2 numbers', 25e3, { n: 2 }],
      ['1 number + letter + super number', 1000, { n: 1, l: 1, s: 1 }], ['1 number + letter', 500, { n: 1, l: 1 }],
      ['1 number + super number', 500, { n: 1, s: 1 }], ['Letter + super number', 120, { l: 1, s: 1 }],
      ['1 number', 40, { n: 1 }], ['Letter only', 40, { l: 1 }], ['Super number only', 40, { s: 1 }],
    ],
  },
  {
    id: 'jaya-sampatha', name: 'Jaya Sampatha', si: 'ජය සම්පත', ta: 'ஜய சம்பத',
    pick: 'A letter and four digits, read from the back', line: 'Shares its digits with Supiri Dhana Sampatha.',
    count: 4, letter: 1, digits: 1, days: ['orange', 'yellow', 'purple', 'green', 'red', 'brown', 'blue'],
    tiers: [
      ['Last 4 digits + letter', 25e4, { last: 4, l: 1 }], ['Last 4 digits', 5e4, { last: 4 }],
      ['Last 3 digits', 4000, { last: 3 }], ['Last 2 digits', 1000, { last: 2 }], ['Letter only', 80, { l: 1 }],
    ],
  },
  {
    id: 'sasiri', name: 'Sasiri', si: 'සසිරි', ta: 'சசிரி',
    pick: 'Three numbers', line: 'The simplest game: three numbers, three prizes.',
    count: 3, days: ['lightblue', 'purple', 'red', 'darkblue', 'green', 'orange', 'brown'],
    tiers: [['3 numbers', 2e5, { n: 3 }], ['2 numbers', 400, { n: 2 }], ['1 number', 40, { n: 1 }]],
  },
];
for (const g of GAMES) { g.days = TICKET_NAME[g.id] || g.days; g.hex = TICKET_HEX[g.id] || g.days.map((c) => HEX[c]); }

export const SIGNS = ['Aries', 'Taurus', 'Gemini', 'Cancer', 'Leo', 'Virgo', 'Libra', 'Scorpio', 'Sagittarius', 'Capricorn', 'Aquarius', 'Pisces'];

// dlb.lk/news_detail/{424,422,411}
export const CHEQUES = [
  { when: '16 December 2026', winners: 50, total: 89500000, id: 424 },
  { when: '18 November 2026', winners: 69, total: 174764886, id: 422 },
  { when: '31 July 2026', winners: 63, total: 114675121, id: 411 },
];

export const NEWS = [
  [424, '21 Dec 2026', 'Cheques for 50 more winners', 'Rs. 89.5 million handed over, including a Rs. 10 million Kapruka prize.'],
  [423, '26 Nov 2026', 'Kapruka “Naththal Wasi” special draw on 30 December', 'A Rs. 100 ticket with a car, motorcycles and cash prizes beside the usual tiers.'],
  [422, '20 Nov 2026', 'Cheques for 69 more winners', 'A Rs. 51.2 million Shanida super jackpot leads a Rs. 174.8 million ceremony.'],
  [421, '19 Nov 2026', 'Gold for financial management', 'DLB wins Gold in the large-scale category at the National Management Excellence Awards 2026.'],
  [416, '10 Sep 2026', 'Waasi joins the board', 'DLB’s second digital lottery, sold in print and in the DLB Sweep app.'],
];

// dlb.lk/aboutus/en
export const TIMELINE = [
  ['1983', 'The Development Lotteries Centre opens on 19 January', 'The President’s Fund and the Mahapola Trust Fund each invest Rs. 2.2 million. Instant lotteries come first.'],
  ['1987', 'Draws reach television', 'Shanida Wasana becomes the first lottery in the country drawn on TV.'],
  ['1993', 'The Centre becomes a Trust', 'It is renamed the Development Lotteries Trust.'],
  ['1997', 'The Board is created by law', 'Development Lotteries Board Act No. 20 of 1997 takes effect on 12 August.'],
  ['1998', 'Zodiac signs join the numbers', 'Sanwardana Wasana, known today as Lagna Wasana, is drawn from 9 October.'],
  ['2017', 'The jackpots grow', 'Kotipathi Shanida opens with a record Rs. 72.5 million. Ada Kotipathi follows as a daily draw.'],
  ['2026', 'A second digital lottery', 'Waasi launches in September and is drawn seven days a week from October.'],
];
export const VALUES = [
  ['Integrity', 'Lotteries that are fair, honest and trustworthy.'], ['Positive attitude', 'Optimism in every challenge.'],
  ['Results', 'Clear targets, met effectively.'], ['Innovation', 'Ideas that improve the business, acted on quickly.'],
  ['Teamwork', 'Openness, respect and room to grow.'], ['Excellence', 'Service that keeps getting better.'],
];
// dlb.lk/organization_structure/manage_profiles/en
export const BOARD = [
  ['Mr. M.R.H. Swarnathilake', 'Chairman / CEO'], ['Mr. G.M.R.D. Aponsu', 'Director. Senior Additional Secretary to the President'],
  ['Mr. M.R.G.A.B. Muthukude', 'Director General, Department of Management Audit'],
  ['Mr. D. Ruwan Chaminda Jayawardana', 'Director / CEO, Mahapola Higher Education Scholarship Trust Fund'], ['Mr. A. Chanakya Liyanage', 'Director'],
];
export const TEAM = [
  ['Mr. W.K.A.A. Jayarathne', 'General Manager'], ['Mr. Chanaka Dodangodage', 'Deputy General Manager, Marketing'],
  ['Mr. Kasun Jayasooriya', 'Deputy General Manager, Finance'], ['Mr. M. Nishan Priyantha Perera', 'Assistant General Manager, Finance'],
  ['Dr. Asankhaa S. Gunasinghe', 'Assistant General Manager, Marketing'], ['Mr. Wasantha Senadeera', 'Internal Auditor'],
  ['Mr. Prasad Ranasingha', 'Assistant General Manager, HR and Admin'], ['Mr. P.D.U. Malintha', 'Assistant General Manager, Procurement'],
  ['Mr. Chinthaka Ailapperuma', 'Assistant General Manager, Sales'], ['Mr. Malinda Balagalla', 'Assistant General Manager, Sales'],
  ['Mr. Madura Harshana', 'Assistant General Manager, IT'],
];

// Interface words. Sinhala and Tamil need a native speaker's review before any official use.
export const WORDS = {
  si: {
    results: 'දිනුම් ප්‍රතිඵල', check: 'ටිකට්පත පරීක්ෂා කරන්න', games: 'ලොතරැයි', impact: 'දායකත්වය', about: 'අපි ගැන', help: 'උදව්',
    jackpot: 'ඊළඟ ජයමල්ල', seeResults: 'ප්‍රතිඵල බලන්න', countdown: 'දිනුම් ඇදීමේ වැඩසටහනට', lastDraw: 'නවතම ප්‍රතිඵල',
    resultsTitle: 'නවතම ප්‍රතිඵල', checkTitle: 'ඔබේ ටිකට්පත දිනුම්ද?', lottery: 'ලොතරැයිය', draw: 'දිනුම් වාරය', letter: 'අකුර', numbers: 'අංක',
    special: 'සුපිරි අංකය', sign: 'ලග්නය', checkBtn: 'පරීක්ෂා කරන්න', all: 'සියල්ල', prizes: 'ත්‍යාග', moneyTitle: 'දිනුවත් නැතත්, ඔබේ ටිකට්පත කාට හෝ උදව්වක්.', newsTitle: 'පුවත්',
  },
  ta: {
    results: 'முடிவுகள்', check: 'சீட்டைச் சரிபார்க்க', games: 'லாட்டரிகள்', impact: 'பங்களிப்பு', about: 'எங்களைப் பற்றி', help: 'உதவி',
    jackpot: 'அடுத்த பரிசு', seeResults: 'முடிவுகளைப் பார்க்க', countdown: 'குலுக்கல் நிகழ்ச்சிக்கு', lastDraw: 'சமீபத்திய முடிவு',
    resultsTitle: 'சமீபத்திய முடிவுகள்', checkTitle: 'உங்கள் சீட்டு வென்றதா?', lottery: 'லாட்டரி', draw: 'குலுக்கல்', letter: 'எழுத்து', numbers: 'எண்கள்',
    special: 'சூப்பர் எண்', sign: 'ராசி', checkBtn: 'சரிபார்க்க', all: 'அனைத்தும்', prizes: 'பரிசுகள்', moneyTitle: 'வென்றாலும் இல்லாவிட்டாலும், உங்கள் சீட்டு ஒருவருக்கு உதவுகிறது.', newsTitle: 'செய்திகள்',
  },
};

// DLB Annual Report 2025: segment report (p. 78), income statement (p. 68), ten year summary (p. 89). Rs. million.
const S25 = { sales: 42793.95332, vat: 2037.984803, prizes: 21753.390928, reserve: 102.679799, writtenBack: 790.0928, dealers: 8023.852973, distributors: 533.331522,
  fund: 7361.150088, tax: 126.208041, tickets: 893.704069, draws: 933.159006, distribution: 9762.346892, admin: 853.719979, finance: .645377, other: 240.942862 };
const sellers = S25.dealers + S25.distributors;
// [name, what it covers, Rs. million, coins out of 40]
export const RUPEES = [
  ['Prizes', 'Paid to winners', S25.prizes + S25.reserve - S25.writtenBack, 20],
  ['Ticket sellers', 'Commission for agents and distributors', sellers, 8],
  ['President’s Fund', 'All of DLB’s profit', S25.fund, 7],
  ['Running costs', 'Printing, draws, promotion and staff', S25.tickets + S25.draws + S25.distribution - sellers + S25.admin + S25.finance - S25.other, 3],
  ['Taxes', 'VAT and income tax', S25.vat + S25.tax, 2],
];
export const SALES_2025 = S25.sales;
// [year, revenue, prize payout]
export const TEN_YEARS = [[2016, 14759.875, 7755.659], [2017, 13981.5, 7263.437], [2018, 15854.856, 8296.413], [2019, 17065.414, 8903.494], [2020, 15033.029, 7702.515], [2021, 15364.398, 7865.64], [2022, 19071.457, 9884.079], [2023, 25442.132, 13450.964], [2024, 28880.477, 15701.452], [2025, 40755.969, 21856.071]];
export const FUND_YEARS = [[2022, 3211], [2023, 3623], [2024, 4086], [2025, 7361]];
// [lottery, profit for the Fund, sales]
export const BY_LOTTERY = [['Kapruka', 2213.738, 11319.719], ['Lagna Wasana', 1678.514, 9492.029], ['Ada Kotipathi', 1056.352, 5513.145], ['Shanida', 795.458, 4749.701], ['Super Ball', 712.159, 4145.528], ['Supiri Dhana Sampatha', 309.544, 2501.931], ['Sasiri', 254.43, 1700.046], ['Jaya Sampatha', 195.758, 2415.802], ['Jayoda', 82.305, 545.023], ['Instant tickets', 62.892, 411.029]];

export const FAQ = [
  ['When are the draws?', 'Every night. The DLB Lottery Show is on Rupavahini at 9.00 pm in Sinhala and on Channel Eye (Nethra TV) at 9.30 pm in Tamil. The full Waasi draw is on the DLB Lottery Show YouTube channel.'],
  ['Why does my ticket have a colour?', 'Each lottery prints a different colour for each night of the week, so you can tell at a glance which draw it is for. The Lotteries page shows the whole week.'],
  ['Where can I buy a ticket?', 'From sales agents across the island, or in the DLB Sweep app with a card or bank account.'],
  ['Can I check a ticket without typing?', 'Yes. The DLB Sweep app scans the QR code on a printed ticket and shows what it won.'],
  ['How far back can I look up results?', 'This concept holds 2 to 26 December 2026. The Sweep app shows the past six months, and dlb.lk holds the longer archive.'],
  ['Is the Sweep app safe?', 'Install it only from Google Play or the App Store. DLB asks you not to install it from any other website.'],
];
