"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { nav, site } from "@/lib/site";
import { ShoppingBag } from "lucide-react";
import { shopHref } from "@/lib/shop";
import { useCart } from "./cart/cart-provider";
import {
  CloseIcon,
  FacebookIcon,
  InstagramIcon,
  MenuIcon,
  StarIcon,
} from "./icons";
import { AnnouncementBar, headerLinkClass, ShopNav } from "./header-parts";

export function SiteHeader() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const { count, openDrawer } = useCart();
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;

    const previous = document.activeElement as HTMLElement | null;
    const firstLink = menuRef.current?.querySelector<HTMLElement>("a");
    document.body.style.overflow = "hidden";
    window.requestAnimationFrame(() => firstLink?.focus());

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        return;
      }

      if (event.key !== "Tab" || !menuRef.current) return;

      const focusable = Array.from(
        menuRef.current.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])',
        ),
      ).filter((element) => element.offsetParent !== null);

      if (focusable.length === 0) return;

      const first = focusable[0];
      const last = focusable[focusable.length - 1];

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
      previous?.focus?.();
    };
  }, [open]);

  return (
    <>
      <AnnouncementBar />

      <header
        className={`sticky top-0 z-50 border-b backdrop-blur-xl transition-all duration-500 ${
          scrolled
            ? "border-ink/10 bg-ivory/95 shadow-[0_18px_40px_-34px_rgba(42,33,30,0.55)]"
            : "border-ink/5 bg-ivory/85"
        }`}
      >
        <div
          className={`container-luxe grid grid-cols-[1fr_auto_1fr] items-center gap-4 transition-[height] duration-500 ${
            scrolled ? "h-[64px]" : "h-[74px] md:h-[88px]"
          }`}
        >
          <div className="flex items-center">
            <button
              type="button"
              onClick={() => setOpen(true)}
              className="grid size-10 place-items-center rounded-md border border-ink/15 text-ink transition-colors hover:border-wine hover:text-wine lg:hidden"
              aria-label="Open menu"
              aria-expanded={open}
              aria-controls="mobile-menu"
            >
              <MenuIcon className="size-5" />
            </button>
            <ShopNav />
          </div>

          <Link
            href="/"
            className="group flex flex-col items-center"
            aria-label="Hoorayeen home"
          >
            <Image
              src="/images/logo-mark.png"
              alt=""
              width={272}
              height={133}
              className={`w-auto transition-all duration-500 group-hover:scale-[1.03] ${
                scrolled ? "h-7" : "h-8 md:h-10"
              }`}
              priority
            />
            <span
              className={`block font-display font-medium uppercase leading-none text-wine transition-all duration-500 ${
                scrolled
                  ? "mt-1 text-[11px] tracking-[0.14em]"
                  : "mt-1.5 text-[12px] tracking-[0.14em] md:text-[14px] md:tracking-[0.14em]"
              }`}
            >
              Hoorayeen
            </span>
          </Link>

          <div className="flex items-center justify-end gap-6">
            <nav
              aria-label="Primary"
              className="hidden items-center gap-6 xl:flex"
            >
              {nav
                .filter(
                  (item) => item.href === "/about" || item.href === "/contact",
                )
                .map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={headerLinkClass}
                  >
                    {item.label}
                  </Link>
                ))}
            </nav>

            <div className="hidden items-center gap-1 text-ink/70 md:flex">
              <a
                href={site.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Hoorayeen on Instagram"
                className="grid size-9 place-items-center rounded-full transition-colors hover:bg-cream hover:text-wine"
              >
                <InstagramIcon className="size-4" />
              </a>
              <a
                href={site.facebook}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Hoorayeen on Facebook"
                className="grid size-9 place-items-center rounded-full transition-colors hover:bg-cream hover:text-wine"
              >
                <FacebookIcon className="size-4" />
              </a>
            </div>

            <button
              type="button"
              onClick={openDrawer}
              aria-label={`Open cart, ${count} item${count === 1 ? "" : "s"}`}
              className="relative inline-flex size-10 items-center justify-center gap-2 whitespace-nowrap rounded-md bg-wine sm:size-auto sm:p-3 text-[10px] font-medium uppercase tracking-[0.12em] text-ivory transition-colors duration-300 hover:bg-wine-deep sm:px-4"
            >
              <ShoppingBag className="size-4" />
              <span className="hidden sm:inline">Cart</span>
              {count > 0 && (
                <span className="absolute -right-1.5 -top-1.5 grid h-5 min-w-5 place-items-center rounded-full bg-gold-soft px-1 text-[10px] font-semibold tracking-normal tabular-nums text-espresso ring-2 ring-ivory sm:static sm:ring-0">
                  {count}
                </span>
              )}
            </button>
          </div>
        </div>
      </header>

      <div
        id="mobile-menu"
        ref={menuRef}
        data-open={open}
        className="mobile-menu fixed inset-0 z-[70] bg-ivory lg:hidden"
        aria-hidden={!open}
      >
        <div className="mobile-menu-panel flex h-full flex-col">
          <div className="container-luxe flex h-[84px] shrink-0 items-center justify-between border-b border-ink/10">
            <Link
              href="/"
              className="flex items-center gap-3"
              onClick={() => setOpen(false)}
              aria-label="Hoorayeen home"
            >
              <Image
                src="/images/logo-mark.png"
                alt=""
                width={272}
                height={133}
                className="h-9 w-auto"
              />
              <span className="font-display text-lg uppercase tracking-[0.14em] text-wine">
                Hoorayeen
              </span>
            </Link>
            <button
              type="button"
              onClick={() => setOpen(false)}
              className="grid size-10 place-items-center rounded-md border border-ink/15 text-ink transition-colors hover:border-wine hover:text-wine"
              aria-label="Close menu"
            >
              <CloseIcon className="size-5" />
            </button>
          </div>

          <div className="container-luxe flex flex-1 flex-col justify-between overflow-y-auto py-6">
            <div>
              <p className="text-[10px] font-medium uppercase tracking-[0.14em] text-muted">
                Quick shop
              </p>
              <div className="-mx-6 mb-5 mt-2.5 flex gap-1.5 overflow-x-auto px-6 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
                {(
                  [
                    "New in",
                    "Bestsellers",
                    "Shimmer abaya",
                    "Printed kaftan",
                    "Checks",
                  ] as const
                ).map((f) => (
                  <Link
                    key={f}
                    href={shopHref(f)}
                    onClick={() => setOpen(false)}
                    className="inline-flex h-8 shrink-0 items-center whitespace-nowrap rounded-md bg-cream px-3 text-[12px] font-medium text-wine ring-1 ring-inset ring-wine/15 transition-colors active:bg-wine active:text-ivory"
                  >
                    {f}
                  </Link>
                ))}
              </div>
              <nav aria-label="Mobile" className="flex flex-col">
                {nav.map((item, index) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setOpen(false)}
                    className="group flex items-center justify-between border-b border-ink/10 py-3"
                  >
                    <span className="font-display text-[1.3rem] leading-none text-ink transition-colors group-hover:text-wine sm:text-[1.8rem]">
                      {item.label}
                    </span>
                    <span className="text-[10px] uppercase tracking-[0.14em] text-muted">
                      0{index + 1}
                    </span>
                  </Link>
                ))}
              </nav>
            </div>

            <div className="mt-8 flex flex-col gap-4">
              <Link
                href="/shop"
                onClick={() => setOpen(false)}
                className="inline-flex h-11 items-center justify-center gap-2 rounded-md bg-wine px-6 text-[11px] font-medium uppercase tracking-[0.12em] text-ivory active:bg-wine-deep"
              >
                <ShoppingBag className="size-4" strokeWidth={1.75} />
                Shop all products
              </Link>
              <div className="flex items-center justify-between border-t border-ink/10 pt-4">
                <div className="flex items-center gap-2 text-ink/70">
                  <a
                    href={site.facebook}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Hoorayeen on Facebook"
                    className="grid size-9 place-items-center rounded-md border border-ink/15 transition-colors hover:border-wine hover:text-wine"
                  >
                    <FacebookIcon className="size-4" />
                  </a>
                  <a
                    href={site.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Hoorayeen on Instagram"
                    className="grid size-9 place-items-center rounded-md border border-ink/15 transition-colors hover:border-wine hover:text-wine"
                  >
                    <InstagramIcon className="size-4" />
                  </a>
                </div>
                <p className="flex items-center gap-2 text-[10px] uppercase tracking-[0.12em] text-muted">
                  <StarIcon className="size-3 text-gold" />
                  Dhaka, Bangladesh
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
