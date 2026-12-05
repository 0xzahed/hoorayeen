"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { Zap } from "lucide-react";
import { FLASH_SALE_END, discountOf, flashSaleProducts } from "@/lib/shop";
import { ProductCard } from "./product-card";

const maxOff = Math.max(...flashSaleProducts.map(discountOf));

function endTime() {
  if (FLASH_SALE_END) return new Date(FLASH_SALE_END).getTime();
  const midnight = new Date();
  midnight.setHours(24, 0, 0, 0);
  return midnight.getTime();
}

/** Milliseconds left; null until mounted so server and client markup match. */
function useCountdown() {
  const [left, setLeft] = useState<number | null>(null);
  useEffect(() => {
    const tick = () => setLeft(Math.max(0, endTime() - Date.now()));
    tick();
    const id = window.setInterval(tick, 1000);
    return () => window.clearInterval(id);
  }, []);
  return left;
}

const pad = (n: number | null) => (n === null ? "--" : String(n).padStart(2, "0"));

function TimeBox({ value, label }: { value: number | null; label: string }) {
  return (
    <span className="flex flex-col items-center">
      <span
        key={value ?? "x"}
        className="grid h-8 w-9 place-items-center rounded-md bg-ivory text-[16px] font-semibold tabular-nums leading-none text-wine shadow-[inset_0_-2px_0_rgba(110,31,42,0.12)] motion-safe:animate-[tick_400ms_ease-out] sm:h-10 sm:w-11 sm:text-[19px]"
      >
        {pad(value)}
      </span>
      <span className="mt-0.5 text-[10px] font-medium uppercase tracking-[0.1em] text-ivory/70">
        {label}
      </span>
    </span>
  );
}

export function FlashSale() {
  const left = useCountdown();
  const total = left === null ? null : Math.floor(left / 1000);
  const hours = total === null ? null : Math.floor(total / 3600);
  const minutes = total === null ? null : Math.floor((total % 3600) / 60);
  const seconds = total === null ? null : total % 60;

  if (left === 0 && FLASH_SALE_END !== null) return null;

  return (
    <section
      id="flash-sale"
      aria-labelledby="flash-sale-title"
      className="scroll-mt-28 pb-10 md:pb-14"
    >
      <div className="container-luxe">
        <div className="relative overflow-hidden rounded-xl bg-wine p-3.5 text-ivory sm:px-6 sm:py-4">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[repeating-linear-gradient(135deg,transparent_0_18px,rgba(255,255,255,0.035)_18px_36px)]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-16 -top-20 size-56 rounded-full bg-gold/25 blur-[70px]"
          />

          <div className="relative flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between sm:gap-6">
            <div className="flex items-center gap-3">
              <span className="grid size-9 shrink-0 place-items-center rounded-full bg-gold-soft text-wine motion-safe:animate-pulse sm:size-10">
                <Zap className="size-4 sm:size-5" fill="currentColor" />
              </span>
              <div className="min-w-0 flex-1">
                <h2
                  id="flash-sale-title"
                  className="font-display text-[1.4rem] leading-none sm:text-[1.75rem]"
                >
                  Flash <em className="italic text-gold-soft">Sale</em>
                </h2>
                <p className="mt-1 text-[11px] text-ivory/75">
                  Up to <span className="font-semibold text-gold-soft">{maxOff}% off</span>{" "}
                  · {FLASH_SALE_END ? "limited time" : "ends tonight"}
                </p>
              </div>
              <Link
                href="/sale"
                className="shrink-0 rounded-md border border-ivory/40 px-3 py-2 text-[10px] font-medium uppercase tracking-[0.12em] text-ivory transition-colors hover:bg-ivory hover:text-wine sm:hidden"
              >
                View all
              </Link>
            </div>

            <div className="flex items-center justify-between gap-4 rounded-lg bg-wine-deep/50 px-3 py-2 sm:justify-end sm:bg-transparent sm:p-0">
              <span className="text-[10px] font-medium uppercase tracking-[0.12em] text-ivory/70">
                Ends in
              </span>
              <div
                role="timer"
                aria-label={
                  total === null
                    ? "Time left in the flash sale"
                    : `${hours} hours ${minutes} minutes ${seconds} seconds left`
                }
                className="flex items-start gap-1.5"
              >
                <TimeBox value={hours} label="Hrs" />
                <span className="pt-1.5 text-lg font-semibold text-gold-soft sm:pt-2">:</span>
                <TimeBox value={minutes} label="Min" />
                <span className="pt-1.5 text-lg font-semibold text-gold-soft sm:pt-2">:</span>
                <TimeBox value={seconds} label="Sec" />
              </div>
              <Link
                href="/sale"
                className="hidden rounded-md border border-ivory/40 px-4 py-2.5 text-[10px] font-medium uppercase tracking-[0.12em] text-ivory transition-colors hover:bg-ivory hover:text-wine sm:inline-block"
              >
                View all
              </Link>
            </div>
          </div>
        </div>

        <div className="mt-6 grid grid-cols-2 gap-x-3 gap-y-8 sm:gap-x-6 lg:grid-cols-4 lg:gap-x-7">
          {flashSaleProducts.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      </div>
    </section>
  );
}
