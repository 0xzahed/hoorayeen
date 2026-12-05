import Link from "next/link";

export default function NotFound() {
  return (
    <section className="py-20 text-center">
      <div className="container-luxe">
        <p className="eyebrow justify-center text-wine">404</p>
        <h1 className="display mt-4 text-[clamp(2.6rem,6vw,4.4rem)] text-ink">
          Page not <em className="italic text-wine">found.</em>
        </h1>
        <p className="mt-3 text-sm text-ink/65">
          The page you&apos;re looking for has moved or no longer exists.
        </p>
        <div className="mt-8 flex justify-center gap-3">
          <Link href="/shop" className="rounded-md bg-wine px-7 py-4 text-[10px] font-medium uppercase tracking-[0.14em] text-ivory hover:bg-wine-deep">
            Shop all
          </Link>
          <Link href="/" className="rounded-md border border-wine px-7 py-4 text-[10px] font-medium uppercase tracking-[0.14em] text-wine hover:bg-cream">
            Go home
          </Link>
        </div>
      </div>
    </section>
  );
}
