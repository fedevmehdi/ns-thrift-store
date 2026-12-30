import { mkdir, readFile, stat } from "node:fs/promises";
import path from "node:path";
import { parse } from "csv-parse/sync";
import sharp from "sharp";

const rows = parse(await readFile("content/products.csv", "utf8"), {
  columns: true,
  bom: true,
  trim: true,
  skip_empty_lines: true,
});
const files = new Set(
  rows.flatMap((row) => row.photos.split("|").map((name) => name.trim())),
);
const output = "public/photo-previews";
await mkdir(output, { recursive: true });
for (const name of files) {
  if (!/^[\w-]+\.(webp|avif|png|jpe?g)$/i.test(name))
    throw new Error(`Invalid photo filename: ${name}`);
  const source = path.join("public/products", name);
  const modified = (await stat(source)).mtimeMs;
  for (const width of [128, 480, 960]) {
    const target = path.join(output, `${name}-${width}.webp`);
    const previous = await stat(target).catch(() => null);
    if (previous && previous.mtimeMs >= modified) continue;
    await sharp(source)
      .rotate()
      .resize({ width, height: width, fit: "inside", withoutEnlargement: true })
      .webp({ quality: width === 128 ? 72 : 84 })
      .toFile(target);
  }
}
