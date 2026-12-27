// How each lottery looks. Ticket colours are sampled from the printed tickets pictured on dlb.lk/lottery (Monday to Sunday).
// Waasi and Jaya Sampatha follow DLB's published colour names, as their pictures are too small to sample.
export const TICKET_HEX = {
  kapruka: ['#00a557', '#ec4681', '#0088c6', '#f26525', '#b26f1c', '#ef212d', '#ffcf01'],
  shanida: ['#0094da', '#00a652', '#7f2d91', '#ed1e24', '#f15e32', '#76c043', '#ce128d'],
  'ada-kotipathi': ['#f15a23', '#0071bd', '#ef5ea2', '#01aeef', '#702e8f', '#f7931e', '#4bb648'],
  'super-ball': ['#572f92', '#1c8fae', '#ee2d32', '#13a252', '#d43595', '#1c61ae', '#f05d29'],
  'supiri-dhana-sampatha': ['#693192', '#ee1c25', '#3db54b', '#f68920', '#e82b91', '#0061b0', '#8c381e'],
  'lagna-wasana': ['#f9e006', '#ea1f25', '#18af6c', '#ac2126', '#263d8d', '#1fa0da', '#592b7c'],
  sasiri: ['#4a9fcb', '#642989', '#c8202a', '#0059a1', '#00a14e', '#de501f', '#a26d28'],
};
export const TICKET_NAME = {
  shanida: ['blue', 'green', 'purple', 'red', 'orange', 'lightgreen', 'pink'],
  'ada-kotipathi': ['redorange', 'blue', 'pink', 'lightblue', 'purple', 'orange', 'green'],
  'super-ball': ['purple', 'bluegreen', 'red', 'green', 'pink', 'blue', 'orange'],
  'supiri-dhana-sampatha': ['purple', 'red', 'green', 'orange', 'pink', 'blue', 'brown'],
  'lagna-wasana': ['yellow', 'red', 'green', 'darkred', 'darkblue', 'lightblue', 'purple'],
};
// Stage light for each lottery, from its own key art: [mid, deep, glow]
export const STAGE = {
  kapruka: ['#0a55c9', '#051a52', '#16c8ff'], shanida: ['#0c7a62', '#3d0f5e', '#d32bd0'], 'ada-kotipathi': ['#8a0f6d', '#0d1160', '#ff2fa0'],
  'super-ball': ['#8a1116', '#06270f', '#2fbf5a'], 'supiri-dhana-sampatha': ['#5b1191', '#0a0638', '#ff2d6b'], 'lagna-wasana': ['#b52a0c', '#1c1f74', '#ffb31f'],
  waasi: ['#1470b8', '#06274c', '#8fdcff'], 'jaya-sampatha': ['#3b7a0d', '#4d0d10', '#c4ee25'], sasiri: ['#7a1c0c', '#081a48', '#1cc4ea'],
};
// Drawn for tickets that carry them, read from the pictures dlb.lk shows beside the results.
export const EXTRA = { 'super-ball': { d: '2026-12-26', n: 3387, name: 'Super Cash', prize: 25000, digits: '21045' }, shanida: { d: '2026-12-26', n: 5548, name: 'Lucky Chance', prize: 50000, digits: '70512' } };

