"use client";

import Image from "next/image";
import { useRouter } from "next/navigation";
import { useState } from "react";
import {
  ChevronDown,
  MessageCircle,
  Ruler,
  ShieldCheck,
  ShoppingBag,
  Truck,
  Zap,
} from "lucide-react";
import { site } from "@/lib/site";
import {
  discountOf,
  formatPrice,
  productCareNotes,
  productCopy,
  sizes,
  type ShopProduct,
  type Size,
} from "@/lib/shop";
import { QtyStepper } from "./cart/cart-lines";
import { useCart } from "./cart/cart-provider";

const sizeChart = [
  { size: "S", bust: "36", length: "54", sleeve: "22" },
  { size: "M", bust: "38", length: "55", sleeve: "22.5" },
  { size: "L", bust: "40", length: "56", sleeve: "23" },
  { size: "XL", bust: "42", length: "57", sleeve: "23.5" },
];

function Accordion({
  title,
  children,
  defaultOpen = false,
}: {
  title: string;
  children: React.ReactNode;
  defaultOpen?: boolean;
}) {
  return (
    <details open={defaultOpen} className="group border-b border-ink/10 py-4">
      <summary className="flex cursor-pointer list-none items-center justify-between text-[11px] font-medium uppercase tracking-[0.12em] text-ink [&::-webkit-details-marker]:hidden">
        {title}
        <ChevronDown className="size-4 text-muted transition-transform group-open:rotate-180" />
      </summary>
      <div className="mt-3 text-[13px] leading-relaxed text-ink/70">{children}</div>
    </details>
  );
}

