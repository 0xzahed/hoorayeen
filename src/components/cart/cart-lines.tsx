"use client";

import Image from "next/image";
import Link from "next/link";
import { Minus, Plus, Trash2 } from "lucide-react";
import { formatPrice } from "@/lib/shop";
import { useCart, type CartItem } from "./cart-provider";

export function QtyStepper({
  value,
  onChange,
  size = "md",
}: {
  value: number;
  onChange: (qty: number) => void;
  size?: "sm" | "md";
}) {
  const btn =
    size === "sm"
      ? "grid size-8 place-items-center"
      : "grid size-11 place-items-center";
  return (
    <div className="inline-flex items-center rounded-md border border-ink/15 bg-ivory">
      <button
        type="button"
        aria-label="Decrease quantity"
        onClick={() => onChange(value - 1)}
        className={`${btn} text-ink/70 transition-colors hover:text-wine`}
      >
        <Minus className="size-3.5" />
      </button>
      <span
        className={`min-w-7 text-center tabular-nums text-ink ${size === "sm" ? "text-[13px]" : "text-sm"}`}
        aria-live="polite"
      >
        {value}
      </span>
      <button
        type="button"
        aria-label="Increase quantity"
        onClick={() => onChange(Math.min(10, value + 1))}
        className={`${btn} text-ink/70 transition-colors hover:text-wine`}
      >
        <Plus className="size-3.5" />
      </button>
    </div>
  );
}

export function CartLine({
  item,
  onNavigate,
}: {
  item: CartItem;
  onNavigate?: () => void;
}) {
  const { setQty, remove } = useCart();
  return (
    <li className="flex gap-4 py-5">
      <Link
        href={`/product/${item.productId}`}
        onClick={onNavigate}
        className="relative h-28 w-21 shrink-0 overflow-hidden rounded-md bg-sand"
      >
        <Image
          src={item.image}
          alt={item.name}
          fill
          sizes="84px"
          className="object-cover object-top"
        />
      </Link>
      <div className="flex min-w-0 flex-1 flex-col">
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            <Link
              href={`/product/${item.productId}`}
              onClick={onNavigate}
              className="font-display text-[1.25rem] leading-tight text-ink hover:text-wine"
            >
              {item.name}
            </Link>
            <p className="mt-1 text-[11px] text-muted">
              {item.colour} · Size {item.size}
            </p>
          </div>
          <p className="shrink-0 text-[14px] font-medium text-wine">
            {formatPrice(item.price * item.qty)}
          </p>
        </div>
        <div className="mt-auto flex items-center justify-between pt-3">
          <QtyStepper
            size="sm"
            value={item.qty}
            onChange={(q) => setQty(item.key, q)}
          />
          <button
            type="button"
            onClick={() => remove(item.key)}
            className="inline-flex items-center gap-1.5 text-[10px] uppercase tracking-[0.12em] text-muted transition-colors hover:text-wine"
          >
            <Trash2 className="size-3.5" />
            Remove
          </button>
        </div>
      </div>
    </li>
  );
}
