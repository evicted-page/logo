// Open door: a door standing open, and the door is a page with its corner folded.
import { Resvg } from '@resvg/resvg-js'
import { writeFileSync } from 'fs'

const at = p => new URL(p, import.meta.url)
const n = v => +v.toFixed(2)
const W = 26                    // line width
const A = 24                    // how far the door is open, in degrees
const D = { w: 480, h: 620 }    // doorway, measured to the middle of its lines
const P = { w: 325, fold: 115 } // the page: its width and how much of the corner is folded
const PAD = .24                 // margin of the zoom renders, as a share of the mark

const slope = Math.tan(A * Math.PI / 180), c = P.w - P.fold
// a line through points on the page, given flat and measured from the hinge
const page = (...pts) => 'M' + pts.map(([x, y]) => `${x} ${n(y + x * slope)}`).join('L')
const mark = `<path d="M0 ${D.h}V0H${D.w}V${D.h}${page([0, 0], [c, 0], [P.w, P.fold], [P.w, D.h], [0, D.h], [0, 0])}${page([c, 0], [c, P.fold], [P.w, P.fold])}"/>`

// the mark's outer edges: half a line past the frame, and the sharp bottom corner of the page
const top = -W / 2, h = D.h + (P.w + W / 2) * slope + W / 2 / Math.cos(A * Math.PI / 180) - top
const box = pad => {
  const s = Math.ceil(h * (1 + 2 * pad))
  return [n((D.w - s) / 2), n(top + (h - s) / 2), s, s]
}
const svg = ({ bg, ink }, [x, y, w, h]) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${x} ${y} ${w} ${h}" width="${w}" height="${h}">
${bg ? `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${bg}"/>\n` : ''}<g fill="none" stroke="${ink}" stroke-width="${W}" stroke-miterlimit="10">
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
