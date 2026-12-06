# news-image-20261205

[![make.fun · news-image-20261205](https://make.fun/badge/news-image-20261205.svg)](https://make.fun/bounty/news-image-20261205)
[![rank](https://make.fun/badge/news-image-20261205/rofiq-san/news-image-20261205/rank.svg)](https://make.fun/bounty/news-image-20261205/leaderboard)
[![reward](https://make.fun/badge/news-image-20261205/rofiq-san/news-image-20261205/reward.svg)](https://make.fun/bounty/news-image-20261205)

A one-image summary of the FULL day of Saturday 5 December 2026's world news, built for make.fun's [Sum up 5 December's world news in one image](https://make.fun/bounty/news-image-20261205) bounty ($100 in USDC, 50 paid places). This is v2: it replaces the morning-only v1 (submitted 5 Dec 10:14 WIB) with six stories drawn from the whole of 5 December 2026. The entry is a newspaper front page: masthead with the date, six story panels, each with a flat illustration, a short headline, and one factual line. `main.ts` copies the image to the output directory; it draws nothing and fetches nothing.

## The six stories

| Story | Headline | Line |
| --- | --- | --- |
| Blast at the Sarov nuclear centre, Russia | BLAST AT SAROV NUCLEAR CENTRE | Five killed at Russia's nuclear arms site; officials say no radiation risk |
| Fort Hood shooter executed by firing squad, USA | FORT HOOD SHOOTER EXECUTED | First US military firing squad since WWII; Hasan killed 13 in 2009 |
| Tunnel fire in Fujian, China | FUJIAN TUNNEL FIRE KILLS 26 | Truck blaze traps bus in China expressway tunnel |
| Attack on the Reko Diq mine, Pakistan | MINE ATTACK IN PAKISTAN | 8 killed, about 30 hostages seized at Reko Diq mine |
| King Charles III and tech leaders unveil AI principles | KING SETS OUT AI PRINCIPLES | Charles and tech chiefs unveil 10 rules for safe AI |
| India's central bank raises the repo rate | INDIA HIKES RATES TO 6% | Central bank lifts repo rate by half a point |

These are six stories from the whole of Saturday 5 December 2026, as reported that day. Every number in the image was checked against the reporting before use; nothing is invented.

## The image

`entry.png` is a 1024×1024 JPEG (241,881 bytes) under the `entry.png` name, which the rules allow. It was generated as a clean flat-vector front page and checked by eye: all six headlines and lines are spelled correctly and legible at small size.

## Run it

```sh
node main.ts
```

`main.ts` (Node 22, standard library only, no network) copies `entry.png` to the output directory and verifies the copy byte for byte. The output directory is read from `MAKEFUN_OUTPUT_DIR` first, then the first command-line argument, then the literal path `/output`. It refuses to ship a file that is not a JPEG or PNG. Every run writes identical bytes.
