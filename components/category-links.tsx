import { ArrowRight, ArrowUpRight } from "lucide-react";
import { collectionPath, collections, productsPath, type Collection } from "@/lib/store";

export default function CategoryLinks({
  shop = false,
  active,
  all = false,
  saved = false,
}: {
  shop?: boolean;
  active?: Collection["id"];
  all?: boolean;
  saved?: boolean;
}) {
  return (
    <nav
      id="categories"
      aria-labelledby="category-title"
      className={shop ? "collection-nav shop-categories" : "collection-nav"}
    >
      <div className="collection-nav-title">
        <h2 id="category-title">Shop by category</h2>
        <a href={saved ? "#all" : productsPath} aria-current={all ? "page" : undefined}>
          All pairs <ArrowRight size={15} aria-hidden="true" />
        </a>
      </div>
      <div className="collection-links">
        {collections.map(({ id, label }) => (
          <a
            key={id}
            href={collectionPath(id)}
            aria-current={active === id ? "page" : undefined}
          >
            {label}
            <ArrowUpRight size={17} aria-hidden="true" />
          </a>
        ))}
      </div>
    </nav>
  );
}
