import { priceLabel } from "@/lib/store";

export default function PairPrice({ regular, total }: { regular: number; total: number }) {
  const discounted = total < regular;
  return (
    <span className={discounted ? "pair-price discounted" : "pair-price"}>
      {discounted && (
        <del><span className="sr-only">Regular price </span>{priceLabel(regular)}</del>
      )}
      <strong>{discounted && <span className="sr-only">Price after discount </span>}{priceLabel(total)}</strong>
    </span>
  );
}
