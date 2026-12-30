import { ArrowRight, ArrowUpRight, Footprints, Goal, Sparkles, Zap } from "lucide-react";
import { collectionPath, collections, productsPath, type Collection } from "@/lib/store";

const icons = {
  football: Goal,
  "skechers-slip-ons": Footprints,
  joggers: Zap,
  ladies: Sparkles,
};

export default function CategoryLinks({
  shop = false,
  active,
  all = false,
  saved = false,
  search = "",
}: {
  shop?: boolean;
  active?: Collection["id"];
  all?: boolean;
  saved?: boolean;
  search?: string;
}) {
  return (
    <nav
      id="categories"
      aria-labelledby="category-title"
      className={shop ? "collection-nav shop-categories" : "collection-nav"}
    >
      <div className="collection-nav-title">
        <h2 id="category-title">Shop by category</h2>
        <a href={saved ? `${productsPath}${search}#all` : productsPath + search} aria-current={all ? "page" : undefined}>
          All pairs <ArrowRight size={15} aria-hidden="true" />
        </a>
      </div>
      <div className="collection-links">
        {collections.map(({ id, label }) => {
          const Icon = icons[id];
          return (
            <a key={id} href={collectionPath(id) + search} data-collection={id} aria-current={active === id ? "page" : undefined}>
              <span className="collection-icon"><Icon size={19} aria-hidden="true" /></span>
              <span>{label}</span>
              <ArrowUpRight className="collection-arrow" size={17} aria-hidden="true" />
            </a>
          );
        })}
      </div>
    </nav>
  );
}
