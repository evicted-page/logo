# Open door: lines

<img src="zoom-dark.png" width="320" alt="Open door, dark"> <img src="zoom-light.png" width="320" alt="Open door, light">

A door standing open, and the door is a page with its corner folded. One thin line width throughout, black and white only, like the site.

The page hangs from the left side of the doorway and swings out by 24 degrees. The script works out the mark's outer edges and centres it in its square. [resvg](https://github.com/thx/resvg-js) renders the PNGs.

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
| `favicon.svg` | thicker lines for browser tabs, black or white to match the browser theme |

The lines are thin, so use `favicon.svg` below 32px.

The settings at the top of `index.js` control the line width (`W`, and `BOLD` for the favicon), how far the door is open (`A`), the doorway (`D`), the page and its fold (`P`) and the margin (`PAD`).
