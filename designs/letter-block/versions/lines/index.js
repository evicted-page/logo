// Letter block: evicted.page folded into a square of lines, four rows of three. Every line and
// every gap is one unit wide, and each row's letters stretch until the row fills the square.
import { Resvg } from '@resvg/resvg-js'
import { writeFileSync } from 'fs'

const at = p => new URL(p, import.meta.url)
const n = v => +v.toFixed(3)
const ROWS = ['evi', 'cte', 'd.p', 'age']
const H = 5, S = ROWS.length * (H + 1) - 1 // letter height and side of the square, in line widths
const PAD = 4.5                            // margin of the zoom renders
const CUT = 1                              // how much of the d's corners is cut off

// letters in a w x 5 box: lines are centred on the half units, v and a are filled outlines
const line = d => `<path d="${d}"/>`
const slant = (w, y) => {
  let t = 1, k
  for (let i = 9; i--; t = Math.hypot(1, k)) k = (w - t) / 2 / H // t is the width that makes the slope one unit thick
  return `<path class="f" d="M0 ${y(0)}H${n(t)}L${n(w / 2)} ${n(y((w / 2 - t) / k))}L${n(w - t)} ${y(0)}H${n(w)}L${n((w + t) / 2)} ${y(H)}H${n((w - t) / 2)}Z"/>`
}
const ABC = {
  e: w => line(`M0 .5H${w}M0 2.5H${w}M0 4.5H${w}`),
  v: w => slant(w, y => y),
  i: () => line('M.5 0V5'),
  c: w => line(`M${w} .5H.5V4.5H${w}`),
  t: w => line(`M0 .5H${w}M${w / 2} .5V5`),
  d: w => line(`M.5 .5H${w - .5 - CUT}L${w - .5} ${.5 + CUT}V${4.5 - CUT}L${w - .5 - CUT} 4.5H.5Z`),
  '.': () => '<circle class="f" cx=".5" cy="4.5" r=".5"/>',
  p: w => line(`M.5 5V.5H${w - .5}V2.5H.5`),
  a: w => slant(w, y => H - y),
  g: w => line(`M${w} .5H.5V4.5H${w - .5}V2.5H${w / 2}`),
}
const thin = c => 'i.'.includes(c) // one line wide, never stretched
const block = ROWS.map((r, j) => {
  const cs = [...r], slim = cs.filter(thin).length, w = (S - (cs.length - 1) - slim) / (cs.length - slim)
  let x = 0
  return cs.map(c => {
    const g = `<g transform="translate(${n(x)} ${j * (H + 1)})">${ABC[c](w)}</g>`
    x += (thin(c) ? 1 : w) + 1
    return g
  }).join('')
}).join('\n')

const svg = ({ bg, ink }, p) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${-p} ${-p} ${S + 2 * p} ${S + 2 * p}" width="1024" height="1024">
<style>path{fill:none;stroke:${ink}}.f{fill:${ink};stroke:none}</style>
${bg ? `<rect x="${-p}" y="${-p}" width="${S + 2 * p}" height="${S + 2 * p}" fill="${bg}"/>\n` : ''}${block}
</svg>`

const THEMES = {
  dark: { bg: '#000000', ink: '#ffffff' },
  light: { bg: '#ffffff', ink: '#000000' },
  transparent: { ink: '#808080' },
}
const OUT = {
  mark: [THEMES.transparent, 0],
  'zoom-dark': [THEMES.dark, PAD],
  'zoom-light': [THEMES.light, PAD],
  'zoom-transparent': [THEMES.transparent, PAD],
}
for (const [file, [theme, pad]] of Object.entries(OUT)) {
  const s = svg(theme, pad)
  writeFileSync(at(file + '.svg'), s)
  writeFileSync(at(file + '.png'), new Resvg(s, { fitTo: { mode: 'width', value: 2048 } }).render().asPng())
}
