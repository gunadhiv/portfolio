import fs from 'node:fs'
import path from 'node:path'

const source = process.argv[2]
const output = process.argv[3]
if (!source || !output) throw new Error('Usage: node scripts/extract-retention-graphs.mjs notebook.ipynb output-folder')

const notebook = JSON.parse(fs.readFileSync(source, 'utf8'))
const images = []
for (const [cellIndex, cell] of notebook.cells.entries()) {
  for (const [outputIndex, item] of (cell.outputs || []).entries()) {
    const encoded = item.data?.['image/png']
    if (!encoded) continue
    const buffer = Buffer.from(Array.isArray(encoded) ? encoded.join('') : encoded, 'base64')
    images.push({ cellIndex, outputIndex, buffer })
  }
}

fs.mkdirSync(output, { recursive: true })
for (const [index, image] of images.entries()) {
  const filename = `graph-${String(index + 1).padStart(2, '0')}-cell-${image.cellIndex}.png`
  fs.writeFileSync(path.join(output, filename), image.buffer)
  const width = image.buffer.readUInt32BE(16)
  const height = image.buffer.readUInt32BE(20)
  console.log(`${filename}\t${width}x${height}`)
}
