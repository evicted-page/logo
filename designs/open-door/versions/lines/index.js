// Open door: an E at the top left, out of the open door at the bottom right. The E's arms and
// the door leaf are slanted by the same angle, so the two read as one mark.
import { Resvg } from '@resvg/resvg-js'
import { writeFileSync } from 'fs'

const at = p => new URL(p, import.meta.url)
const n = v => +v.toFixed(2)
const W = 60                              // line width
const A = 24                              // how far the door is open, and the slant of the E, in degrees
const E = { w: 340, h: 500 }              // the E, at 0 0
const D = { x: 480, y: 320, w: 460, h: 560, leaf: 290 } // doorway, and the width of its open leaf
const PAD = .22                           // margin of the zoom renders, as a share of the mark

// slanted parts are flat shapes pushed down by skewY, which keeps every end and join upright.
// T is the height a line needs there to come out W thick
const slope = Math.tan(A * Math.PI / 180), T = n(W / Math.cos(A * Math.PI / 180))
const bar = (x, y, w, h) => `M${n(x)} ${n(y)}h${n(w)}v${n(h)}h${n(-w)}z`
const e = bar(0, 0, W, E.h) + [0, (E.h - T) / 2, E.h - T].map(y => bar(0, y, E.w, T)).join('')
const leaf = bar(0, 0, W, D.h) + bar(D.leaf - W, 0, W, D.h) + bar(0, 0, D.leaf, T) + bar(0, D.h - T, D.leaf, T)
const frame = bar(0, 0, D.w, W) + bar(D.w - W, 0, W, D.h)
const mark = `<path transform="skewY(${A})" d="${e}"/>
<g transform="translate(${D.x} ${D.y})"><path d="${frame}"/><path transform="skewY(${A})" d="${leaf}"/></g>`

const w = D.x + D.w, h = D.y + D.h + D.leaf * slope, side = Math.max(w, h)
const box = pad => {
  const s = Math.ceil(side * (1 + 2 * pad))
  return [n((w - s) / 2), n((h - s) / 2), s, s]
}
const svg = ({ bg, ink }, [x, y, w, h]) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${x} ${y} ${w} ${h}" width="${w}" height="${h}">
${bg ? `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${bg}"/>\n` : ''}<g fill="${ink}">
${mark}
</g>
</svg>`

const THEMES = {
  dark: { bg: '#000000', ink: '#ffffff' },
  light: { bg: '#ffffff', ink: '#000000' },
  transparent: { ink: '#808080' },
}
const OUT = {
  mark: [THEMES.transparent, box(0)],
  'zoom-dark': [THEMES.dark, box(PAD)],
  'zoom-light': [THEMES.light, box(PAD)],
  'zoom-transparent': [THEMES.transparent, box(PAD)],
}
for (const [file, [theme, view]] of Object.entries(OUT)) {
  const s = svg(theme, view)
  writeFileSync(at(file + '.svg'), s)
  writeFileSync(at(file + '.png'), new Resvg(s, { fitTo: { mode: 'width', value: 2048 } }).render().asPng())
}
