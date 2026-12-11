import { stat } from "node:fs/promises";
import sharp from "sharp";

// Ukuran diset sesuai pemakaian di halaman:
//  - logo : tampil ~71x40px            -> 320px lebar (tetap tajem di retina)
//  - foto : tampil ~206px di kartu,
//           maks 720px di lightbox     -> 720px lebar
const targets = [
  { input: "src/assets/icons/canva.png", output: "src/assets/icons/canva.webp", width: 128, quality: 82 },
  { input: "src/assets/icons/mads.png", output: "src/assets/icons/mads.webp", width: 128, quality: 82 },
  { input: "src/assets/icons/mkrt.png", output: "src/assets/icons/mkrt.webp", width: 128, quality: 82 },
  { input: "src/assets/icons/vsc.png", output: "src/assets/icons/vsc.webp", width: 128, quality: 82 },
];

const kb = (bytes) => `${(bytes / 1024).toFixed(1)} KB`;

for (const t of targets) {
  const before = await stat(t.input).catch(() => null);
  if (!before) {
    console.log(`skip ${t.input} (file asli nggak ada, hasil convert tetap dipakai)`);
    continue;
  }
  await sharp(t.input)
    .resize({ width: t.width, withoutEnlargement: true })
    .webp({ quality: t.quality, effort: 6 })
    .toFile(t.output);
  const meta = await sharp(t.output).metadata();
  const after = await stat(t.output);
  console.log(
    `${t.input}: ${kb(before.size)} -> ${t.output} ` +
      `(${meta.width}x${meta.height}, ${kb(after.size)})`
  );
}
