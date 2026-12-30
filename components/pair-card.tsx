import Image from "next/image";
import { ArrowUpRight, Heart } from "lucide-react";
import { listedPrice, pairPath, photoPreview, priceLabel, statusLabel, type Pair } from "@/lib/store";
import PairPrice from "./pair-price";
import PairCondition from "./pair-condition";

export default function PairCard({
  pair,
  saved,
  toggle,
  open,
}: {
  pair: Pair;
  saved: boolean;
  toggle: () => void;
  open?: () => void;
}) {
  const total = listedPrice(pair);
  return (
    <article className="card">
      <a
        href={pairPath(pair.id)}
        onClick={(event) => {
          if (!open || event.button !== 0 || event.ctrlKey || event.metaKey ||
              event.shiftKey || event.altKey) return;
          event.preventDefault();
          open();
        }}
        className="card-main"
        aria-label={`View ${pair.name}, EU ${pair.sizeEU}, PK ${pair.sizePK || "unconfirmed"}, ${pair.salePrice ? "sale price " : ""}${priceLabel(total)}, condition ${pair.condition}${pair.conditionRating ? `, ${pair.conditionRating} out of 5` : ""}`}
      >
        <div className="photo">
          <Image src={photoPreview(pair.photos[0], 480)} alt={pair.name} height={640} width={640} />
          <span className="size-tag">
            <span>EU {pair.sizeEU}</span>
            <span>PK {pair.sizePK || "—"}</span>
          </span>
        </div>
        <div className="card-description">
          <div className="card-meta">
            {pair.category}
            <span className={`card-status ${pair.status}`}>{statusLabel[pair.status]}</span>
          </div>
          <h3>{pair.name}</h3>
          <div className="card-condition"><PairCondition pair={pair} /></div>
          <div className="card-price">
            <PairPrice regular={pair.price} total={total} />
            <ArrowUpRight size={16} aria-hidden="true" />
          </div>
        </div>
      </a>
      <button
        className="heart icon-btn"
        onClick={toggle}
        aria-label={`${saved ? "Unsave" : "Save"} ${pair.name}`}
        aria-pressed={saved}
      >
        <Heart size={16} fill={saved ? "currentColor" : "none"} />
      </button>
    </article>
  );
}
