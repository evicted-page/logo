# Kick: lines

<img src="zoom-dark.png" width="320" alt="Kick, dark"> <img src="zoom-light.png" width="320" alt="Kick, light">

An E getting kicked out. Seven loose lines, all the same weight: four make the E and three make the foot, which are the sole, toe to shin, and heel to calf. No line touches another. The E tips back from the hit and the leg comes in from the corner. Drawn from a hand sketch.

The script measures the finished mark and centres it in its square. [resvg](https://github.com/thx/resvg-js) renders the PNGs.

```sh
bun install
bun run build
```

| file | what |
| --- | --- |
| `mark.svg` / `mark.png` | no margin, transparent, works on light and dark |
| `zoom-dark.svg` / `zoom-dark.png` | with a margin, on black |
| `zoom-light.svg` / `zoom-light.png` | with a margin, on white |
| `zoom-transparent.svg` / `zoom-transparent.png` | with a margin, transparent |

The settings at the top of `index.js` control the line width (`W`), the gaps between lines (`GAP`), the height and tilt of the E (`H`, `TIP`), the angle and length of the leg (`KICK`, `LEG`) and the margin (`PAD`).
