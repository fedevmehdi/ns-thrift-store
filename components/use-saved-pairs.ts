"use client";
import { useEffect, useState } from "react";

const key = "ns-thrifts.saved.v1";
function storedIds(): string[] {
  const values: unknown = JSON.parse(localStorage.getItem(key) || "[]");
  return Array.isArray(values)
    ? values.filter((value): value is string => typeof value === "string")
    : [];
}
export function useSavedPairs() {
  const [saved, setSaved] = useState<string[]>([]);
  useEffect(() => {
    function refresh() {
      try {
        setSaved(storedIds());
      } catch {
        /* Session-only shelf if storage is blocked. */
      }
    }
    refresh();
    window.addEventListener("pageshow", refresh);
    window.addEventListener("storage", refresh);
    return () => {
      window.removeEventListener("pageshow", refresh);
      window.removeEventListener("storage", refresh);
    };
  }, []);
  function toggle(id: string) {
    let current = saved;
    try {
      current = storedIds();
    } catch {}
    const next = current.includes(id)
      ? current.filter((x) => x !== id)
      : [...current, id];
    setSaved(next);
    try {
      localStorage.setItem(key, JSON.stringify(next));
    } catch {
      /* Keep the in-memory shelf. */
    }
  }
  return { saved, toggle };
}
