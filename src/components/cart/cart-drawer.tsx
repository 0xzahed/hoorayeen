"use client";

import Link from "next/link";
import { useEffect } from "react";
import { ShoppingBag, Truck, X } from "lucide-react";
import { formatPrice } from "@/lib/shop";
import { CartLine } from "./cart-lines";
import { useCart } from "./cart-provider";

export function CartDrawer() {
  const { items, count, subtotal, drawerOpen, closeDrawer } = useCart();

  useEffect(() => {
    if (!drawerOpen) return;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && closeDrawer();
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [drawerOpen, closeDrawer]);

  return (
    <div
      className={`fixed inset-0 z-[90] ${drawerOpen ? "" : "pointer-events-none"}`}
      aria-hidden={!drawerOpen}
    >
      <div
        onClick={closeDrawer}
        className={`absolute inset-0 bg-espresso/40 backdrop-blur-[2px] transition-opacity duration-300 ${
          drawerOpen ? "opacity-100" : "opacity-0"
        }`}
      />
      <aside
        role="dialog"
        aria-modal="true"
        aria-label="Shopping cart"
        className={`absolute inset-y-0 right-0 flex w-full max-w-[420px] flex-col bg-ivory shadow-2xl transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
          drawerOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="flex items-center justify-between border-b border-ink/10 px-6 py-5">
          <p className="font-display text-2xl text-ink">
            Your cart <span className="text-base text-muted">({count})</span>
          </p>
          <button
            type="button"
            onClick={closeDrawer}
            aria-label="Close cart"
            className="grid size-10 place-items-center rounded-md text-ink transition-colors hover:bg-cream hover:text-wine"
          >
            <X className="size-5" />
          </button>
        </div>

        {items.length === 0 ? (
          <div className="flex flex-1 flex-col items-center justify-center px-8 text-center">
            <ShoppingBag className="size-10 text-gold" strokeWidth={1.2} />
            <p className="mt-4 font-display text-2xl text-ink">Your cart is empty</p>
            <p className="mt-2 text-sm text-muted">
              Find something you love in the collection.
            </p>
            <Link
              href="/shop"
              onClick={closeDrawer}
              className="mt-6 rounded-md bg-wine px-6 py-3.5 text-[10px] font-medium uppercase tracking-[0.14em] text-ivory hover:bg-wine-deep"
            >
              Shop now
            </Link>
          </div>
        ) : (
          <>
            <p className="flex items-center gap-2 bg-cream px-6 py-3 text-[11px] text-wine">
              <Truck className="size-4" />
              Free delivery on this order
            </p>
            <ul className="flex-1 divide-y divide-ink/10 overflow-y-auto px-6">
              {items.map((item) => (
                <CartLine key={item.key} item={item} onNavigate={closeDrawer} />
              ))}
            </ul>
            <div className="border-t border-ink/10 px-6 py-5">
              <div className="flex items-baseline justify-between">
                <span className="text-[11px] uppercase tracking-[0.12em] text-muted">
                  Subtotal
                </span>
                <span className="font-display text-2xl text-ink">
                  {formatPrice(subtotal)}
                </span>
              </div>
              <div className="mt-4 grid grid-cols-2 gap-3">
                <Link
                  href="/cart"
                  onClick={closeDrawer}
                  className="rounded-md border border-wine px-4 py-3.5 text-center text-[10px] font-medium uppercase tracking-[0.14em] text-wine hover:bg-cream"
                >
                  View cart
                </Link>
                <Link
                  href="/checkout"
                  onClick={closeDrawer}
                  className="rounded-md bg-wine px-4 py-3.5 text-center text-[10px] font-medium uppercase tracking-[0.14em] text-ivory hover:bg-wine-deep"
                >
                  Checkout
                </Link>
              </div>
            </div>
          </>
        )}
      </aside>
    </div>
  );
}
