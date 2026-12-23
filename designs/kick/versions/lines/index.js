// Kick: seven loose lines. Four make an E, three make the foot that kicks it out.
import { Resvg } from '@resvg/resvg-js'
import { writeFileSync } from 'fs'

const at = p => new URL(p, import.meta.url)
const { max, ceil } = Math
const W = 44, GAP = 70 // line width, and how far a line starts from the middle of the one it would touch
const H = 400          // height of the E
const TIP = -14        // how far the E tips back, in degrees
const KICK = 24        // angle the leg comes in at, in degrees
const LEG = 490        // length of the leg from the sole
const PAD = .16        // margin of the zoom renders, as a share of the mark

const E = `M0 0V${H}M${GAP} 0H${H * .67}M${GAP} ${H / 2}H${H * .49}M${GAP} ${H}H${H * .67}`
// sole flat against x = 0, toe up: the sole, then toe to shin, then heel to calf
const FOOT = `M0 -200V200M${GAP} -200C115 -200 132 -160 153 -115C180 -55 217 -30 282 -30H${LEG}M${GAP} 200H122C192 200 202 155 272 155H${LEG}`
const mark = `<g fill="none" stroke-width="${W}" stroke-linecap="round" stroke-linejoin="round">
<path transform="translate(110 130) rotate(${TIP})" d="${E}"/>
<path transform="translate(505 605) rotate(${KICK})" d="${FOOT}"/>
</g>`

// square the mark fits in, measured from a render so it is centred on what you see
const b = new Resvg(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1100 1100" width="1100" height="1100"><g stroke="#000">${mark}</g></svg>`).innerBBox()
const side = ceil(max(b.width, b.height))
const box = pad => {
  const s = Math.round(side * (1 + 2 * pad))
  return [b.x + b.width / 2 - s / 2, b.y + b.height / 2 - s / 2, s, s]
}
const svg = ({ bg, ink }, [x, y, w, h]) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${x} ${y} ${w} ${h}" width="${w}" height="${h}">
${bg ? `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${bg}"/>\n` : ''}<g stroke="${ink}">${mark}</g>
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
