// Shrinks oversized originals in public/ without changing file names, URLs or how they look.
//  - Longest edge capped at 2560px (above the largest 1920px width the site ever requests).
//  - Rotation from EXIF is applied first, so nothing turns sideways when metadata is removed.
//  - PNG stays lossless. JPEG is re-encoded at quality 90 only when resized or over 1 MB.
//  - A file is replaced only if the new copy is smaller. Location data is removed.
// Skips: brand masters (Logos, Watermarks, logo.png), already optimized media/, raw uploads, GIF, SVG.
// Usage: node scripts/images/compress.mjs [--dry]
import sharp from "sharp"
import { readdir, stat, writeFile } from "node:fs/promises"
import path from "node:path"

const ROOT = "public"
const SKIP = ["2026-update-images-vids", "Logos", "Watermarks", "media"]
// Full size logo offered as a press download on the contact page: keep the master as is.
const KEEP = ["logo.png"]
const MAX = 2560
const dry = process.argv.includes("--dry")
sharp.cache(false)

async function* walk(dir) {
  for (const e of await readdir(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name)
    if (e.isDirectory()) {
      if (!SKIP.includes(path.relative(ROOT, p).split(path.sep)[0])) yield* walk(p)
    } else if (/\.(png|jpe?g)$/i.test(e.name) && !KEEP.includes(path.relative(ROOT, p))) yield p
  }
}

let before = 0, after = 0, changed = 0
for await (const file of walk(ROOT)) {
  const size = (await stat(file)).size
  const img = sharp(file, { limitInputPixels: false })
  const meta = await img.metadata()
  const w = meta.autoOrient?.width ?? meta.width, h = meta.autoOrient?.height ?? meta.height
  const big = Math.max(w, h) > MAX
  const isPng = meta.format === "png"
  if (!big && size < 300_000) continue
  let pipe = sharp(file, { limitInputPixels: false }).rotate()
  if (big) pipe = pipe.resize({ width: w >= h ? MAX : undefined, height: h > w ? MAX : undefined, withoutEnlargement: true })
  if (isPng) pipe = pipe.png({ compressionLevel: 9, adaptiveFiltering: true, effort: 10 })
  else if (big || size > 1_000_000) pipe = pipe.jpeg({ quality: 90, mozjpeg: true, chromaSubsampling: "4:4:4" })
  else continue
  const out = await pipe.toBuffer()
  if (out.length >= size * 0.97) continue
  before += size; after += out.length; changed++
  console.log(`${(size / 1e6).toFixed(2)}MB -> ${(out.length / 1e6).toFixed(2)}MB ${big ? `(${w}x${h} resized)` : ""} ${file}`)
  if (!dry) await writeFile(file, out)
}
console.log(`\n${changed} files: ${(before / 1e6).toFixed(1)}MB -> ${(after / 1e6).toFixed(1)}MB${dry ? " (dry run)" : ""}`)
