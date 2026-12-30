"use client";
import { useEffect, useRef } from "react";
import { Menu } from "lucide-react";
import { productsPath } from "@/lib/store";

const sections = [
  [productsPath, "Shop shoes"],
  ["/#about", "Our story"],
  ["/#order", "How to order"],
  ["/#visit", "Visit us"],
];
export default function SiteNav({ shop }: { shop: boolean }) {
  const menu = useRef<HTMLDetailsElement>(null);
  useEffect(() => {
    const element = menu.current!;
    function dismiss(e: PointerEvent) {
      if (!element.contains(e.target as Node)) element.open = false;
    }
    function escape(e: KeyboardEvent) {
      if (element.open && e.key === "Escape") {
        element.open = false;
        element.querySelector("summary")?.focus();
      }
    }
    document.addEventListener("pointerdown", dismiss);
    document.addEventListener("keydown", escape);
    return () => {
      document.removeEventListener("pointerdown", dismiss);
      document.removeEventListener("keydown", escape);
    };
  }, []);
  const links = sections.map(([href, label]) => (
    <a key={href} href={href} aria-current={shop && href === productsPath ? "page" : undefined}>
      {label}
    </a>
  ));
  return (
    <>
      <nav className="desktop-nav" aria-label="Main navigation">
        {links}
      </nav>
      <details className="mobile-menu" ref={menu}>
        <summary aria-label="Navigation menu">
          <Menu size={22} />
        </summary>
        <nav
          aria-label="Mobile navigation"
          onClick={() => {
            if (menu.current) menu.current.open = false;
          }}
        >
          {links}
        </nav>
      </details>
    </>
  );
}
