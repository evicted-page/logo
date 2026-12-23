# Open door: lines

<img src="zoom-dark.png" width="320" alt="Open door, dark"> <img src="zoom-light.png" width="320" alt="Open door, light">

An E at the top left, out of the open door at the bottom right. The door is also a page with its corner folded, so the mark says both halves of the name. The arms of the E and the page are slanted by the same 24 degrees, and every line is the same thin width. Black and white only, like the site.

The E is a flat shape pushed down with `skewY`, which keeps the ends of its arms upright. The script measures the finished mark and centres it in its square. [resvg](https://github.com/thx/resvg-js) renders the PNGs.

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

The lines are thin, so use it at 32px or larger.

The settings at the top of `index.js` control the line width (`W`), the angle (`A`), the size of the E (`E`), the place and size of the doorway (`D`), the page and its fold (`P`) and the margin (`PAD`).
