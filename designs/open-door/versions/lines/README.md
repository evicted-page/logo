# Open door: lines

<img src="zoom-dark.png" width="320" alt="Open door, dark"> <img src="zoom-light.png" width="320" alt="Open door, light">

An E at the top left, out of the open door at the bottom right. The arms of the E and the open door are slanted by the same 24 degrees, and every line is the same width, so the two read as one mark. Black and white only, like the site.

The slanted parts are flat shapes pushed down with `skewY`, which keeps every end and join upright and sharp. [resvg](https://github.com/thx/resvg-js) renders the PNGs.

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

The settings at the top of `index.js` control the line width (`W`), the angle (`A`), the size of the E (`E`), the place and size of the door (`D`) and the margin (`PAD`).
