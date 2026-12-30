"use client";

import { useEffect } from "react";
import { collectionPath, collections, productsPath } from "@/lib/store";

export default function LegacyShopLink({ shop = false }: { shop?: boolean }) {
  useEffect(() => {
    function followLegacyLink() {
      const hash = window.location.hash;
      const [view, pair] = hash.split("/");
      const collection = collections.find(({ id }) => view === `#collection-${id}`);
      if (collection) {
        const pairLink = pair?.startsWith("pair-") ? `#${pair}` : "";
        window.location.replace(collectionPath(collection.id) + pairLink);
      } else if (!shop) {
        if (hash === "#shop") window.location.replace(productsPath);
        if (hash === "#saved" || hash.startsWith("#pair-") || hash.startsWith("#saved/pair-"))
          window.location.replace(productsPath + hash);
      }
    }
    followLegacyLink();
    window.addEventListener("hashchange", followLegacyLink);
    return () => window.removeEventListener("hashchange", followLegacyLink);
  }, [shop]);
  return null;
}
