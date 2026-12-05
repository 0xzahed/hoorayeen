"use client";

import Link from "next/link";
import { ShieldCheck, ShoppingBag, Truck } from "lucide-react";
import { formatPrice } from "@/lib/shop";
import { CartLine } from "./cart-lines";
import { useCart } from "./cart-provider";

export function OrderSummary({
  children,
  title = "Order summary",
}: {
  children?: React.ReactNode;
  title?: string;
}) {
  const { subtotal, count } = useCart();
  return (
    <div className="rounded-lg bg-cream p-6">
      <p className="font-display text-2xl text-ink">{title}</p>
      <dl className="mt-5 space-y-3 text-[13px]">
        <div className="flex justify-between">
          <dt className="text-ink/70">Items ({count})</dt>
          <dd className="text-ink">{formatPrice(subtotal)}</dd>
        </div>
        <div className="flex justify-between">
          <dt className="text-ink/70">Delivery</dt>
          <dd className="font-medium text-wine">Free</dd>
        </div>
        <div className="flex items-baseline justify-between border-t border-ink/10 pt-4">
          <dt className="text-[11px] uppercase tracking-[0.12em] text-ink">Total</dt>
          <dd className="font-display text-3xl text-ink">{formatPrice(subtotal)}</dd>
        </div>
      </dl>
      {children}
      <ul className="mt-5 space-y-2 text-[11px] text-ink/70">
        <li className="flex items-center gap-2">
          <Truck className="size-4 text-wine" /> Free delivery all over Bangladesh
        </li>
        <li className="flex items-center gap-2">
          <ShieldCheck className="size-4 text-wine" /> Cash on delivery
        </li>
      </ul>
    </div>
  );
}

export function EmptyCart() {
  return (
    <div className="flex flex-col items-center py-16 text-center">
      <ShoppingBag className="size-12 text-gold" strokeWidth={1.2} />
      <p className="mt-4 font-display text-3xl text-ink">Your cart is empty</p>
      <p className="mt-2 text-sm text-muted">Add a piece you love and it will show up here.</p>
      <Link
        href="/shop"
        className="mt-6 rounded-md bg-wine px-8 py-4 text-[10px] font-medium uppercase tracking-[0.14em] text-ivory hover:bg-wine-deep"
      >
        Continue shopping
      </Link>
    </div>
  );
}

export function CartView() {
  const { items, ready, clear } = useCart();

  if (!ready) return <div className="h-64" aria-busy="true" />;
  if (items.length === 0) return <EmptyCart />;

  return (
    <div className="grid gap-10 lg:grid-cols-12">
      <div className="lg:col-span-8">
        <div className="flex items-center justify-between border-b border-ink/10 pb-3 text-[10px] uppercase tracking-[0.12em] text-muted">
          <span>Product</span>
          <button type="button" onClick={clear} className="hover:text-wine">
            Clear cart
          </button>
        </div>
        <ul className="divide-y divide-ink/10">
          {items.map((item) => (
            <CartLine key={item.key} item={item} />
          ))}
        </ul>
        <Link
          href="/shop"
          className="mt-4 inline-block text-[10px] uppercase tracking-[0.12em] text-wine underline-offset-4 hover:underline"
        >
          Continue shopping
        </Link>
      </div>
      <div className="lg:col-span-4">
        <div className="lg:sticky lg:top-28">
          <OrderSummary>
            <Link
              href="/checkout"
              className="mt-6 block rounded-md bg-wine py-4 text-center text-[10px] font-medium uppercase tracking-[0.14em] text-ivory hover:bg-wine-deep"
            >
              Proceed to checkout
            </Link>
          </OrderSummary>
        </div>
      </div>
    </div>
  );
}
