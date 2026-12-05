"use client";

import Image from "next/image";
import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";
import { Banknote } from "lucide-react";
import { formatPrice } from "@/lib/shop";
import { EmptyCart, OrderSummary } from "./cart-view";
import { useCart, type CartItem } from "./cart-provider";

export type PlacedOrder = {
  number: string;
  placedAt: string;
  customer: {
    name: string;
    phone: string;
    email: string;
    address: string;
    city: string;
    note: string;
  };
  items: CartItem[];
  total: number;
};

export const LAST_ORDER_KEY = "hoorayeen-last-order";

const cities = [
  "Dhaka",
  "Chattogram",
  "Sylhet",
  "Rajshahi",
  "Khulna",
  "Barishal",
  "Rangpur",
  "Mymensingh",
  "Other",
];

const field =
  "mt-1.5 w-full rounded-md border border-ink/15 bg-ivory px-4 py-3 text-[14px] text-ink placeholder:text-ink/35 focus:border-wine focus:outline-none";
const label = "text-[10px] uppercase tracking-[0.12em] text-ink/70";

export function CheckoutForm() {
  const router = useRouter();
  const { items, ready, subtotal, clear } = useCart();
  const [submitting, setSubmitting] = useState(false);

  if (!ready) return <div className="h-64" aria-busy="true" />;
  if (items.length === 0) return <EmptyCart />;

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const get = (k: string) => String(data.get(k) ?? "").trim();
    setSubmitting(true);
    const order: PlacedOrder = {
      number: `HR-${Date.now().toString().slice(-6)}`,
      placedAt: new Date().toISOString(),
      customer: {
        name: get("name"),
        phone: get("phone"),
        email: get("email"),
        address: get("address"),
        city: get("city"),
        note: get("note"),
      },
      items,
      total: subtotal,
    };
    window.localStorage.setItem(LAST_ORDER_KEY, JSON.stringify(order));
    clear();
    router.push("/order-success");
  };

  return (
    <form onSubmit={onSubmit} className="grid gap-10 lg:grid-cols-12">
      <div className="space-y-8 lg:col-span-7">
        <fieldset>
          <legend className="font-display text-2xl text-ink">Contact</legend>
          <div className="mt-4 grid gap-4 sm:grid-cols-2">
            <label className="block sm:col-span-2">
              <span className={label}>Full name *</span>
              <input name="name" required autoComplete="name" className={field} />
            </label>
            <label className="block">
              <span className={label}>Phone *</span>
              <input
                name="phone"
                required
                type="tel"
                inputMode="tel"
                autoComplete="tel"
                pattern="^(\+?88)?01[3-9]\d{8}$"
                title="Bangladeshi mobile number, e.g. 01712345678"
                placeholder="01XXXXXXXXX"
                className={field}
              />
            </label>
            <label className="block">
              <span className={label}>Email (optional)</span>
              <input name="email" type="email" autoComplete="email" className={field} />
            </label>
          </div>
        </fieldset>

        <fieldset>
          <legend className="font-display text-2xl text-ink">Delivery address</legend>
          <div className="mt-4 grid gap-4 sm:grid-cols-3">
            <label className="block sm:col-span-2">
              <span className={label}>Address *</span>
              <input
                name="address"
                required
                autoComplete="street-address"
                placeholder="House, road, area"
                className={field}
              />
            </label>
            <label className="block">
              <span className={label}>City *</span>
              <select name="city" required defaultValue="Dhaka" className={field}>
                {cities.map((c) => (
                  <option key={c}>{c}</option>
                ))}
              </select>
            </label>
            <label className="block sm:col-span-3">
              <span className={label}>Order note (optional)</span>
              <textarea
                name="note"
                rows={3}
                placeholder="Measurements for custom sizes, delivery instructions…"
                className={field}
              />
            </label>
          </div>
        </fieldset>

        <fieldset>
          <legend className="font-display text-2xl text-ink">Payment</legend>
          <label className="mt-4 flex items-center gap-4 rounded-md border border-wine bg-cream px-4 py-4">
            <input type="radio" name="payment" value="cod" defaultChecked className="accent-wine" />
            <Banknote className="size-5 text-wine" />
            <span>
              <span className="block text-[14px] text-ink">Cash on delivery</span>
              <span className="block text-[11px] text-muted">Pay when your order arrives</span>
            </span>
          </label>
        </fieldset>
      </div>

      <div className="lg:col-span-5">
        <div className="lg:sticky lg:top-28">
          <OrderSummary title="Your order">
            <ul className="mt-5 space-y-3 border-t border-ink/10 pt-4">
              {items.map((i) => (
                <li key={i.key} className="flex items-center gap-3">
                  <div className="relative h-14 w-11 shrink-0 overflow-hidden rounded bg-sand">
                    <Image src={i.image} alt="" fill sizes="44px" className="object-cover object-top" />
                    <span className="absolute -right-0 -top-0 grid size-4 place-items-center rounded-bl bg-wine text-[10px] text-ivory">
                      {i.qty}
                    </span>
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-[13px] text-ink">{i.name}</p>
                    <p className="text-[11px] text-muted">
                      {i.colour} · {i.size}
                    </p>
                  </div>
                  <p className="text-[13px] text-ink">{formatPrice(i.price * i.qty)}</p>
                </li>
              ))}
            </ul>
            <button
              type="submit"
              disabled={submitting}
              className="mt-6 w-full rounded-md bg-wine py-4 text-[10px] font-medium uppercase tracking-[0.14em] text-ivory transition-colors hover:bg-wine-deep disabled:opacity-60"
            >
              {submitting ? "Placing order…" : `Place order · ${formatPrice(subtotal)}`}
            </button>
          </OrderSummary>
        </div>
      </div>
    </form>
  );
}
