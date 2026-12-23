# Letter block: lines

<img src="zoom-dark.png" width="320" alt="Letter block, dark"> <img src="zoom-light.png" width="320" alt="Letter block, light">

A square of lines that turns out to say evicted.page. The name is folded into four rows, `evi`, `cte`, `d.p` and `age`, so you see the pattern first and the words second.

Every line is one unit wide and so is every gap between letters and rows, which is why the square looks even. Each row's letters stretch until the row is 23 units wide, the same as the four rows are tall. The i and the dot stay one unit wide, so the letters next to them get longer lines. An e is just three lines. [resvg](https://github.com/thx/resvg-js) renders the PNGs.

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

The lines need room, so use it at 64px or larger. For favicons, [loose-dot](../../../loose-dot/versions/mono) stays sharp down to 16px.

The settings at the top of `index.js` control how the name is split (`ROWS`), the margin (`PAD`) and the cut corners of the d (`CUT`). The letters are drawn by hand in `ABC`.
