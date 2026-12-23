# Loose dot: mono

![Loose dot, dark](logo-dark.png)

<img src="zoom-dark.png" width="240" alt="zoom, dark"> <img src="zoom-light.png" width="240" alt="zoom, light">

A solid disc with a single slit in it is an e. The end of its lip has broken off as a dot, the one in evicted.page, and come to rest in the corner. Black and white only, like the site.

The slit and the space between the lip and the dot are the same width. The dot lines up with the right and bottom edges of the disc, so the whole mark fits exactly in a square. The wordmark underneath is set in Inter Tight ExtraBold. [opentype.js](https://github.com/opentypejs/opentype.js) turns it into outlines, and [resvg](https://github.com/thx/resvg-js) renders the PNGs.

```sh
bun install
bun run build
```

| file | what |
| --- | --- |
| `logo-dark.svg` / `logo-dark.png` | mark + wordmark on black |
| `logo-light.svg` / `logo-light.png` | mark + wordmark on white |
| `mark.svg` / `mark.png` | mark only, no margin, transparent, works on light and dark |
| `zoom-dark.svg` / `zoom-dark.png` | no text, mark in a square with a margin, on black |
| `zoom-light.svg` / `zoom-light.png` | no text, mark in a square with a margin, on white |
| `zoom-transparent.svg` / `zoom-transparent.png` | no text, mark in a square with a margin, transparent |

The settings at the top of `index.js` control the disc (`CX`, `CY`, `R`), the slit and spacing (`GAP`, `SLIT`), the dot (`DOT`), how far the bar hangs below the centre (`BAR`) and the wordmark (`SIZE`, `TRACK`, `BASE`).
