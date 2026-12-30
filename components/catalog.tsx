"use client";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { ArrowRight, ChevronDown, SlidersHorizontal, X, Search } from "lucide-react";
import {
  alternativesFor,
  collections,
  conditionGrades,
  listedPrice,
  sizeSystems,
  type SizeSystem,
  type Collection,
  type Pair,
} from "@/lib/store";
import CategoryLinks from "./category-links";
import CategorySwitcher from "./category-switcher";
import PairCard from "./pair-card";
import PairDialog from "./pair-dialog";
import SizeGuide from "./size-guide";

import { useSavedPairs } from "./use-saved-pairs";

const browseEvent = "ns-catalog-filters";
const readSearch = () => window.location.search;
const initialSearch = () => "";
function subscribeToSearch(listener: () => void) {
  window.addEventListener(browseEvent, listener);
  window.addEventListener("popstate", listener);
  return () => {
    window.removeEventListener(browseEvent, listener);
    window.removeEventListener("popstate", listener);
  };
}

function updateFilters(values: Record<string, string>) {
  const url = new URL(window.location.href);
  for (const [key, value] of Object.entries(values)) {
    if (value) url.searchParams.set(key, value);
    else url.searchParams.delete(key);
  }
  window.history.replaceState(window.history.state, "", url);
  window.dispatchEvent(new Event(browseEvent));
}

