# DLB website redesign (concept)

A redesign concept for the Development Lotteries Board website, dlb.lk. It is not the official site: every page says so, and search engines are asked not to index it.

Live: https://amilawjsr.github.io/dlb/. It is published from `sites/dlb/` in [amilawjsr.github.io](https://github.com/amilawjsr/amilawjsr.github.io): build here, then copy `dist/` there.

    node build.mjs          # writes 17 pages to dist/
    node scripts/test.mjs   # prize matching and data checks
    npx serve dist

The site itself needs no install. Only the 3D draw machine does: after changing `3d/drum.js`, run `npm install && npm run 3d` to rebuild `src/drum3d.js`.

Words and prize tables are in `data/content.mjs`, draws and jackpots in `data/draws.json`, ticket colours, stage colours and ticket maps in `data/look.mjs`, layout in `build.mjs`, look and behaviour in `src/`.

## What was wrong with dlb.lk (read 27 December 2026)

| Found | Now |
|---|---|
| The home page shows one result at a time in a rotating panel, above a large empty area | All nine results on one screen, as tickets |
| The FAQ page is empty | Six questions answered from DLB's own pages |
| The News index returns a server error (500) | News on the home and About pages, linked to each article |
| Special Draws lists draws from 2016, while the 30 December 2026 draw is only in news | The next special draw has its own section with a countdown |
| "Check your winnings" looks up a draw, and you compare the numbers yourself | Type your numbers, see the prize |
| Seven ticket colours per lottery are buried in a sentence, and some disagree with the pictures (Shanida on Tuesday, Super Ball on Sunday) | Colours sampled from the printed tickets, shown on every card, calendar day and week chart |
| Super Cash and Lucky Chance numbers appear only inside pictures | Shown as text beside the draw |
| 44 of 56 images on the home page have no text alternative | Text is real text, with labels for screen readers |
| About 3.6 MB on the home page | About 1.8 MB to open, with the 3D stage and all nine real tickets. Photos load as you scroll |
| Two different President's Fund totals: Rs. 2,132 million (About) and Rs. 40,598 million (Contributions) | One figure, the Contributions page's. DLB should confirm it |

## Before any official use

- Results and jackpots are a snapshot. A live site needs a feed from DLB's draw system.
- The Sinhala and Tamil interface words need a native speaker's review. Longer text is still in English.
- DLB should confirm the prize tables, claim steps and figures, and supply its logo as a vector file.

- Waasi and Jaya Sampatha artwork is only 600 pixels wide on dlb.lk, so it was enlarged and its smallest print is soft. DLB should supply the originals.
- DLB should confirm it may reuse the winner, staff and news photos here.

## Pictures

Logos, tickets, key art and photos in `src/img/` come from dlb.lk (27 December 2026) and belong to the Development Lotteries Board. Logos were cut out from DLB's artwork, not redrawn. `data/images.json` holds their sizes.

## Where the charts come from

- Rs. 40 coins, ten years and by lottery: DLB Annual Report 2025 (segment report p. 78, income statement p. 68, ten year summary p. 89). The five coin groups are this project's grouping. They add up exactly to 2025 ticket sales, and `scripts/test.mjs` checks it.
- District map: distributors counted from dlb.lk/our_agents on 27 December 2026. Outlines by @svg-maps/sri-lanka, CC BY 4.0.

three.js, MIT License (`src/THREE-LICENSE.txt`). Fonts: Anek Latin, Anek Tamil and Noto Sans Sinhala, SIL Open Font License.
