"use client";

import { useEffect, useRef } from "react";
import { Check, ChevronDown, LayoutGrid } from "lucide-react";
import { collectionPath, collections, productsPath, type Collection } from "@/lib/store";

export default function CategorySwitcher({
  active,
  saved,
  search,
}: {
  active?: Collection;
  saved: boolean;
  search: string;
}) {
  const dropdown = useRef<HTMLDetailsElement>(null);
  useEffect(() => {
    const menu = dropdown.current;
    function dismiss(event: PointerEvent) {
      if (menu && !menu.contains(event.target as Node)) menu.open = false;
    }
    document.addEventListener("pointerdown", dismiss);
    return () => document.removeEventListener("pointerdown", dismiss);
  }, []);
  const choices = [
    { label: "All pairs", href: productsPath + search + (saved ? "#all" : ""), current: !active && !saved },
    ...collections.map(({ id, label }) => ({
      label,
      href: collectionPath(id) + search,
      current: active?.id === id,
    })),
  ];
  return (
    <details
      className="category-switcher"
      ref={dropdown}
      onKeyDown={(event) => {
        if (event.key === "Escape" && event.currentTarget.open) {
          event.currentTarget.open = false;
          event.currentTarget.querySelector("summary")?.focus();
        }
      }}
    >
      <summary aria-label="Categories">
        <LayoutGrid size={16} aria-hidden="true" /> Categories <ChevronDown size={14} aria-hidden="true" />
      </summary>
      <nav aria-label="Switch shoe category">
        {choices.map(({ label, href, current }) => (
          <a key={href} href={href} aria-current={current ? "page" : undefined} onClick={() => {
            if (dropdown.current) dropdown.current.open = false;
          }}>
            {label}
            {current && <Check size={16} aria-hidden="true" />}
          </a>
        ))}
      </nav>
    </details>
  );
}
