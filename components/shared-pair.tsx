"use client";
import type { Pair } from "@/lib/store";
import PairDetails from "./pair-details";
import { useSavedPairs } from "./use-saved-pairs";

export default function SharedPair({
  pair,
  alternatives,
}: {
  pair: Pair;
  alternatives: Pair[];
}) {
  const { saved, toggle } = useSavedPairs();
  return (
    <PairDetails
      pair={pair}
      alternatives={alternatives}
      fullPage
      save={{ active: saved.includes(pair.id), toggle: () => toggle(pair.id) }}
    />
  );
}
