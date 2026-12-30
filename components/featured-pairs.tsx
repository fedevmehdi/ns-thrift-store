"use client";

import { ArrowRight } from "lucide-react";
import { productsPath, type Pair } from "@/lib/store";
import PairCard from "./pair-card";
import { useSavedPairs } from "./use-saved-pairs";

export default function FeaturedPairs({ pairs }: { pairs: Pair[] }) {
  const { saved, toggle } = useSavedPairs();
  if (!pairs.length) return null;

  return (
    <section className="wrap featured" aria-labelledby="featured-title">
      <div className="catalog-top">
        <h2 id="featured-title">{pairs[0].status === "sample" ? "Catalogue preview" : "Available pairs"}</h2>
        <a className="text-link" href={productsPath}>
          View all <ArrowRight size={16} aria-hidden="true" />
        </a>
      </div>
      <div className="grid">
        {pairs.map((pair) => (
          <PairCard key={pair.id} pair={pair} saved={saved.includes(pair.id)} toggle={() => toggle(pair.id)} />
        ))}
      </div>
    </section>
  );
}
