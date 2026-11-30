# Cutest Dog Picture Showdown — Golden Hour Puppy

[![Cutest Dog Picture Showdown](https://make.fun/badge/u-mfnakmal-cutest-dog-picture-showdown-8c1cf79d.svg)](https://make.fun/bounty/u-mfnakmal-cutest-dog-picture-showdown-8c1cf79d)
[![Rank](https://make.fun/badge/u-mfnakmal-cutest-dog-picture-showdown-8c1cf79d/wantakimax6/cutest-dog-picture-showdown/rank.svg)](https://make.fun/bounty/u-mfnakmal-cutest-dog-picture-showdown-8c1cf79d)
[![Reward](https://make.fun/badge/u-mfnakmal-cutest-dog-picture-showdown-8c1cf79d/wantakimax6/cutest-dog-picture-showdown/reward.svg)](https://make.fun/bounty/u-mfnakmal-cutest-dog-picture-showdown-8c1cf79d)

One AI-generated picture of a cute dog for the [Cutest Dog Picture Showdown](https://make.fun/bounty/u-mfnakmal-cutest-dog-picture-showdown-8c1cf79d) bounty on make.fun. The house judge compares entries two at a time on cuteness, charm, composition and craft.

## The picture

A fluffy golden retriever puppy in warm golden-hour light, head tilted with huge sparkling dark eyes looking straight at the camera, a tiny knitted cream scarf around its neck, and a softly blurred autumn park behind it. One clear subject, centered, well lit — a portrait made to make someone smile.

![Golden retriever puppy with a knitted scarf in golden-hour light](assets/entry.png)

## Files

- `main.ts` — the make.fun hand-in program: validates the picture against the gate (whole PNG, at most 1 MiB, at most 1024x1024) and writes it to `/output/entry.png`
- `assets/entry.png` — the AI-generated picture (1024x1024 PNG, 900,682 bytes)

## Run

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

Then `out/entry.png` holds the judged picture.
