import settings from "@/content/store.json";

export const collections = [
  { id: "football", label: "Football Shoes" },
  { id: "skechers-slip-ons", label: "Skechers Slip-Ons" },
  { id: "joggers", label: "Joggers" },
  { id: "ladies", label: "Ladies’ Shoes" },
] as const;
export const productsPath = "/products/";
export type Collection = (typeof collections)[number];
export const collectionPath = (id: Collection["id"]) => `${productsPath}${id}/`;

export type Pair = {
  id: string;
  name: string;
  category: string;
  collections: string[];
  sizeEU: string;
  sizeUK?: string;
  sizePK?: string;
  sizeUSMen?: string;
  sizeUSWomen?: string;
  price: number;
  salePrice?: number;
  condition: string;
  conditionRating?: number;
  notes: string;
  status: "available" | "reserved" | "sold" | "sample";
  photos: string[];
  photoLabels: string[];
  videos: string[];
  videoLabels: string[];
  insoleCm?: number;
};

export const conditionGrades = [
  { rating: 5, label: "Like new" },
  { rating: 4, label: "Very good" },
  { rating: 3, label: "Good" },
  { rating: 2, label: "Well worn" },
  { rating: 1, label: "Heavy wear" },
] as const;

export const statusLabel = {
  available: "Available",
  reserved: "Reserved",
  sold: "Sold",
  sample: "Catalog preview",
};
export const pairPath = (id: string) => `/pairs/${encodeURIComponent(id)}/`;
export const photoPreview = (source: string, width: 128 | 480 | 960) =>
  `/photo-previews/${source.slice("/products/".length)}-${width}.webp`;
export function alternativesFor(pair: Pair, pairs: Pair[]) {
  return pairs
    .filter(
      (p) =>
        p.id !== pair.id &&
        Number(p.sizeEU) === Number(pair.sizeEU) &&
        p.status === "available",
    )
    .sort(
      (a, b) =>
        Number(b.category === pair.category) -
        Number(a.category === pair.category),
    )
    .slice(0, 3);
}
export const sizeSystems = {
  sizeEU: "EU",
  sizeUK: "UK",
  sizePK: "PK",
  sizeUSMen: "US men",
  sizeUSWomen: "US women",
} as const;
export type SizeSystem = keyof typeof sizeSystems;

export function followLink(size: string, system: SizeSystem = "sizeEU") {
  return chatLink(
    `Hi NS Thrifts! Please message me once when another pair in ${sizeSystems[system]} ${size} arrives. I can cancel this request by replying STOP.`,
  );
}

export const storeLocation = settings.location;
const { latitude, longitude, address, approximate } = storeLocation;
if (
  !Number.isFinite(latitude) ||
  Math.abs(latitude) > 90 ||
  !Number.isFinite(longitude) ||
  Math.abs(longitude) > 180 ||
  (!approximate && !address.trim())
)
  throw new Error(
    "Check the coordinates and confirmed address in content/store.json.",
  );

const number = settings.whatsappNumber.replace(/[\s()-]/g, "");
if (!/^\+?[1-9]\d{6,14}$/.test(number))
  throw new Error("Check whatsappNumber in content/store.json.");

export function chatLink(
  message = "Hi NS Thrifts! I'd like to ask about your thrifted shoes.",
) {
  return `https://wa.me/${number.replace(/^\+/, "")}?text=${encodeURIComponent(message)}`;
}

const priceFormat = new Intl.NumberFormat("en-PK", {
  style: "currency",
  currency: settings.currency,
  maximumFractionDigits: 0,
});
export const priceLabel = (price: number) => priceFormat.format(price);
export const listedPrice = (pair: Pair) => pair.salePrice ?? pair.price;
export const dropNumber = settings.dropNumber;
