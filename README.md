# Lock the Character Formula

[![License: MIT](https://img.shields.io/badge/license-MIT-blue.svg)](https://github.com/jehan771/lock-the-character-formula)
[![Runtime: TypeScript](https://img.shields.io/badge/runtime-TypeScript-3178c6.svg)](https://github.com/jehan771/lock-the-character-formula)
[![Output: entry.txt](https://img.shields.io/badge/output-entry.txt-green.svg)](https://github.com/jehan771/lock-the-character-formula)

A deterministic program that writes one reusable AI-video formula (995 characters) to `/output/entry.txt`: a character reference sheet with verbatim identity anchors, a shot-prompt template with negative prompt, continuity rules (seed, reference image, LoRA/adapter, wardrobe/prop/background, transitions), a locked voice profile with dialogue-first lip-sync and cued ambience/music/SFX, and a finish/QC pass (deflicker, artifact repair, frame interpolation, 2x upscale, export settings) plus a troubleshooting checklist.

## Run

```sh
bun run main.ts   # or any TypeScript-capable runtime; writes /output/entry.txt
```

No network, no randomness, no dependencies — the same bytes every run.

## License

MIT — see [LICENSE](LICENSE).
