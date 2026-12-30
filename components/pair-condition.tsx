import { Star } from "lucide-react";
import type { Pair } from "@/lib/store";

export default function PairCondition({ pair }: { pair: Pair }) {
  const rating = pair.conditionRating;
  return (
    <span className="pair-condition">
      {rating !== undefined && (
        <span className="condition-rating">
          <span className="condition-stars" aria-hidden="true">
            {[1, 2, 3, 4, 5].map((star) => (
              <Star key={star} size={12} className={star <= rating ? "filled" : undefined} />
            ))}
          </span>
          <span className="sr-only">Seller condition grade </span>
          {rating}/5
        </span>
      )}
      <span>{pair.condition}</span>
    </span>
  );
}
