// Lock the Character, Lock the Look — deterministic entry writer.
// Writes one reusable AI-video formula (995 chars) to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";

const lines: string[] = [
  "LOCK THE LOOK—same character/voice/finish",
  "1 REF SHEET: front/side/back,6 expressions,4 poses. Anchors verbatim: face/eyes/hair/outfit/palette-hex/proportions. 'Milo,9,round face,amber eyes,teal bob,mustard hoodie,#0E7C7B,1:4.'",
  "2 SHOT: [anchors]+[action/expression]+[camera lens/move/framing]+[place/time]+[lighting]+[style]; NEG: morphing face,extra fingers,outfit/colour swap,text.",
  "3 CONTINUITY: fixed seed; reference image each shot; LoRA/adapter .7-.85 if avail.; same wardrobe/prop/background palette; end-frame N=start/ref N+1; transition:cut on action,match eyeline/direction.",
  "4 SOUND: voice profile (age/pitch/accent/pace/emotion),same TTS clone+seed; dialogue first,lip-sync to phonemes,.3s pauses; ambience bed,music -18dB under speech,SFX on action.",
  "5 FINISH: 720p gen,deflicker/artifact repair,interpolate 24/30fps,upscale 2x last; H.264 CRF16-18,sRGB,-14 LUFS; QC vs sheet.",
  "FIX drift:raise ref/LoRA,cut motion; flicker:lock seed/light; lips:shorten/re-time; swap:restate anchors+NEG.",
];

const entry: string = lines.join("\n");
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
