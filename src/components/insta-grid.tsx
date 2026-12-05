import Image from "next/image";
import { site } from "@/lib/site";
import { InstagramIcon } from "./icons";

const shots = [
  "/images/shimmer-wine.jpg",
  "/images/shop/rose-patchwork.jpg",
  "/images/shimmer-azure.jpg",
  "/images/shop/sage-check.jpg",
  "/images/shimmer-black.jpg",
  "/images/shop/pink-petal.jpg",
];

export function InstaGrid() {
  return (
    <section aria-labelledby="insta-title" className="py-10 md:py-14">
      <div className="container-luxe">
        <div className="flex items-end justify-between gap-4">
          <h2 id="insta-title" className="display text-[clamp(1.9rem,4vw,2.8rem)] text-ink">
            Follow <em className="italic text-wine">@hoorayeen_</em>
          </h2>
          <a
            href={site.instagram}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex shrink-0 items-center gap-2 rounded-md border border-wine/30 px-4 py-2.5 text-[10px] font-medium uppercase tracking-[0.12em] text-wine hover:bg-wine hover:text-ivory"
          >
            <InstagramIcon className="size-3.5" />
            Instagram
          </a>
        </div>
        <div className="mt-6 grid grid-cols-3 gap-2 md:grid-cols-6 md:gap-3">
          {shots.map((src) => (
            <a
              key={src}
              href={site.instagram}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="View on Instagram"
              className="group relative aspect-square overflow-hidden rounded-md bg-sand"
            >
              <Image
                src={src}
                alt=""
                fill
                sizes="(min-width: 768px) 16vw, 33vw"
                className="object-cover object-[center_20%] transition-transform duration-700 group-hover:scale-110"
              />
              <span className="absolute inset-0 grid place-items-center bg-wine/0 text-ivory opacity-0 transition-all group-hover:bg-wine/40 group-hover:opacity-100">
                <InstagramIcon className="size-6" />
              </span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
