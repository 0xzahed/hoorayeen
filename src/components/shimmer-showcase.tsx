"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";


const shades = [
  { name: "Azure", swatch: "#a9c4e0", image: "/images/shimmer-azure.jpg" },
  { name: "Wine", swatch: "#7a1a2a", image: "/images/shimmer-wine.jpg" },
  { name: "Champagne", swatch: "#d9cba9", image: "/images/shimmer-champagne.jpg" },
  { name: "Lilac", swatch: "#b9a1d6", image: "/images/shimmer-lilac.jpg" },
  { name: "Blush", swatch: "#e6c3c0", image: "/images/shimmer-blush.jpg" },
  { name: "Noir", swatch: "#1f1b1b", image: "/images/shimmer-black.jpg" },
] as const;

const AUTOPLAY_MS = 4200;

export function ShimmerShowcase() {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = window.setInterval(
      () => setActive((i) => (i + 1) % shades.length),
      AUTOPLAY_MS,
    );
    return () => window.clearInterval(id);
  }, [paused]);

  const shade = shades[active];

  return (
    <div
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div className="hero-image-in arch relative aspect-[10/16] overflow-hidden bg-cream">
        {shades.map((s, i) => (
          <Image
            key={s.name}
            src={s.image}
            alt={`The Shimmer Abaya in ${s.name} — a shimmer-finish open abaya with a matching hijab, on a mannequin.`}
            fill
            priority={i === 0}
            quality={90}
            sizes="(min-width: 1024px) 36vw, 92vw"
            aria-hidden={i !== active}
            className={`object-cover object-[center_30%] transition-[opacity,transform] duration-[1200ms] ease-[cubic-bezier(0.22,1,0.36,1)] ${
              i === active ? "scale-100 opacity-100" : "scale-[1.04] opacity-0"
            }`}
          />
        ))}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-espresso/45 via-transparent to-transparent"
        />
        <p className="absolute inset-x-0 bottom-0 flex items-end justify-between p-5 text-[10px] uppercase tracking-[0.14em] text-ivory/85">
          <span className="tabular-nums">
            {String(active + 1).padStart(2, "0")} / {String(shades.length).padStart(2, "0")}
          </span>
          The shimmer edit
        </p>
      </div>

      <Link
        href="/product/shimmer-abaya"
        className="group absolute -bottom-8 -left-3 w-[190px] bg-ivory p-4 sm:-bottom-10 sm:p-5 shadow-[0_30px_60px_-38px_rgba(42,33,30,0.65)] transition-transform duration-500 hover:-translate-y-1 sm:-left-10 sm:w-[260px]"
      >
        <p className="text-[10px] uppercase tracking-[0.14em] text-wine/70">
          New in · 6 shades
        </p>
        <p
          key={shade.name}
          className="hero-up mt-2 font-display text-[1.65rem] leading-none text-ink"
        >
          Shimmer Abaya
          <span className="mt-1 block text-[1.05rem] italic text-wine">
            in {shade.name}
          </span>
        </p>
        <p className="mt-3 flex items-center justify-between border-t border-ink/10 pt-3 text-[10px] uppercase tracking-[0.12em] text-muted">
          Shop the colour
        </p>
      </Link>

      <div
        role="radiogroup"
        aria-label="Choose a shade"
        className="absolute -right-2 top-1/2 flex -translate-y-1/2 flex-col gap-3 rounded-full bg-ivory/90 p-2.5 shadow-[0_20px_40px_-28px_rgba(42,33,30,0.7)] backdrop-blur sm:-right-6"
      >
        {shades.map((s, i) => (
          <button
            key={s.name}
            type="button"
            role="radio"
            aria-checked={i === active}
            aria-label={s.name}
            title={s.name}
            onClick={() => {
              setActive(i);
              setPaused(true);
            }}
            className={`size-6 rounded-full border border-ink/15 transition-[transform,box-shadow] duration-300 ${
              i === active
                ? "scale-110 shadow-[0_0_0_2px_var(--color-ivory),0_0_0_3.5px_var(--color-wine)]"
                : "hover:scale-110"
            }`}
            style={{ backgroundColor: s.swatch }}
          />
        ))}
      </div>
    </div>
  );
}
