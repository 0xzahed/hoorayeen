"use client";

import Link from "next/link";
import { useState } from "react";
import { Minus, Plus } from "lucide-react";
import { shopHref } from "@/lib/shop";

type Item = { label: string; href: string };
type Entry = Item & { children?: Item[] };

const menu: Entry[] = [
  {
    label: "Shop",
    href: "/shop",
    children: [
      { label: "All products", href: "/shop" },
      { label: "New in", href: shopHref("New in") },
      { label: "Bestsellers", href: shopHref("Bestsellers") },
      { label: "Sale", href: "/sale" },
    ],
  },
  {
    label: "Categories",
    href: "/categories",
    children: [
      { label: "All categories", href: "/categories" },
      { label: "Shimmer abaya", href: shopHref("Shimmer abaya") },
      { label: "Printed kaftans", href: shopHref("Printed kaftan") },
      { label: "Checks", href: shopHref("Checks") },
      { label: "Made to measure", href: "/about#customise" },
    ],
  },
  { label: "About", href: "/about" },
  { label: "FAQ", href: "/faq" },
  { label: "Contact", href: "/contact" },
];

const row =
  "flex w-full items-center justify-between py-3.5 font-display text-[1.3rem] leading-none text-ink transition-colors hover:text-wine";

/** Mobile menu: top-level links with expandable sub-menus. */
export function MobileMenuNav({ onNavigate }: { onNavigate: () => void }) {
  const [openLabel, setOpenLabel] = useState<string | null>("Shop");

  return (
    <nav aria-label="Mobile" className="flex flex-col">
      {menu.map((entry) => {
        if (!entry.children) {
          return (
            <Link
              key={entry.label}
              href={entry.href}
              onClick={onNavigate}
              className={`${row} border-b border-ink/10`}
            >
              {entry.label}
            </Link>
          );
        }
        const expanded = openLabel === entry.label;
        const panelId = `submenu-${entry.label.toLowerCase()}`;
        return (
          <div key={entry.label} className="border-b border-ink/10">
            <button
              type="button"
              aria-expanded={expanded}
              aria-controls={panelId}
              onClick={() => setOpenLabel(expanded ? null : entry.label)}
              className={row}
            >
              <span className={expanded ? "text-wine" : undefined}>{entry.label}</span>
              <span className="grid size-7 place-items-center rounded-md bg-cream text-wine">
                {expanded ? <Minus className="size-3.5" /> : <Plus className="size-3.5" />}
              </span>
            </button>
            <div
              id={panelId}
              className={`grid transition-[grid-template-rows] duration-300 ${
                expanded ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
              }`}
            >
              <ul className="overflow-hidden">
                <li className="h-0.5" aria-hidden="true" />
                {entry.children.map((child) => (
                  <li key={child.label}>
                    <Link
                      href={child.href}
                      onClick={onNavigate}
                      tabIndex={expanded ? undefined : -1}
                      className="flex items-center gap-3 border-l border-ink/10 py-2.5 pl-4 text-[14px] text-ink/75 transition-colors hover:border-wine hover:text-wine"
                    >
                      {child.label}
                    </Link>
                  </li>
                ))}
                <li className="h-3" aria-hidden="true" />
              </ul>
            </div>
          </div>
        );
      })}
    </nav>
  );
}