// Where things are on the printed ticket: kind, name, meaning, [left, top, width, height] in % of the picture.
const L = 'Letter', LT = 'One English letter, drawn with the numbers.', N = 'Numbers', D = ['Draw date', 'The night your ticket plays.'], O = ['Draw number', 'Use this to look up the result.'], Q = ['QR code', 'The DLB Sweep app scans this and tells you what you won.'];
export const PARTS = {
  kapruka: [['L', L, LT, [3, 46.500, 28, 12.500]], ['N', N, 'Your four numbers. Order does not matter.', [4, 60.500, 65, 10]], ['S', 'Super number', 'The ringed number. It pays extra with the others.', [70, 59.500, 25.500, 12.500]], ['', ...D, [5, 72.500, 55, 5.500]], ['', ...O, [60, 72.500, 36, 5.500]], ['', ...Q, [74, 88, 21.500, 10.500]]],
  shanida: [['L', L, LT, [5, 60.500, 22, 11]], ['N', N, 'Your four numbers. Order does not matter.', [28, 61, 68, 10.500]], ['X', 'Lucky Chance number', 'A separate five-digit number for a Rs. 50,000 prize.', [4, 51, 92, 8.500]], ['', ...D, [4, 72, 56, 6]], ['', ...O, [60.500, 72, 36, 6]], ['', ...Q, [75, 88, 21, 10.500]]],
  'ada-kotipathi': [['L', L, LT, [5, 42, 25, 12.500]], ['N', N, 'Your four numbers. Order does not matter.', [10, 56.500, 82, 10]], ['', ...D, [4, 69, 56, 6]], ['', ...O, [60.500, 69, 36, 6]], ['', ...Q, [75, 87.500, 21, 10.500]]],
  'super-ball': [['L', L, LT, [5, 59, 23, 10.500]], ['N', N, 'Your four numbers. Order does not matter.', [27.500, 60, 68, 10]], ['X', 'Super Cash number', 'A separate five-digit number for a Rs. 25,000 prize.', [4, 50, 92, 8.500]], ['', ...D, [4, 71.500, 56, 6.500]], ['', ...O, [61, 71.500, 35, 6.500]], ['', ...Q, [75, 88, 21, 10.500]]],
  'supiri-dhana-sampatha': [['L', L, LT, [3.500, 43, 31, 14.500]], ['N', 'Digits', 'Six digits. Here the order matters.', [8, 59, 86, 12]], ['', ...D, [4, 71.500, 56, 6]], ['', ...O, [60.500, 71.500, 36, 6]], ['', ...Q, [75, 88, 21, 10.500]]],
  'lagna-wasana': [['Z', 'Zodiac sign', 'The sign takes the place of a letter.', [3.500, 39.500, 32, 14.500]], ['N', N, 'Your four numbers. Order does not matter.', [8, 56.500, 84, 10]], ['', ...D, [4, 69, 56, 6]], ['', ...O, [60.500, 69, 36, 6]], ['', ...Q, [75, 87.500, 21, 10.500]]],
  waasi: [['L', L, LT, [8.500, 58.500, 19, 12]], ['N', N, 'Your two numbers. Order does not matter.', [30, 59, 43, 9]], ['S', 'Super number', 'The boxed number. It pays extra with the others.', [75, 58.500, 19, 12]], ['', ...O, [9, 71, 30, 5]], ['', ...D, [45, 71, 50, 5]], ['', ...Q, [75, 87, 21.500, 10.500]]],
  'jaya-sampatha': [['L', L, LT, [15.500, 63, 15.500, 17.500]], ['', 'Rs. 250,000 line', 'Four digits together with the letter pay the top prize.', [6.500, 81, 22, 8]], ['N', 'Digits', 'Each row is played from the back. The row label shows its prize.', [15.500, 9, 60.500, 53.500]], ['', ...Q, [79, 2, 18, 22]]],
  sasiri: [['N', N, 'Your three numbers. Order does not matter.', [7, 56.500, 86, 10]], ['', ...D, [4, 69, 56, 6]], ['', ...O, [60.500, 69, 36, 6]], ['', ...Q, [75, 87.500, 21, 10.500]]],
};

// Captions follow dlb.lk/gallery. Names are left out on purpose.
export const WINNERS = [['w1', 'Shanida super jackpot'], ['w2', 'Ada Kotipathi super jackpot'], ['w4', 'Super car, Kapruka “Bakmaha Wasi” special draw'], ['w3', 'Lagna Wasana super jackpot'], ['w5', 'Shanida super jackpot'], ['w6', 'Lagna Wasana super jackpot'], ['w8', 'Supiri Dhana Sampatha super jackpot'], ['w7', 'Shanida super jackpot']];
