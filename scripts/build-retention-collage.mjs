import fs from 'node:fs'
import path from 'node:path'

const graphFolder = process.argv[2]
const output = process.argv[3]
if (!graphFolder || !output) throw new Error('Usage: node scripts/build-retention-collage.mjs graph-folder output.svg')

const panels = [
  ['graph-01-cell-7.png', 70, 170, 710, 255],
  ['graph-02-cell-28.png', 820, 170, 710, 255],
  ['graph-05-cell-38.png', 70, 475, 710, 350],
  ['graph-06-cell-39.png', 820, 475, 710, 350],
]

const imageTags = panels.map(([filename, x, y, width, height]) => {
  const data = fs.readFileSync(path.join(graphFolder, filename)).toString('base64')
  return `<rect x="${x - 8}" y="${y - 8}" width="${width + 16}" height="${height + 16}" rx="8" fill="#fffdf8" stroke="#b8b2a8"/><image href="data:image/png;base64,${data}" x="${x}" y="${y}" width="${width}" height="${height}" preserveAspectRatio="xMidYMid meet"/>`
}).join('\n')

const svg = `<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" width="1600" height="900" viewBox="0 0 1600 900">
  <rect width="1600" height="900" fill="#f4f0e8"/>
  <rect x="0" y="0" width="22" height="900" fill="#3157c8"/>
  <text x="70" y="72" fill="#172033" font-family="Georgia, serif" font-size="52">14-Day Player Retention</text>
  <text x="72" y="112" fill="#626979" font-family="Arial, sans-serif" font-size="20">Behavior, model performance, and feature importance</text>
  <rect x="1270" y="58" width="260" height="44" rx="3" fill="none" stroke="#3157c8" stroke-width="2"/>
  <text x="1400" y="86" text-anchor="middle" fill="#3157c8" font-family="Arial, sans-serif" font-size="15" letter-spacing="2">MODEL DIAGNOSTICS</text>
  ${imageTags}
</svg>`

fs.writeFileSync(output, svg)
console.log(output)
