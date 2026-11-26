# The World in One Day — Thursday, 26 November 2026

[![make.fun](https://make.fun/badge/news-image-20261126.svg)](https://make.fun/bounty/news-image-20261126)
[![rank](https://make.fun/badge/news-image-20261126/sillasill/world-news-26-nov/rank.svg)](https://make.fun/bounty/news-image-20261126)
[![reward](https://make.fun/badge/news-image-20261126/sillasill/world-news-26-nov/reward.svg)](https://make.fun/bounty/news-image-20261126)

A newspaper front page that sums up the world's news of Thursday, 26 November 2026 in a single image. The masthead names the day, five photo panels cover the day's lead stories — the Houthi strike on Saudi Arabia's Ras Tanura oil refinery, two oil tankers hit by naval mines in the Strait of Hormuz, Israel's strike on a Hamas official in Gaza, Ukraine's strikes on Russian oil refineries, and North Korea ordering Switzerland to close its Pyongyang office — and a ticker strip along the bottom carries the rest of the day's news.

## Stories covered

- Houthis attack Saudi Arabia's Ras Tanura oil refinery.
- Two oil tankers hit by naval mines in the Strait of Hormuz; the strait stays closed.
- Israel strikes a Hamas official in Gaza; the ceasefire is under strain.
- Ukraine strikes Russian oil refineries; Putin vows retaliation; Russia's own figures show nearly 500,000 military deaths in the war.
- North Korea orders Switzerland to close its diplomatic office in Pyongyang.
- Ticker: Colombia police free 20 hostages after a 17-hour supermarket siege; the US prepares new tariffs on global trading partners; Pakistan's first astronaut is selected for China's Shenzhou-24 mission; BepiColombo reaches Mercury orbit; a fuel tanker crash fire near Cairo kills at least 30; India marks the 18th anniversary of the 26/11 Mumbai attacks and Constitution Day; FIDE World Chess Championship Game 2 ends in a 20-move draw; Vaibhav Sooryavanshi smashes the fastest List A double century (204 off 53 balls); Nvidia shares fall sharply; the Hera spacecraft sends close-up images of the asteroid hit to test planetary defence; Duran Duran guitarist Andy Taylor dies at 65.

## How it works

`main.ts` (Node 22, standard library only) reads the `entry.png` beside it, validates it — a whole PNG (magic bytes) or a whole JPEG (starts `FF D8`, ends `FF D9`), at most 1,048,576 bytes and at most 1024×1024 pixels — writes it to `MAKEFUN_OUTPUT_DIR` (or `/output` if unset) as `entry.png`, then re-reads the written file and verifies its SHA-256 matches the source. No network, no clock, no randomness: two runs write byte-identical output.

## Run it locally

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

Then check the output with the kit's checker from the kit directory:

```sh
node cli/makefun.mjs check --kit . --repo <your repository> --transcripts transcripts.tar.gz
```
