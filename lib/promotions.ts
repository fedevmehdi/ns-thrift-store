import settings from "@/content/promotions.json";

type Promotion = {
  code: string;
  kind: "percent" | "fixed";
  value: number;
  enabled: boolean;
};

function validatePromotions(input: unknown): Promotion[] {
  if (!Array.isArray(input)) throw new Error("promotions.json must contain an array.");
  const codes = new Set<string>();
  return input.map((entry: unknown, index) => {
    const promotion = entry as Partial<Promotion> | null;
    const code = typeof promotion?.code === "string" ? promotion.code.trim().toUpperCase() : "";
    if (
      !promotion || !/^[A-Z0-9][A-Z0-9_-]{2,23}$/.test(code) || codes.has(code) ||
      (promotion.kind !== "fixed" && promotion.kind !== "percent") ||
      typeof promotion.value !== "number" || !Number.isSafeInteger(promotion.value) ||
      promotion.value <= 0 || (promotion.kind === "percent" && promotion.value >= 100) ||
      typeof promotion.enabled !== "boolean"
    ) {
      throw new Error(`Invalid or duplicate promotion at entry ${index + 1} in promotions.json.`);
    }
    codes.add(code);
    return { code, kind: promotion.kind, value: promotion.value, enabled: promotion.enabled };
  });
}

const promotions = validatePromotions(settings).filter(({ enabled }) => enabled);
export const hasPromotions = promotions.length > 0;

export function quotePromotion(
  input: string,
  price: number,
): { error: string } | { code: string; total: number; savings: number } {
  const promotion = promotions.find(({ code }) => code === input.trim().toUpperCase());
  if (!promotion) return { error: "That promo code is invalid or inactive." };
  const savings = promotion.kind === "percent"
    ? Math.round(price * (promotion.value / 100))
    : promotion.value;
  if (savings <= 0 || savings >= price)
    return { error: "That promo code does not apply to this pair." };
  return { code: promotion.code, total: price - savings, savings };
}