export function ProductDetail({ product }: { product: ShopProduct }) {
  const router = useRouter();
  const { add } = useCart();
  const [colourIndex, setColourIndex] = useState(0);
  const [size, setSize] = useState<Size | null>(null);
  const [qty, setQty] = useState(1);
  const [sizeError, setSizeError] = useState(false);

  const colour = product.colours[colourIndex];
  const discount = discountOf(product);
  const copy = productCopy(product);

  const addToCart = (goToCheckout = false) => {
    if (!size) {
      setSizeError(true);
      return;
    }
    add(
      {
        productId: product.id,
        name: product.name,
        colour: colour.name,
        image: colour.image,
        size,
        price: product.price,
        qty,
      },
      { silent: goToCheckout },
    );
    if (goToCheckout) router.push("/checkout");
  };

  return (
    <div className="grid gap-10 lg:grid-cols-12 lg:gap-14">
      {/* Gallery */}
      <div className="min-w-0 lg:col-span-7">
        <div className="flex flex-col-reverse gap-4 sm:flex-row">
          {product.colours.length > 1 && (
            <div className="-mx-6 flex gap-3 overflow-x-auto px-6 [scrollbar-width:none] sm:mx-0 sm:flex-col sm:overflow-visible sm:px-0 [&::-webkit-scrollbar]:hidden">
              {product.colours.map((c, i) => (
                <button
                  key={c.name}
                  type="button"
                  onClick={() => setColourIndex(i)}
                  aria-label={`Show ${c.name}`}
                  className={`relative h-20 w-[60px] shrink-0 sm:h-24 sm:w-[72px] overflow-hidden rounded-md bg-sand transition-shadow ${
                    i === colourIndex
                      ? "shadow-[0_0_0_2px_var(--color-wine)]"
                      : "opacity-75 hover:opacity-100"
                  }`}
                >
                  <Image src={c.image} alt="" fill sizes="72px" className="object-cover object-top" />
                </button>
              ))}
            </div>
          )}
          <div className="relative aspect-[3/4] min-w-0 flex-1 overflow-hidden rounded-lg bg-sand">
            <Image
              key={colour.image}
              src={colour.image}
              alt={`${product.name} in ${colour.name}`}
              fill
              priority
              sizes="(min-width: 1024px) 50vw, 100vw"
              className="hero-up object-cover object-top [animation-duration:500ms]"
            />
            {(product.badge || discount > 0) && (
              <div className="absolute left-4 top-4 flex flex-col items-start gap-1.5">
                {product.badge && (
                  <span className="rounded-sm bg-wine px-2.5 py-1 text-[10px] font-medium uppercase tracking-[0.12em] text-ivory">
                    {product.badge}
                  </span>
                )}
                {discount > 0 && (
                  <span className="inline-flex items-center gap-1 rounded-sm bg-espresso px-2.5 py-1 text-[10px] font-medium text-gold-soft">
                    {product.flash && <Zap className="size-3" fill="currentColor" />}
                    {product.flash ? "Flash sale" : "Sale"} −{discount}%
                  </span>
                )}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Info */}
      <div className="lg:col-span-5">
        <p className="text-[10px] uppercase tracking-[0.14em] text-muted">{product.category}</p>
        <h1 className="display mt-2 text-[clamp(2.2rem,4vw,3.2rem)] text-ink">{product.name}</h1>

        <div className="mt-4 flex items-baseline gap-3">
          <span className="text-2xl font-medium text-wine">{formatPrice(product.price)}</span>
          {product.compareAt && (
            <>
              <span className="text-base text-muted line-through">
                {formatPrice(product.compareAt)}
              </span>
              <span className="rounded-sm bg-wine/10 px-2 py-0.5 text-[11px] font-medium text-wine">
                Save {formatPrice(product.compareAt - product.price)}
              </span>
            </>
          )}
        </div>

        <p className="mt-5 text-[14px] leading-[1.8] text-ink/70">{copy.description}</p>

        {/* Colour */}
        <div className="mt-7">
          <p className="text-[10px] uppercase tracking-[0.12em] text-muted">
            Colour: <span className="text-ink">{colour.name}</span>
          </p>
          <div className="mt-3 flex flex-wrap gap-2.5" role="radiogroup" aria-label="Colour">
            {product.colours.map((c, i) => (
              <button
                key={c.name}
                type="button"
                role="radio"
                aria-checked={i === colourIndex}
                aria-label={c.name}
                title={c.name}
                onClick={() => setColourIndex(i)}
                className={`size-8 rounded-full border border-ink/15 transition-shadow ${
                  i === colourIndex
                    ? "shadow-[0_0_0_2px_var(--color-ivory),0_0_0_4px_var(--color-wine)]"
                    : ""
                }`}
                style={{ backgroundColor: c.swatch }}
              />
            ))}
          </div>
        </div>

        {/* Size */}
        <div className="mt-7">
          <div className="flex items-center justify-between">
            <p className={`text-[10px] uppercase tracking-[0.12em] ${sizeError && !size ? "text-wine" : "text-muted"}`}>
              {sizeError && !size ? "Please select a size" : "Size"}
              {size && <span className="text-ink">: {size}</span>}
            </p>
            <a href="#size-guide" className="inline-flex items-center gap-1.5 text-[10px] uppercase tracking-[0.12em] text-wine underline-offset-4 hover:underline">
              <Ruler className="size-3.5" />
              Size guide
            </a>
          </div>
          <div className="mt-3 grid grid-cols-5 gap-2">
            {sizes.map((s) => (
              <button
                key={s}
                type="button"
                aria-pressed={size === s}
                onClick={() => {
                  setSize(s);
                  setSizeError(false);
                }}
                className={`rounded-md border py-3 text-[12px] transition-colors ${
                  size === s
                    ? "border-wine bg-wine text-ivory"
                    : sizeError
                      ? "border-wine/50 text-ink hover:border-wine"
                      : "border-ink/15 text-ink hover:border-wine hover:text-wine"
                }`}
              >
                {s}
              </button>
            ))}
          </div>
          {size === "Custom" && (
            <p className="mt-3 rounded-md bg-cream px-4 py-3 text-[12px] leading-relaxed text-ink/75">
              We&apos;ll contact you after you order to take your measurements.
            </p>
          )}
        </div>

        {/* Qty + actions */}
        <div className="mt-7 flex gap-3">
          <QtyStepper value={qty} onChange={(q) => setQty(Math.max(1, q))} />
          <button
            type="button"
            onClick={() => addToCart(false)}
            className="inline-flex flex-1 items-center justify-center gap-2 rounded-md bg-wine px-6 text-[10px] font-medium uppercase tracking-[0.14em] text-ivory transition-colors hover:bg-wine-deep"
          >
            <ShoppingBag className="size-4" />
            Add to cart
          </button>
        </div>
        <button
          type="button"
          onClick={() => addToCart(true)}
          className="mt-3 w-full rounded-md border border-wine py-3.5 text-[10px] font-medium uppercase tracking-[0.14em] text-wine transition-colors hover:bg-cream"
        >
          Buy it now
        </button>

        <ul className="mt-7 grid grid-cols-3 gap-3 rounded-lg bg-cream p-4 text-center">
          {[
            { icon: Truck, label: "Free delivery" },
            { icon: Ruler, label: "Custom sizing" },
            { icon: ShieldCheck, label: "Cash on delivery" },
          ].map(({ icon: Icon, label }) => (
            <li key={label} className="flex flex-col items-center gap-2">
              <Icon className="size-5 text-wine" strokeWidth={1.5} />
              <span className="text-[10px] uppercase tracking-[0.14em] text-ink/75">{label}</span>
            </li>
          ))}
        </ul>

        <div className="mt-6">
          <Accordion title="Details" defaultOpen>
            <ul className="list-disc space-y-1 pl-4">
              {copy.details.map((d) => (
                <li key={d}>{d}</li>
              ))}
            </ul>
          </Accordion>
          <div id="size-guide" className="scroll-mt-32">
            <Accordion title="Size guide (inches)">
              <table className="w-full text-left text-[12px]">
                <thead className="text-[10px] uppercase tracking-[0.14em] text-muted">
                  <tr>
                    <th className="py-1.5 font-medium">Size</th>
                    <th className="py-1.5 font-medium">Bust</th>
                    <th className="py-1.5 font-medium">Length</th>
                    <th className="py-1.5 font-medium">Sleeve</th>
                  </tr>
                </thead>
                <tbody>
                  {sizeChart.map((r) => (
                    <tr key={r.size} className="border-t border-ink/10">
                      <td className="py-1.5">{r.size}</td>
                      <td className="py-1.5">{r.bust}</td>
                      <td className="py-1.5">{r.length}</td>
                      <td className="py-1.5">{r.sleeve}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
              <p className="mt-2 text-[11px] text-muted">
                Placeholder measurements — choose “Custom” for a made-to-measure fit.
              </p>
            </Accordion>
          </div>
          <Accordion title="Fabric & care">
            <ul className="list-disc space-y-1 pl-4">
              {productCareNotes.map((d) => (
                <li key={d}>{d}</li>
              ))}
            </ul>
          </Accordion>
          <Accordion title="Delivery & returns">
            Free delivery all over Bangladesh. Pay in cash when your order
            arrives. Ready sizes can be exchanged within 3 days if unworn;
            custom-made pieces cannot be returned.
          </Accordion>
        </div>

        <a
          href={site.messenger}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-6 inline-flex items-center gap-2 text-[11px] text-ink/70 transition-colors hover:text-wine"
        >
          <MessageCircle className="size-4" />
          Questions about this piece? Chat with us on Messenger
        </a>
      </div>
    </div>
  );
}
