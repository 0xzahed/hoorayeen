import { StarIcon } from "./icons";

type SealProps = {
  id: string;
  className?: string;
  label?: string;
};

export function Seal({
  id,
  className = "",
  label = "Hoorayeen · Elegance in modesty · Dhaka ·",
}: SealProps) {
  return (
    <div
      className={`grid place-items-center rounded-full bg-ivory/90 shadow-[0_18px_45px_-28px_rgba(42,33,30,0.5)] backdrop-blur ${className}`}
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 120 120"
        className="seal-spin col-start-1 row-start-1 size-full text-wine"
      >
        <defs>
          <path
            id={id}
            d="M60,60 m-45,0 a45,45 0 1,1 90,0 a45,45 0 1,1 -90,0"
            fill="none"
          />
        </defs>
        <text
          fontSize="8.2"
          letterSpacing="1.9"
          fill="currentColor"
          fontFamily="var(--font-sans)"
          fontWeight="500"
        >
          <textPath href={`#${id}`}>{label}</textPath>
        </text>
      </svg>
      <span className="col-start-1 row-start-1 grid size-10 place-items-center rounded-full border border-wine/15 text-gold">
        <StarIcon className="size-4" />
      </span>
    </div>
  );
}
