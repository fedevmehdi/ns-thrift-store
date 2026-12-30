import { existsSync, readFileSync } from "node:fs";
import path from "node:path";
import { parse } from "csv-parse/sync";
import { collections, conditionGrades, type Pair } from "./store";

export function readCatalog(): Pair[] {
  const source = readFileSync(
    path.join(process.cwd(), "content/products.csv"),
    "utf8",
  );
  const rows: Record<string, string>[] = parse(source, {
    columns: true,
    bom: true,
    trim: true,
    skip_empty_lines: true,
  });
  const ids = new Set<string>();
  return rows.map((row, index) => {
    const fail = (reason: string): never => {
      throw new Error(`products.csv row ${index + 2}: ${reason}`);
    };
    for (const field of [
      "id",
      "name",
      "category",
      "sizeEU",
      "price",
      "condition",
      "notes",
      "status",
      "photos",
    ]) {
      if (!row[field]?.trim()) fail(`Missing ${field}`);
    }
    if (!/^[A-Za-z0-9-]+$/.test(row.id) || ids.has(row.id))
      fail("Use a unique, URL-safe ID.");
    ids.add(row.id);
    const price = Number(row.price);
    const membership = row.collections?.trim()
      ? row.collections.split("|").map((id) => id.trim())
      : [];
    for (const id of membership) {
      if (!collections.some((collection) => collection.id === id))
        fail(`Unknown collection: ${id}`);
    }
    if (!Number.isSafeInteger(price) || price <= 0)
      fail("Price must be a positive whole number.");
    const salePrice = row.salePrice?.trim() ? Number(row.salePrice) : undefined;
    if (salePrice !== undefined &&
        (!Number.isSafeInteger(salePrice) || salePrice <= 0 || salePrice >= price))
      fail("Sale price must be a positive whole number below the regular price.");
    const conditionRating = row.conditionRating?.trim() ? Number(row.conditionRating) : undefined;
    if (conditionRating !== undefined &&
        !conditionGrades.some(({ rating }) => rating === conditionRating))
      fail("Condition rating must be a whole number from 1 to 5.");
    if (!Number.isFinite(Number(row.sizeEU)) || Number(row.sizeEU) <= 0)
      fail("Enter a numeric EU size.");
    if (!["available", "reserved", "sold", "sample"].includes(row.status))
      fail("Status must be available, reserved, sold, or sample.");
    const photos = row.photos.split("|").map((name) => {
      const file = name.trim();
      if (
        !/^[\w-]+\.(webp|avif|png|jpe?g)$/i.test(file) ||
        !existsSync(path.join(process.cwd(), "public/products", file))
      )
        fail(`Missing or invalid photo: ${file}`);
      return `/products/${file}`;
    });
    const photoLabels = row.photoLabels?.trim()
      ? row.photoLabels.split("|").map((label) => label.trim())
      : [];
    if (
      photoLabels.length &&
      (photoLabels.length !== photos.length ||
        photoLabels.some((label) => !label))
    )
      fail("Supply one photo label per photo, in the same order.");
    const videos = row.video?.trim()
      ? row.video.split("|").map((name) => {
          const file = name.trim();
          if (
            !/^[\w-]+\.(mp4|webm)$/i.test(file) ||
            !existsSync(path.join(process.cwd(), "public/products", file))
          )
            fail(`Check the local video filename: ${file}`);
          return `/products/${file}`;
        })
      : [];
    const videoLabels = row.videoLabels?.trim()
      ? row.videoLabels.split("|").map((label) => label.trim())
      : [];
    if (
      videoLabels.length &&
      (videoLabels.length !== videos.length ||
        videoLabels.some((label) => !label))
    )
      fail("Supply one video label per clip, in the same order.");
    for (const field of ["sizeUK", "sizePK", "sizeUSMen", "sizeUSWomen"]) {
      if (
        row[field]?.trim() &&
        (!Number.isFinite(Number(row[field])) || Number(row[field]) < 0)
      )
        fail(`Enter a numeric ${field} value or leave the field blank.`);
    }
    const insoleCm = row.insoleCm?.trim() ? Number(row.insoleCm) : undefined;
    if (insoleCm !== undefined && (!Number.isFinite(insoleCm) || insoleCm <= 0))
      fail("Enter a positive insole measurement in centimetres.");
    return {
      id: row.id,
      name: row.name,
      category: row.category,
      collections: membership,
      sizeEU: row.sizeEU,
      sizeUK: row.sizeUK?.trim() || undefined,
      sizePK: row.sizePK?.trim() || undefined,
      sizeUSMen: row.sizeUSMen?.trim() || undefined,
      sizeUSWomen: row.sizeUSWomen?.trim() || undefined,
      price,
      salePrice,
      condition: row.condition,
      conditionRating,
      notes: row.notes,
      status: row.status as Pair["status"],
      photos,
      photoLabels: photos.map((_, i) => photoLabels[i] || `Photo ${i + 1}`),
      videos,
      videoLabels: videos.map(
        (_, i) =>
          videoLabels[i] ||
          (videos.length === 1
            ? "Inspection video"
            : `Inspection video ${i + 1}`),
      ),
      insoleCm,
    };
  });
}
