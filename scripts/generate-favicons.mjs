import { readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const publicDir = join(root, "public");
const source = readFileSync(join(publicDir, "brand", "favicon-mark.svg"));

const sizes = [
  { name: "favicon-16.png", size: 16 },
  { name: "favicon-32.png", size: 32 },
  { name: "favicon.png", size: 48 },
  { name: "apple-touch-icon.png", size: 180 },
];

for (const { name, size } of sizes) {
  const png = await sharp(source, { density: 512 })
    .resize(size, size, { fit: "cover" })
    .png({ compressionLevel: 9, palette: false })
    .toBuffer();
  writeFileSync(join(publicDir, name), png);
}

writeFileSync(join(publicDir, "favicon.svg"), source);
console.log("Favicons generated:", sizes.map((s) => s.name).join(", "));
