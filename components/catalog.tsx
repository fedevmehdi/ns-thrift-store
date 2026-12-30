"use client";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { ArrowRight, Heart, LayoutGrid, SlidersHorizontal, X, Search } from "lucide-react";
import {
  alternativesFor,
  collections,
  pairPath,
  photoPreview,
  priceLabel,
  sizeSystems,
  type SizeSystem,
  type Collection,
  statusLabel,
  type Pair,
} from "@/lib/store";
import CategoryLinks from "./category-links";
import PairDialog from "./pair-dialog";
import SizeGuide from "./size-guide";

import { useSavedPairs } from "./use-saved-pairs";

export default function Catalog({ pairs, collection }: { pairs: Pair[]; collection?: Collection }) {
  const [category, setCategory] = useState("");
  const [size, setSize] = useState("");
  const [system, setSystem] = useState<SizeSystem>("sizeEU");
  const [query, setQuery] = useState("");
  const [sort, setSort] = useState("featured");
  const [availableOnly, setAvailableOnly] = useState(false);
  const [filters, setFilters] = useState(false);
  const { saved, toggle } = useSavedPairs();
  const [onlySaved, setOnlySaved] = useState(false);
  const [active, setActive] = useState<Pair>();
  const openedFrom = useRef<string | null>(null);
  const collectionPairs = collection
    ? pairs.filter((p) => p.collections.includes(collection.id))
    : pairs;
  const categories = [...new Set(collectionPairs.map((p) => p.category))];
  const sizes = [
    ...new Set(
      [size, ...collectionPairs.map((p) => p[system])].filter(
        (s): s is string => !!s,
      ),
    ),
  ].sort((a, b) => Number(a) - Number(b));
  useEffect(() => {
    function followHash() {
      const [view, pairHash] = window.location.hash.slice(1).split("/");
      const pair = pairs.find((p) => `pair-${p.id}` === (pairHash || view));
      setActive(pair);
      setOnlySaved(!collection && view === "saved");
      if (!pair) openedFrom.current = null;
    }
    followHash();
    window.addEventListener("hashchange", followHash);
    return () => {
      window.removeEventListener("hashchange", followHash);
    };
  }, [pairs, collection]);
  function closePair() {
    if (openedFrom.current !== null) {
      window.history.back();
      return;
    }
    window.history.replaceState(
      null,
      "",
      onlySaved ? "#saved" : window.location.pathname,
    );
    setActive(undefined);
  }
  function reset() {
    setCategory("");
    setSize("");
    setQuery("");
    setSort("featured");
    setAvailableOnly(false);
  }
  const needle = query.trim().toLowerCase();
  const visible = collectionPairs.filter(
    (p) =>
      (!onlySaved || saved.includes(p.id)) &&
      (!category || p.category === category) &&
      (!size || size === p[system]) &&
      (!availableOnly || p.status === "available") &&
      [
        p.name,
        p.id,
        p.category,
        ...collections.filter(({ id }) => p.collections.includes(id)).map(({ label }) => label),
        ...Object.entries(sizeSystems).map(([key, label]) =>
          p[key as SizeSystem] ? `${label} ${p[key as SizeSystem]}` : "",
        ),
        p.notes,
      ]
        .join(" ")
        .toLowerCase()
        .includes(needle),
  );
  if (sort !== "featured")
    visible.sort((a, b) =>
      sort === "asc" ? a.price - b.price : b.price - a.price,
    );
  const activeFilters =
    Number(!!size) + Number(!!needle) + Number(!!category) +
    Number(sort !== "featured") + Number(availableOnly);
  const title = onlySaved ? "Saved pairs" : collection?.label ?? "All pairs";
  return (
    <section className="wrap catalog" id="shop" tabIndex={-1} aria-labelledby="catalog-title">
      <CategoryLinks shop active={collection?.id} all={!onlySaved && !collection} saved={onlySaved} />
      <div className="toolbar">
        <button
          className="category-jump"
          type="button"
          onClick={() => {
            const nav = document.getElementById("categories");
            nav?.scrollIntoView();
            const link = nav?.querySelector<HTMLElement>('[aria-current="page"]')
              ?? nav?.querySelector<HTMLElement>(".collection-links a");
            link?.focus({ preventScroll: true });
          }}
        >
          <LayoutGrid size={17} aria-hidden="true" /> Choose a category
        </button>
        <button
          className="filter-btn"
          onClick={() => {
            const gridBottom = document.getElementById("categories")?.getBoundingClientRect().bottom;
            if (!filters && gridBottom !== undefined && gridBottom < 0)
              window.scrollTo({ top: window.scrollY + gridBottom });
            setFilters(!filters);
          }}
          aria-controls="filters"
          aria-expanded={filters}
        >
          <SlidersHorizontal size={16} /> Filters
          {activeFilters > 0 ? ` (${activeFilters})` : ""}
        </button>
      </div>
      {filters && (
        <div className="filter-panel" id="filters">
          <label>
            <span>Search pairs</span>
            <div className="search">
              <Search size={15} />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Name, size, or pair ID"
              />
            </div>
          </label>
          <label>
            Shoe style
            <select value={category} onChange={(e) => setCategory(e.target.value)}>
              <option value="">Any style</option>
              {categories.map((style) => <option key={style}>{style}</option>)}
            </select>
          </label>
          <label>
            Size system
            <select
              aria-label="Size system"
              value={system}
              onChange={(e) => {
                setSystem(e.target.value as SizeSystem);
                setSize("");
              }}
            >
              {Object.entries(sizeSystems).map(([key, label]) => (
                <option key={key} value={key}>
                  {label}
                </option>
              ))}
            </select>
          </label>
          <label>
            {sizeSystems[system]} size
            <select
              aria-label={`${sizeSystems[system]} size`}
              value={size}
              onChange={(e) => setSize(e.target.value)}
            >
              <option value="">Any size</option>
              {sizes.map((s) => (
                <option key={s}>{s}</option>
              ))}
            </select>
          </label>
          <label>
            Sort by
            <select
              aria-label="Sort by"
              value={sort}
              onChange={(e) => setSort(e.target.value)}
            >
              <option value="featured">Featured</option>
              <option value="asc">Price: low to high</option>
              <option value="desc">Price: high to low</option>
            </select>
          </label>
          <label className="availability-filter">
            <input
              type="checkbox"
              checked={availableOnly}
              onChange={(e) => setAvailableOnly(e.target.checked)}
            />
            Available only
          </label>
          <button className="text-link" onClick={reset}>
            Reset <X size={13} />
          </button>
          <SizeGuide />
        </div>
      )}
      <div className="catalog-top">
        <h2 id="catalog-title">{title}</h2>
        <p className="count" role="status">
          {visible.length} {visible.length === 1 ? "pair" : "pairs"}
        </p>
      </div>
      <div className="grid" key={collection?.id || "all"}>
        {visible.map((p) => (
          <article className="card" key={p.id}>
            <a
              href={pairPath(p.id)}
              onClick={(e) => {
                if (
                  e.ctrlKey ||
                  e.metaKey ||
                  e.shiftKey ||
                  e.altKey ||
                  e.button !== 0
                )
                  return;
                e.preventDefault();
                openedFrom.current = window.location.hash;
                window.location.hash = `${onlySaved ? "saved/" : ""}pair-${p.id}`;
              }}
              className="card-main"
              aria-label={`View ${p.name}, EU ${p.sizeEU}, PK ${p.sizePK || "unconfirmed"}, ${priceLabel(p.price)}`}
            >
              <div className="photo">
                <Image
                  src={photoPreview(p.photos[0], 480)}
                  alt={p.name}
                  height={640}
                  width={640}
                />
                <span className="size-tag">
                  <span>EU {p.sizeEU}</span>
                  <span>PK {p.sizePK || "—"}</span>
                </span>
              </div>
              <div className="card-meta">
                {p.category}
                <span>{statusLabel[p.status]}</span>
              </div>
              <h3>{p.name}</h3>
              <p className="card-condition">{p.condition}</p>
              <div className="card-price">
                {priceLabel(p.price)}
                <ArrowRight size={16} />
              </div>
            </a>
            <button
              className="heart icon-btn"
              onClick={() => toggle(p.id)}
              aria-label={`${saved.includes(p.id) ? "Unsave" : "Save"} ${p.name}`}
              aria-pressed={saved.includes(p.id)}
            >
              <Heart
                size={16}
                fill={saved.includes(p.id) ? "currentColor" : "none"}
              />
            </button>
          </article>
        ))}
      </div>
      {!visible.length && (
        <div className="empty">
          <h3>
            {onlySaved && !saved.length
              ? "Your saved shelf is empty."
              : collection && !collectionPairs.length
              ? "No pairs in this collection yet."
              : "No pairs match just yet."}
          </h3>
          <p>
            {onlySaved && !saved.length
              ? "Tap the heart on any pair to keep it here."
              : collection && !collectionPairs.length
              ? "Check the full drop or request a WhatsApp update in your size."
              : "Try another size or check the full drop."}
          </p>
          {collection && !collectionPairs.length ? (
            <a className="text-link" href="#next-drop">
              Request a size update <ArrowRight size={15} />
            </a>
          ) : onlySaved && !saved.length ? (
            <a className="text-link" href="#all">
              Browse all pairs <ArrowRight size={15} />
            </a>
          ) : (
            <button className="text-link" onClick={reset}>
              Clear filters <X size={14} />
            </button>
          )}
        </div>
      )}
      {active && (
        <PairDialog
          key={active.id}
          pair={active}
          alternatives={alternativesFor(active, pairs)}
          saved={saved.includes(active.id)}
          toggle={() => toggle(active.id)}
          close={closePair}
        />
      )}
    </section>
  );
}
