"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { ShoppingBag, X, Zap } from "lucide-react";
import {
  discountOf,
  formatPrice,
  sizes,
  type ShopProduct,
  type Size,
} from "@/lib/shop";
import { useCart } from "./cart/cart-provider";

const badgeStyles: Record<NonNullable<ShopProduct["badge"]>, string> = {
  New: "bg-wine text-ivory",
  Bestseller: "bg-ivory text-wine",
  "Few left": "bg-gold text-ivory",
};

export function ProductCard({
  product,
  priority = false,
}: {
  product: ShopProduct;
  priority?: boolean;
}) {
  const { add } = useCart();
  const [colourIndex, setColourIndex] = useState(0);
  const [size, setSize] = useState<Size | null>(null);
  const [needSize, setNeedSize] = useState(false);
  const colour = product.colours[colourIndex];
  const discount = discountOf(product);
  const href = `/product/${product.id}`;

  const addWithSize = (chosen: Size) =>
    add({
      productId: product.id,
      name: product.name,
      colour: colour.name,
      image: colour.image,
      size: chosen,
      price: product.price,
    });

  const addToCart = () => {
    if (!size) {
      setNeedSize(true);
      return;
    }
    addWithSize(size);
  };

  // When the picker was opened from "Add to cart" (always the case on
  // touch screens), picking a size finishes the add in one tap.
  const pickSize = (s: Size) => {
    setSize(s);
    if (needSize) {
      setNeedSize(false);
      addWithSize(s);
    }
  };

  return (
    <article className="group flex flex-col">
      <div className="relative aspect-[3/4] overflow-hidden rounded-t-[999px] rounded-b-lg bg-sand">
        <Link
          href={href}
          aria-label={`${product.name} — view details`}
          className="absolute inset-0"
        >
          <Image
            key={colour.image}
            src={colour.image}
            alt={`${product.name} in ${colour.name}`}
            fill
            priority={priority}
            sizes="(min-width: 1024px) 23vw, (min-width: 640px) 46vw, 48vw"
            className="hero-up object-cover object-top transition-transform duration-[1200ms] ease-[cubic-bezier(0.22,1,0.36,1)] [animation-duration:600ms] group-hover:scale-[1.05]"
          />
        </Link>

        {(product.badge || discount > 0) && (
          <div className="pointer-events-none absolute left-3 top-[26%] flex flex-col items-start gap-1.5">
            {product.badge && (
              <span
                className={`rounded-sm px-2 py-1 text-[10px] font-medium uppercase tracking-[0.12em] shadow-sm ${badgeStyles[product.badge]}`}
              >
                {product.badge}
              </span>
            )}
            {discount > 0 && (
              <span className="inline-flex items-center gap-1 rounded-sm bg-espresso px-2 py-1 text-[10px] font-medium text-gold-soft shadow-sm">
                {product.flash && <Zap className="size-2.5" fill="currentColor" />}
                −{discount}%
              </span>
            )}
          </div>
        )}

        <div
          className={`absolute inset-x-2 bottom-2 rounded-md bg-ivory/95 p-2.5 shadow-[0_20px_40px_-24px_rgba(42,33,30,0.6)] backdrop-blur transition-all duration-300 has-[:focus-visible]:pointer-events-auto has-[:focus-visible]:translate-y-0 has-[:focus-visible]:opacity-100 sm:inset-x-3 sm:bottom-3 sm:p-3 [@media(hover:hover)]:group-hover:pointer-events-auto [@media(hover:hover)]:group-hover:translate-y-0 [@media(hover:hover)]:group-hover:opacity-100 ${
            needSize
              ? "pointer-events-auto translate-y-0 opacity-100"
              : "pointer-events-none translate-y-3 opacity-0"
          }`}
        >
          <div className="flex items-center justify-between gap-2">
            <p
              className={`text-[10px] font-medium uppercase tracking-[0.12em] ${
                needSize ? "text-wine" : "text-muted"
              }`}
            >
              {needSize ? "Choose your size" : "Select size"}
            </p>
            {needSize && (
              <button
                type="button"
                onClick={() => setNeedSize(false)}
                aria-label="Close size picker"
                className="-m-1 grid size-6 place-items-center rounded text-muted hover:text-wine"
              >
                <X className="size-3.5" />
              </button>
            )}
          </div>
          <div className="mt-2 flex flex-wrap gap-1">
            {sizes.map((s) => (
              <button
                key={s}
                type="button"
                aria-pressed={size === s}
                onClick={() => pickSize(s)}
                className={`h-7 min-w-7 rounded-[4px] border px-1.5 text-[11px] transition-colors ${
                  size === s
                    ? "border-wine bg-wine text-ivory"
                    : "border-ink/15 text-ink hover:border-wine hover:text-wine"
                }`}
              >
                {s}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="mt-3 flex min-w-0 flex-1 flex-col sm:mt-4">
        <p className="text-[10px] uppercase tracking-[0.14em] text-muted">
          {product.category}
        </p>
        <h3 className="mt-1 truncate font-display text-[1.12rem] leading-tight text-ink transition-colors hover:text-wine sm:text-[1.3rem]">
          <Link href={href}>{product.name}</Link>
        </h3>
        <p className="mt-1.5 flex items-baseline gap-2">
          <span className="text-[14px] font-semibold text-wine sm:text-[15px]">
            {formatPrice(product.price)}
          </span>
          {product.compareAt && (
            <span className="text-[11px] text-muted line-through">
              {formatPrice(product.compareAt)}
            </span>
          )}
        </p>

        {product.colours.length > 1 && (
          <div
            className="mt-2.5 flex items-center gap-1.5"
            role="radiogroup"
            aria-label={`${product.name} colour`}
          >
            {product.colours.map((c, i) => (
              <button
                key={c.name}
                type="button"
                role="radio"
                aria-checked={i === colourIndex}
                aria-label={c.name}
                title={c.name}
                onClick={() => setColourIndex(i)}
                className={`size-4 rounded-full border border-ink/15 transition-shadow ${
                  i === colourIndex
                    ? "shadow-[0_0_0_2px_var(--color-ivory),0_0_0_3px_var(--color-wine)]"
                    : ""
                }`}
                style={{ backgroundColor: c.swatch }}
              />
            ))}
          </div>
        )}

        <div className="mt-auto pt-4">
          <button
            type="button"
            onClick={addToCart}
            className="inline-flex w-full items-center justify-center gap-1.5 rounded-md bg-wine px-2 py-3 text-[10px] font-semibold uppercase sm:gap-2 sm:px-4 tracking-[0.14em] text-ivory transition-colors duration-300 hover:bg-wine-deep"
          >
            <ShoppingBag className="size-3.5" />
            {size ? `Add to cart · ${size}` : "Add to cart"}
          </button>
        </div>
      </div>
    </article>
  );
}
