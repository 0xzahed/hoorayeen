import Link from "next/link";
import type { ReactNode } from "react";
import { ChevronRight } from "lucide-react";

export type Crumb = { label: string; href?: string };

export function Breadcrumbs({ items }: { items: Crumb[] }) {
  return (
    <nav aria-label="Breadcrumb">
      <ol className="flex flex-wrap items-center gap-1.5 text-[10px] uppercase tracking-[0.12em] text-muted">
        {items.map((c, i) => (
          <li key={c.label} className="flex items-center gap-1.5">
            {i > 0 && <ChevronRight className="size-3 text-ink/30" />}
            {c.href ? (
              <Link href={c.href} className="transition-colors hover:text-wine">
                {c.label}
              </Link>
            ) : (
              <span aria-current="page" className="text-ink/80">
                {c.label}
              </span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}

export function PageHeader({
  crumbs,
  eyebrow,
  title,
  intro,
  children,
}: {
  crumbs: Crumb[];
  eyebrow?: string;
  title: ReactNode;
  intro?: ReactNode;
  children?: ReactNode;
}) {
  return (
    <section className="border-b border-ink/10 bg-cream">
      <div className="container-luxe py-6 md:py-10">
        <Breadcrumbs items={crumbs} />
        <div className="mt-4 flex flex-col gap-3 md:mt-5 md:flex-row md:items-end md:justify-between">
          <div>
            {eyebrow && <p className="eyebrow text-wine">{eyebrow}</p>}
            <h1 className="display mt-2 text-[clamp(2rem,5vw,3.8rem)] text-ink md:mt-3">
              {title}
            </h1>
          </div>
          {intro && (
            <div className="max-w-md text-[13px] leading-relaxed text-ink/65 md:text-sm md:leading-[1.8]">{intro}</div>
          )}
        </div>
        {children}
      </div>
    </section>
  );
}
