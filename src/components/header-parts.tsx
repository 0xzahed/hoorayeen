"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { countFor, shopHref, type ShopFilter } from "@/lib/shop";
import { StarIcon } from "./icons";

/* ---------- Rotating announcement bar ---------- */

const announcements = [
  { text: "New in — the Shimmer Edit, now in six shades", href: "/shop?filter=New%20in" },
  { text: "Free delivery all over Bangladesh", href: "/shop" },
  { text: "Flash sale — up to 21% off, ends tonight", href: "/#flash-sale" },
];

export function AnnouncementBar() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = window.setInterval(
      () => setIndex((i) => (i + 1) % announcements.length),
      4000,
    );
    return () => window.clearInterval(id);
  }, []);

  return (
    <div className="bg-wine text-ivory">
      <div className="container-luxe relative flex h-9 items-center justify-center overflow-hidden">
        {announcements.map((a, i) => (
          <Link
            key={a.text}
            href={a.href}
            aria-hidden={i !== index}
            tabIndex={i === index ? 0 : -1}
            className={`absolute inset-x-0 flex items-center justify-center gap-2 text-[10px] font-medium uppercase tracking-[0.14em] transition-all duration-700 hover:text-gold-soft sm:text-[10px] ${
              i === index
                ? "translate-y-0 opacity-100"
                : i === (index + announcements.length - 1) % announcements.length
                  ? "-translate-y-4 opacity-0"
                  : "translate-y-4 opacity-0"
            }`}
          >
            <StarIcon className="size-2.5 text-gold-soft" />
            {a.text}
          </Link>
        ))}
      </div>
    </div>
  );
}

/* ---------- Shop mega menu ---------- */

const shopTiles: {
  label: string;
  filter: ShopFilter;
  image: string;
  note: string;
}[] = [
  { label: "Shimmer abaya", filter: "Shimmer abaya", image: "/images/shimmer-wine.jpg", note: "6 shades" },
  { label: "Printed kaftans", filter: "Printed kaftan", image: "/images/shop/bloom-noir.jpg", note: "" },
  { label: "Checks", filter: "Checks", image: "/images/shop/sand-check.jpg", note: "" },
];

const count = countFor;

const linkClass =
  "relative whitespace-nowrap py-2 text-[10px] font-medium uppercase tracking-[0.14em] text-ink/70 transition-colors duration-300 hover:text-wine after:absolute after:inset-x-0 after:-bottom-0.5 after:h-px after:origin-left after:scale-x-0 after:bg-wine after:transition-transform after:duration-300 hover:after:scale-x-100";

export function ShopNav() {
  const [open, setOpen] = useState(false);
  const closeTimer = useRef<number | null>(null);
  const wrapRef = useRef<HTMLDivElement>(null);

  const show = () => {
    if (closeTimer.current) window.clearTimeout(closeTimer.current);
    setOpen(true);
  };
  const hide = () => {
    closeTimer.current = window.setTimeout(() => setOpen(false), 150);
  };

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    const onClick = (e: MouseEvent) => {
      if (!wrapRef.current?.contains(e.target as Node)) setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    document.addEventListener("mousedown", onClick);
    return () => {
      window.removeEventListener("keydown", onKey);
      document.removeEventListener("mousedown", onClick);
    };
  }, [open]);

  const close = () => setOpen(false);

  return (
    <nav aria-label="Shop" className="hidden items-center gap-7 lg:flex">
      <div ref={wrapRef} onMouseEnter={show} onMouseLeave={hide}>
        <button
          type="button"
          aria-expanded={open}
          aria-controls="shop-menu"
          onClick={() => setOpen((v) => !v)}
          className={`${linkClass} inline-flex items-center gap-1.5 ${open ? "text-wine after:scale-x-100" : ""}`}
        >
          Shop
          <svg
            aria-hidden="true"
            viewBox="0 0 10 6"
            className={`size-2 transition-transform duration-300 ${open ? "rotate-180" : ""}`}
          >
            <path d="M1 1l4 4 4-4" fill="none" stroke="currentColor" strokeWidth="1.2" />
          </svg>
        </button>

        <div
          id="shop-menu"
          data-open={open}
          className="absolute inset-x-0 top-full border-y border-ink/10 bg-ivory shadow-[0_40px_60px_-50px_rgba(42,33,30,0.6)] transition-all duration-300 data-[open=false]:invisible data-[open=false]:-translate-y-2 data-[open=false]:opacity-0"
        >
          <div className="container-luxe grid grid-cols-12 gap-8 py-9">
            <div className="col-span-3 flex flex-col justify-between border-r border-ink/10 pr-8">
              <div>
                <p className="eyebrow text-wine">Shop by</p>
                <ul className="mt-5 space-y-3">
                  {(["All", "New in", "Bestsellers"] as const).map((f) => (
                    <li key={f}>
                      <Link
                        href={shopHref(f)}
                        onClick={close}
                        className="group flex items-baseline justify-between font-display text-[1.6rem] leading-none text-ink transition-colors hover:text-wine"
                      >
                        {f === "All" ? "All pieces" : f}
                        <span className="text-[10px] tracking-[0.1em] text-muted">
                          {String(count(f)).padStart(2, "0")}
                        </span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
              <Link
                href="/about#customise"
                onClick={close}
                className="mt-6 inline-flex items-center gap-2 text-[10px] font-medium uppercase tracking-[0.14em] text-wine"
              >
                Made to measure
              </Link>
            </div>

            <div className="col-span-9 grid grid-cols-3 gap-6">
              {shopTiles.map((t) => (
                <Link
                  key={t.label}
                  href={shopHref(t.filter)}
                  onClick={close}
                  className="group"
                >
                  <div className="arch-small relative aspect-[4/3] overflow-hidden bg-sand">
                    <Image
                      src={t.image}
                      alt=""
                      fill
                      sizes="280px"
                      className="object-cover object-[center_25%] transition-transform duration-700 group-hover:scale-105"
                    />
                  </div>
                  <p className="mt-3 flex items-center justify-between">
                    <span className="font-display text-xl text-ink transition-colors group-hover:text-wine">
                      {t.label}
                    </span>
                    <span className="text-[10px] uppercase tracking-[0.12em] text-muted">
                      {t.note || `${count(t.filter)} pieces`}
                    </span>
                  </p>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>

      <Link href={shopHref("New in")} className={`${linkClass} inline-flex items-center gap-2`}>
        New in
        <span className="rounded-full bg-wine px-1.5 py-0.5 text-[10px] tracking-[0.12em] text-ivory">
          {count("New in")}
        </span>
      </Link>
      <Link href={shopHref("Bestsellers")} className={`${linkClass} inline-flex items-center gap-1.5`}>
        <StarIcon className="size-2.5 text-gold" />
        Bestsellers
      </Link>
    </nav>
  );
}

export const headerLinkClass = linkClass;
