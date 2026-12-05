import { StarIcon } from "./icons";

const words = [
  "Made to measure",
  "Custom sizing",
  "Keepsake gifting",
  "Dhaka, Bangladesh",
  "Elegance in modesty",
];

export function Marquee() {
  return (
    <section
      className="marquee overflow-hidden border-y border-ink/10 bg-cream py-5"
      aria-label="Hoorayeen at a glance"
    >
      <div className="marquee-track">
        {[0, 1].map((copy) => (
          <div
            key={copy}
            className="flex shrink-0 items-center"
            aria-hidden={copy === 1}
          >
            {words.map((word) => (
              <span key={word} className="flex items-center">
                <span className="whitespace-nowrap px-7 font-display text-[1.45rem] italic leading-none text-ink/75 md:text-[1.7rem]">
                  {word}
                </span>
                <StarIcon className="size-3 shrink-0 text-gold" />
              </span>
            ))}
          </div>
        ))}
      </div>
    </section>
  );
}