export default function Catalog({ pairs, collection }: { pairs: Pair[]; collection?: Collection }) {
  const search = useSyncExternalStore(subscribeToSearch, readSearch, initialSearch);
  const params = new URLSearchParams(search);
  const category = params.get("style") || "";
  const size = params.get("size") || "";
  const systemParam = params.get("system") ?? "";
  const system = Object.hasOwn(sizeSystems, systemParam) ? systemParam as SizeSystem : "sizeEU";
  const query = params.get("q") || "";
  const sortParam = params.get("sort");
  const sort = sortParam === "asc" || sortParam === "desc" ? sortParam : "";
  const condition = Number(params.get("condition"));
  const minCondition = conditionGrades.some(({ rating }) => rating === condition) ? condition : 0;
  const availableOnly = params.get("available") === "1";
  const onSale = params.get("sale") === "1";
  params.delete("style");
  const categorySearch = params.size ? `?${params}` : "";
  const [filters, setFilters] = useState(false);
  const { saved, toggle } = useSavedPairs();
  const [onlySaved, setOnlySaved] = useState(false);
  const [active, setActive] = useState<Pair>();
  const openedFrom = useRef<string | null>(null);
  const toolbarStart = useRef<HTMLDivElement>(null);
  const filterButton = useRef<HTMLButtonElement>(null);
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
      window.history.state,
      "",
      window.location.pathname + window.location.search + (onlySaved ? "#saved" : ""),
    );
    setActive(undefined);
  }
  function reset() {
    updateFilters({ style: "", size: "", system: "", q: "", sort: "", condition: "", available: "", sale: "" });
  }
  const needle = query.trim().toLowerCase().split(/\s+/).filter(Boolean);
  const visible = collectionPairs.filter((p) => {
    if (
      (onlySaved && !saved.includes(p.id)) ||
      (category && p.category !== category) ||
      (size && size !== p[system]) ||
      (availableOnly && p.status !== "available") ||
      (onSale && (p.status !== "available" || p.salePrice === undefined)) ||
      (minCondition && (p.conditionRating ?? 0) < minCondition)
    ) return false;
    const searchable = [
      p.name, p.id, p.category, p.condition, p.notes,
      ...collections.filter(({ id }) => p.collections.includes(id)).map(({ label }) => label),
      ...Object.entries(sizeSystems).map(([key, label]) =>
        p[key as SizeSystem] ? `${label} ${p[key as SizeSystem]}` : "",
      ),
    ].join(" ").toLowerCase();
    return needle.every((term) => searchable.includes(term));
  });
  if (sort)
    visible.sort((a, b) =>
      sort === "asc" ? listedPrice(a) - listedPrice(b) : listedPrice(b) - listedPrice(a),
    );
  const extraFilters = Number(!!category) + Number(!!sort) + Number(!!minCondition) + Number(availableOnly) + Number(onSale);
  const hasFilters = extraFilters > 0 || !!size || !!needle.length;
  const title = onlySaved ? "Saved pairs" : collection?.label ?? "All pairs";
  return (
    <section className="wrap catalog" id="shop" tabIndex={-1} aria-labelledby="catalog-title">
      <label className="search catalog-search">
        <Search size={18} aria-hidden="true" />
        <span className="sr-only">Search pairs</span>
        <input
          type="search"
          value={query}
          maxLength={100}
          onChange={(event) => updateFilters({ q: event.target.value })}
          placeholder="Search name, size or pair ID"
        />
      </label>
      <CategoryLinks shop active={collection?.id} all={!onlySaved && !collection} saved={onlySaved} search={categorySearch} />
      <div ref={toolbarStart} />
      <div className="toolbar" aria-label="Browse controls" role="group">
        <CategorySwitcher active={collection} saved={onlySaved} search={categorySearch} />
        <div className="quick-size">
          <select
            aria-label={`${sizeSystems[system]} size`}
            value={size}
            onChange={(event) => updateFilters({ size: event.target.value })}
          >
            <option value="">Any size</option>
            {sizes.map((value) => <option key={value} value={value}>{sizeSystems[system]} {value}</option>)}
          </select>
          <ChevronDown size={14} aria-hidden="true" />
        </div>
        <button
          className="filter-btn"
          ref={filterButton}
          onClick={() => {
            if (!filters && (toolbarStart.current?.getBoundingClientRect().top ?? 0) < 0)
              toolbarStart.current?.scrollIntoView();
            setFilters(!filters);
          }}
          aria-controls="filters"
          aria-expanded={filters}
        >
          <SlidersHorizontal size={16} aria-hidden="true" /> Filters
          {extraFilters > 0 ? ` (${extraFilters})` : ""}
        </button>
      </div>
      {filters && (
        <div className="filter-panel" id="filters">
          <label>
            Size system
            <select
              aria-label="Size system"
              value={system}
              onChange={(event) => updateFilters({ system: event.target.value, size: "" })}
            >
              {Object.entries(sizeSystems).map(([key, label]) => (
                <option key={key} value={key}>
                  {label}
                </option>
              ))}
            </select>
          </label>
          <label>
            Condition
            <select aria-label="Condition" value={minCondition} onChange={(event) =>
              updateFilters({ condition: event.target.value === "0" ? "" : event.target.value })
            }>
              <option value={0}>Any condition</option>
              {conditionGrades.map(({ rating, label }) => (
                <option key={rating} value={rating}>
                  {rating}{rating < 5 ? "+" : ""} stars · {label}
                </option>
              ))}
            </select>
          </label>
          <label>
            Shoe style
            <select aria-label="Shoe style" value={category} onChange={(event) => updateFilters({ style: event.target.value })}>
              <option value="">Any style</option>
              {categories.map((style) => <option key={style}>{style}</option>)}
            </select>
          </label>
          <label>
            Sort by
            <select
              aria-label="Sort by"
              value={sort}
              onChange={(event) => updateFilters({ sort: event.target.value })}
            >
              <option value="">Featured</option>
              <option value="asc">Price: low to high</option>
              <option value="desc">Price: high to low</option>
            </select>
          </label>
          <label className="availability-filter">
            <input
              type="checkbox"
              checked={availableOnly}
              onChange={(event) => updateFilters({ available: event.target.checked ? "1" : "" })}
            />
            Available only
          </label>
          <label className="availability-filter">
            <input
              type="checkbox"
              checked={onSale}
              onChange={(event) => updateFilters({ sale: event.target.checked ? "1" : "" })}
            />
            On sale only
          </label>
          <SizeGuide />
          <button className="button" type="button" onClick={() => {
            setFilters(false);
            filterButton.current?.focus({ preventScroll: true });
          }}>Done</button>
        </div>
      )}
      <div className="catalog-top">
        <h2 id="catalog-title">{title}</h2>
        <div className="catalog-count">
          <p className="count" role="status">{visible.length} {visible.length === 1 ? "pair" : "pairs"}</p>
          {hasFilters && <button type="button" className="text-link" onClick={reset}>Clear filters <X size={13} aria-hidden="true" /></button>}
        </div>
      </div>
      <div className="grid" key={collection?.id || "all"}>
        {visible.map((p) => (
          <PairCard
            key={p.id}
            pair={p}
            saved={saved.includes(p.id)}
            toggle={() => toggle(p.id)}
            open={() => {
              openedFrom.current = window.location.hash;
              window.location.hash = `${onlySaved ? "saved/" : ""}pair-${p.id}`;
            }}
          />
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
              : "Try changing the search or filters."}
          </p>
          {collection && !collectionPairs.length ? (
            <a className="text-link" href="#next-drop">
              Request a size update <ArrowRight size={15} />
            </a>
          ) : onlySaved && !saved.length ? (
            <a className="text-link" href="#all">
              Browse all pairs <ArrowRight size={15} />
            </a>
          ) : null}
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
