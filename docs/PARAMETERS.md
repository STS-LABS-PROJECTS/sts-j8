# STS-J8 — parameters

Every parameter the host sees, in host order (the order is the parameter id: `dsp/J8Params.h`). Ranges are in the
parameter's own units; the interface may show some of them in friendlier ones (a cutoff in Hz, a time in ms).
All 111 are automatable and saved with your project.

- [Global](#global)
- [Upper](#upper)
- [Lower](#lower)
- [Bend](#bend)
- [Wheel](#wheel)
- [Delay](#delay)
- [Reverb](#reverb)

## Global

| # | Parameter | Range | Default |
|--:|:--|:--|:--|
| 86 | Key Mode | Whole · Dual · Split | Whole |
| 87 | Assign Mode | Solo · Unison · Poly 1 · Poly 2 | Poly 1 |
| 88 | Split Point | 24 … 96 | 60 |
| 89 | Panel | Upper · Lower | Upper |
| 90 | Unison Detune | 0 … 100 % | 30 % |
| 91 | Balance | 0 … 100 % | 50 % |
| 92 | Age | 0 … 100 % | 30 % |
| 93 | Spread | 0 … 100 % | 30 % |
| 94 | Volume | 0 … 100 % | 50 % |
| 95 | Master Tune | −100 … 100 % | 0 % |
| 100 | Chorus | Off · I · II | Off |
| 106 | Ping-Pong | Off · On | On |

## Upper

| # | Parameter | Range | Default |
|--:|:--|:--|:--|
| 0 | Upper VCO 1 Wave | Triangle · Saw · Pulse · Square | Saw |
| 1 | Upper VCO 1 Range | 16' · 8' · 4' · 2' | 8' |
| 2 | Upper VCO 2 Wave | Sine · Saw · Pulse · Noise | Saw |
| 3 | Upper VCO 2 Tune | −12 … 24 st | 0 st |
| 4 | Upper VCO 2 Fine | −100 … 100 % | 12 % |
| 5 | Upper VCO 2 Low Freq | Off · On | Off |
| 6 | Upper Sync | Off · 2 → 1 · 1 → 2 | Off |
| 7 | Upper Cross Mod | 0 … 100 % | 0 % |
| 8 | Upper Source Mix | 0 … 100 % | 50 % |
| 9 | Upper Pulse Width | 0 … 100 % | 0 % |
| 10 | Upper PW Source | ENV 1 · Manual · LFO | Manual |
| 11 | Upper VCO LFO Mod | 0 … 100 % | 0 % |
| 12 | Upper VCO ENV Mod | −100 … 100 % | 0 % |
| 13 | Upper VCO Mod Dest | VCO 2 · Both · VCO 1 | Both |
| 14 | Upper HPF | 0 … 100 % | 0 % |
| 15 | Upper Cutoff | 0 … 100 % | 70 % |
| 16 | Upper Resonance | 0 … 100 % | 0 % |
| 17 | Upper Slope | 24 dB · 12 dB | 24 dB |
| 18 | Upper VCF ENV Mod | 0 … 100 % | 30 % |
| 19 | Upper VCF ENV Select | ENV 1 · ENV 2 | ENV 1 |
| 20 | Upper VCF LFO Mod | 0 … 100 % | 0 % |
| 21 | Upper VCF Key Follow | 0 … 100 % | 50 % |
| 22 | Upper VCA Level | 0 … 100 % | 80 % |
| 23 | Upper VCA LFO Mod | 0 … 100 % | 0 % |
| 24 | Upper ENV 1 Attack | 0 … 100 % | 0 % |
| 25 | Upper ENV 1 Decay | 0 … 100 % | 45 % |
| 26 | Upper ENV 1 Sustain | 0 … 100 % | 40 % |
| 27 | Upper ENV 1 Release | 0 … 100 % | 30 % |
| 28 | Upper ENV 1 Key Follow | Off · On | Off |
| 29 | Upper ENV 1 Polarity | Normal · Inverted | Normal |
| 30 | Upper ENV 2 Attack | 0 … 100 % | 0 % |
| 31 | Upper ENV 2 Decay | 0 … 100 % | 50 % |
| 32 | Upper ENV 2 Sustain | 0 … 100 % | 100 % |
| 33 | Upper ENV 2 Release | 0 … 100 % | 30 % |
| 34 | Upper ENV 2 Key Follow | Off · On | Off |
| 35 | Upper LFO Wave | Sine · Ramp · Square · Random | Sine |
| 36 | Upper LFO Rate | 0 … 100 % | 55 % |
| 37 | Upper LFO Delay | 0 … 100 % | 0 % |
| 38 | Upper Portamento | 0 … 100 % | 0 % |
| 39 | Upper Velocity → VCF | 0 … 100 % | 0 % |
| 40 | Upper Velocity → VCA | 0 … 100 % | 30 % |
| 41 | Upper Transpose | −24 … 24 st | 0 st |
| 42 | Upper Hold | Off · On | Off |

## Lower

| # | Parameter | Range | Default |
|--:|:--|:--|:--|
| 43 | Lower VCO 1 Wave | Triangle · Saw · Pulse · Square | Saw |
| 44 | Lower VCO 1 Range | 16' · 8' · 4' · 2' | 8' |
| 45 | Lower VCO 2 Wave | Sine · Saw · Pulse · Noise | Saw |
| 46 | Lower VCO 2 Tune | −12 … 24 st | 0 st |
| 47 | Lower VCO 2 Fine | −100 … 100 % | 12 % |
| 48 | Lower VCO 2 Low Freq | Off · On | Off |
| 49 | Lower Sync | Off · 2 → 1 · 1 → 2 | Off |
| 50 | Lower Cross Mod | 0 … 100 % | 0 % |
| 51 | Lower Source Mix | 0 … 100 % | 50 % |
| 52 | Lower Pulse Width | 0 … 100 % | 0 % |
| 53 | Lower PW Source | ENV 1 · Manual · LFO | Manual |
| 54 | Lower VCO LFO Mod | 0 … 100 % | 0 % |
| 55 | Lower VCO ENV Mod | −100 … 100 % | 0 % |
| 56 | Lower VCO Mod Dest | VCO 2 · Both · VCO 1 | Both |
| 57 | Lower HPF | 0 … 100 % | 0 % |
| 58 | Lower Cutoff | 0 … 100 % | 45 % |
| 59 | Lower Resonance | 0 … 100 % | 0 % |
| 60 | Lower Slope | 24 dB · 12 dB | 24 dB |
| 61 | Lower VCF ENV Mod | 0 … 100 % | 40 % |
| 62 | Lower VCF ENV Select | ENV 1 · ENV 2 | ENV 1 |
| 63 | Lower VCF LFO Mod | 0 … 100 % | 0 % |
| 64 | Lower VCF Key Follow | 0 … 100 % | 50 % |
| 65 | Lower VCA Level | 0 … 100 % | 80 % |
| 66 | Lower VCA LFO Mod | 0 … 100 % | 0 % |
| 67 | Lower ENV 1 Attack | 0 … 100 % | 0 % |
| 68 | Lower ENV 1 Decay | 0 … 100 % | 45 % |
| 69 | Lower ENV 1 Sustain | 0 … 100 % | 40 % |
| 70 | Lower ENV 1 Release | 0 … 100 % | 30 % |
| 71 | Lower ENV 1 Key Follow | Off · On | Off |
| 72 | Lower ENV 1 Polarity | Normal · Inverted | Normal |
| 73 | Lower ENV 2 Attack | 0 … 100 % | 0 % |
| 74 | Lower ENV 2 Decay | 0 … 100 % | 50 % |
| 75 | Lower ENV 2 Sustain | 0 … 100 % | 80 % |
| 76 | Lower ENV 2 Release | 0 … 100 % | 30 % |
| 77 | Lower ENV 2 Key Follow | Off · On | Off |
| 78 | Lower LFO Wave | Sine · Ramp · Square · Random | Sine |
| 79 | Lower LFO Rate | 0 … 100 % | 55 % |
| 80 | Lower LFO Delay | 0 … 100 % | 0 % |
| 81 | Lower Portamento | 0 … 100 % | 0 % |
| 82 | Lower Velocity → VCF | 0 … 100 % | 0 % |
| 83 | Lower Velocity → VCA | 0 … 100 % | 30 % |
| 84 | Lower Transpose | −24 … 24 st | 0 st |
| 85 | Lower Hold | Off · On | Off |

## Bend

| # | Parameter | Range | Default |
|--:|:--|:--|:--|
| 96 | Bend → VCO | 0 … 12 | 2 |
| 97 | Bend → VCF | 0 … 100 % | 0 % |

## Wheel

| # | Parameter | Range | Default |
|--:|:--|:--|:--|
| 98 | Wheel → VCO | 0 … 100 % | 30 % |
| 99 | Wheel → VCF | 0 … 100 % | 0 % |

## Delay

| # | Parameter | Range | Default |
|--:|:--|:--|:--|
| 101 | Delay On | Off · On | Off |
| 102 | Delay Time | 1/16 · 1/8T · 1/8 · 1/4T · 1/8D · 1/4 · 1/4D · 1/2 | 1/8D |
| 103 | Delay Feedback | 0 … 100 % | 35 % |
| 104 | Delay Mix | 0 … 100 % | 25 % |
| 105 | Delay Tone | 0 … 100 % | 55 % |

## Reverb

| # | Parameter | Range | Default |
|--:|:--|:--|:--|
| 107 | Reverb On | Off · On | Off |
| 108 | Reverb Size | 0 … 100 % | 45 % |
| 109 | Reverb Damp | 0 … 100 % | 50 % |
| 110 | Reverb Mix | 0 … 100 % | 22 % |


[← back to the README](../README.md)
