// Open door: an E at the top left, out of the open door at the bottom right. The door is also a
// page, with its corner folded. The E's arms and the page are slanted by the same angle.
import { Resvg } from '@resvg/resvg-js'
import { writeFileSync } from 'fs'

const at = p => new URL(p, import.meta.url)
const n = v => +v.toFixed(2)
const W = 30                                 // line width
const A = 24                                 // how far the door is open, and the slant of the E, in degrees
const E = { w: 340, h: 500 }                 // the E, at 0 0
const D = { x: 495, y: 335, w: 430, h: 545 } // doorway, measured to the middle of its lines
const P = { w: 285, fold: 105 }              // the page: its width and how much of the corner is folded
const PAD = .2                               // margin of the zoom renders, as a share of the mark

const slope = Math.tan(A * Math.PI / 180), T = W / Math.cos(A * Math.PI / 180)
// the E is a flat shape pushed down by skewY, so its arms end upright. T keeps them W thick
const bar = (x, y, w, h) => `M${n(x)} ${n(y)}h${n(w)}v${n(h)}h${n(-w)}z`
const e = bar(0, 0, W, E.h) + [0, (E.h - T) / 2, E.h - T].map(y => bar(0, y, E.w, T)).join('')
// a line through points on the page, given flat and measured from the hinge
const page = (...pts) => 'M' + pts.map(([x, y]) => `${n(D.x + x)} ${n(D.y + y + x * slope)}`).join('L')
const c = P.w - P.fold
const door = `M${D.x} ${D.y + D.h}V${D.y}H${D.x + D.w}V${D.y + D.h}` +
  page([0, 0], [c, 0], [P.w, P.fold], [P.w, D.h], [0, D.h], [0, 0]) + page([c, 0], [c, P.fold], [P.w, P.fold])
const mark = `<path transform="skewY(${A})" d="${e}" stroke="none"/>
<path d="${door}" fill="none" stroke-width="${W}" stroke-miterlimit="10"/>`

// square the mark fits in, measured from a render
const b = new Resvg(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 1200" width="1200" height="1200"><g stroke="#000">${mark}</g></svg>`).innerBBox()
const box = pad => {
  const s = Math.ceil(Math.max(b.width, b.height) * (1 + 2 * pad))
  return [n(b.x + (b.width - s) / 2), n(b.y + (b.height - s) / 2), s, s]
}
const svg = ({ bg, ink }, [x, y, w, h]) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${x} ${y} ${w} ${h}" width="${w}" height="${h}">
${bg ? `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${bg}"/>\n` : ''}<g fill="${ink}" stroke="${ink}">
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
