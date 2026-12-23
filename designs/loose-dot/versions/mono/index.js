// Loose dot: a solid disc with one slit is an e. The end of its lip has broken off as a dot,
// which rests in the corner of the square the disc fits in.
import opentype from 'opentype.js'
import { Resvg } from '@resvg/resvg-js'
import { readFileSync, writeFileSync } from 'fs'

const at = p => new URL(p, import.meta.url)
const fb = readFileSync(at('node_modules/@fontsource/inter-tight/files/inter-tight-latin-800-normal.woff'))
const font = opentype.parse(fb.buffer.slice(fb.byteOffset, fb.byteOffset + fb.byteLength))

const n = v => +v.toFixed(2)
const S = 1200, CX = 600, CY = 470, R = 250 // canvas, disc centre and radius
const GAP = .21 * R                         // slit height, and the space between lip and dot
const DOT = .32 * R                         // dot radius
const BAR = .03 * R                         // how far the bar hangs below the centre
const SLIT = .48 * R                        // how far the slit runs past the centre
const SIZE = 132, TRACK = -.005, BASE = 965 // wordmark size, tracking and baseline

const lip = R - 2 * DOT - GAP               // right edge of the lip, measured from the centre
const x = v => n(CX + v), y = v => n(CY + v), edge = v => Math.sqrt(R * R - v * v)
const mark = `<path d="M${x(edge(BAR))} ${y(BAR)}H${x(-SLIT)}V${y(BAR + GAP)}H${x(lip)}V${y(edge(lip))}A${R} ${R} 0 1 1 ${x(edge(BAR))} ${y(BAR)}Z"/><circle cx="${x(R - DOT)}" cy="${y(R - DOT)}" r="${n(DOT)}"/>`

// wordmark, laid out glyph by glyph: opentype.js can't run Inter Tight's substitution tables
const gs = [...'evicted.page'].map(c => font.charToGlyph(c)), em = v => v / font.unitsPerEm * SIZE
const step = (g, i) => gs[i + 1] ? em(g.advanceWidth + font.getKerningValue(g, gs[i + 1])) + TRACK * SIZE : em(g.advanceWidth)
let pen = CX - gs.reduce((s, g, i) => s + step(g, i), 0) / 2
const wordmark = `<path d="${gs.map((g, i) => (d => (pen += step(g, i), d))(g.getPath(pen, BASE, SIZE).toPathData(2))).join('')}"/>`

const THEMES = {
  dark: { bg: '#000000', ink: '#ffffff' },
  light: { bg: '#ffffff', ink: '#000000' },
  transparent: { ink: '#808080' },
}
const box = r => [CX - r, CY - r, r * 2, r * 2].map(n)
const ZOOM = box(R * 1.3)
const OUT = {
  'logo-dark': [THEMES.dark, [0, 0, S, S], 1],
  'logo-light': [THEMES.light, [0, 0, S, S], 1],
  mark: [THEMES.transparent, box(R)],
  'zoom-dark': [THEMES.dark, ZOOM],
  'zoom-light': [THEMES.light, ZOOM],
  'zoom-transparent': [THEMES.transparent, ZOOM],
}
const svg = ({ bg, ink }, [vx, vy, vw, vh], text) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${vx} ${vy} ${vw} ${vh}" width="${vw}" height="${vh}">
${bg ? `<rect x="${vx}" y="${vy}" width="${vw}" height="${vh}" fill="${bg}"/>\n` : ''}<g fill="${ink}">${mark}${text ? wordmark : ''}</g>
</svg>`

for (const [file, [theme, view, text]] of Object.entries(OUT)) {
  const s = svg(theme, view, text)
  writeFileSync(at(file + '.svg'), s)
  writeFileSync(at(file + '.png'), new Resvg(s, { fitTo: { mode: 'width', value: 2048 } }).render().asPng())
}
