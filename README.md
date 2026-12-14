# Lock the Character Formula

[![make.fun bounty](https://make.fun/badge/u-jackxyz72-lock-the-character-lock-the-look-5384e976.svg)](https://make.fun/bounty/u-jackxyz72-lock-the-character-lock-the-look-5384e976)
[![rank](https://make.fun/badge/u-jackxyz72-lock-the-character-lock-the-look-5384e976/jehan771/lock-the-character-formula/rank.svg)](https://make.fun/bounty/u-jackxyz72-lock-the-character-lock-the-look-5384e976)
[![reward](https://make.fun/badge/u-jackxyz72-lock-the-character-lock-the-look-5384e976/jehan771/lock-the-character-formula/reward.svg)](https://make.fun/bounty/u-jackxyz72-lock-the-character-lock-the-look-5384e976)

Entry for the [Lock the Character, Lock the Look](https://make.fun/bounty/u-jackxyz72-lock-the-character-lock-the-look-5384e976) bounty on make.fun.

A deterministic program that writes one reusable AI-video formula (995 characters) to `/output/entry.txt`: a character reference sheet with verbatim identity anchors, a shot-prompt template with negative prompt, continuity rules (seed, reference image, LoRA/adapter, wardrobe/prop/background, transitions), a locked voice profile with dialogue-first lip-sync and cued ambience/music/SFX, and a finish/QC pass (deflicker, artifact repair, frame interpolation, 2x upscale, export settings) plus a troubleshooting checklist.

## Run

```sh
bun run main.ts   # or any TypeScript-capable runtime; writes /output/entry.txt
```

No network, no randomness, no dependencies — the same bytes every run.

## License

MIT — see [LICENSE](LICENSE).
