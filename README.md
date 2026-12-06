# The World in One Day — Sunday 6 December 2026

[![News image 6 December 2026](https://make.fun/badge/news-image-20261206.svg)](https://make.fun/bounty/news-image-20261206?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261206)
[![Rank](https://make.fun/badge/news-image-20261206/nemesisbug/news-image-20261206/rank.svg)](https://make.fun/bounty/news-image-20261206/leaderboard)
[![Reward](https://make.fun/badge/news-image-20261206/nemesisbug/news-image-20261206/reward.svg)](https://make.fun/bounty/news-image-20261206?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261206)

A make.fun entry for **news-image-20261206** — "Sum up 6 December's world news
in one image". One front page, eighteen stories, every event happened or was
first reported on **Sunday 6 December 2026**.

![The World in One Day — Sunday 6 December 2026](entry.png)

## The day, at a glance

**Lead stories**

1. **Firing squad executes Fort Hood gunman** — Nidal Hasan, who killed 13
   people in the 2009 shooting, is put to death by a 14-soldier firing squad
   in Texas; pronounced dead at 1:17 p.m. *(USA Today)*
2. **Eight hostages killed in mine siege** — Gunmen storm Barrick's Reko Diq
   copper-gold mine in Balochistan; an Australian, two South Africans and
   five Pakistanis die. All seven attackers are killed. *(CNN, Reuters, AP)*
3. **Tunnel fire kills 26 in Fujian** — A truck catches fire in the Jikeng
   Tunnel and traps a bus behind it; 22 die at the scene, four more in
   hospital. *(Xinhua, CCTV)*

**Across the world**

- **MI6: 600,000 Russian troops killed** — Chief Blaise Metreweli tells the
  Doha Forum Russia has suffered 1.6 million casualties in Ukraine.
  *(CNN, AP)*
- **AI finds cracks in the internet's locks** — OpenAI and Anthropic say
  unreleased models found weaknesses in web cryptography; the post-quantum
  shift is pulled to 2027. *(Engadget, TechCrunch, The Wall Street Journal)*
- **Trump names Waltz press secretary** — UN ambassador Mike Waltz takes over
  the White House podium from 1 January. *(AP, NPR)*
- **US F-16 downed near Hormuz** — A fighter jet goes down over the strait
  and its pilot is rescued, amid the war with Iran. *(Al Jazeera)*
- **Hezbollah vows open-ended protests** — Street unrest in Beirut enters a
  fifth day.
- **Slur in India's parliament** — A minister close to Modi uses a slur
  against Islam during a session, drawing uproar.
- **China tests satellite missile shield** — Reuters reports a
  satellite-based missile interception test.
- **Mangione lawyers seek 25-year cap** — Luigi Mangione's lawyers ask a
  judge to limit any sentence to 25 years.

**In brief** — Trump renames California's San Bernardino forest after John
Wayne · Two men die in a Channel crossing, three dead in two days · A migrant
boat capsizes off the Mauritania coast · Democrats seek Iran-war leverage in
shutdown talks.

**Sport** — Isack Hadjar takes his maiden F1 pole in Abu Dhabi · Igor
Thiago's 88th-minute strike earns Brentford 1–1 with Man City · United fans
block the team bus; the Coventry game is delayed.

## How it works

The page is laid out like a newspaper front page: a masthead naming the day,
three lead stories, eight more from across the world, a briefs column and a
sport strip — every story readable from the image alone, at a glance.

`main.ts` (Node 22, standard library only) copies the pre-rendered
`entry.png` to `/output/entry.png`. The image was drawn at build time with
Python/PIL from the verified stories above — the program itself needs no
network and writes identical bytes on every run.

Local check: `mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts`, run twice
and compare — both outputs are byte-identical, 1024×1024 PNG, under 1 MiB.

## License

MIT — see [LICENSE](LICENSE).
