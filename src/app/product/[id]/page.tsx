import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { Breadcrumbs } from "@/components/page-header";
import { ProductDetail } from "@/components/product-detail";
import { ProductRow } from "@/components/product-row";
import { RecentlyViewed, TrackView } from "@/components/recently-viewed";
import {
  formatPrice,
  getProduct,
  productCopy,
  shopHref,
  shopProducts,
  type ShopFilter,
} from "@/lib/shop";

export function generateStaticParams() {
  return shopProducts.map((p) => ({ id: p.id }));
}

export async function generateMetadata({
  params,
}: PageProps<"/product/[id]">): Promise<Metadata> {
  const { id } = await params;
  const product = getProduct(id);
  if (!product) return {};
  return {
    title: product.name,
    description: productCopy(product).description,
    alternates: { canonical: `/product/${product.id}` },
    // Preview images come from ./opengraph-image.tsx and ./twitter-image.tsx.
    openGraph: {
      type: "website",
      siteName: "Hoorayeen",
      url: `/product/${product.id}`,
      title: `${product.name} · ${formatPrice(product.price)}`,
      description: productCopy(product).description,
    },
    twitter: {
      card: "summary_large_image",
      title: `${product.name} · ${formatPrice(product.price)}`,
      description: productCopy(product).description,
    },
  };
}

export default function ProductPage({ params }: PageProps<"/product/[id]">) {
  return (
    <Suspense fallback={<div className="container-luxe h-[80vh] py-8" aria-busy="true" />}>
      <ProductContent params={params} />
    </Suspense>
  );
}

async function ProductContent({
  params,
}: {
  params: PageProps<"/product/[id]">["params"];
}) {
  const { id } = await params;
  const product = getProduct(id);
  if (!product) notFound();

  const sameCategory = shopProducts.filter(
    (p) => p.category === product.category && p.id !== product.id,
  );
  const others = shopProducts.filter(
    (p) => p.category !== product.category,
  );
  const related = [...sameCategory, ...others].slice(0, 4);

  return (
    <>
      <section className="py-6 md:py-8">
        <div className="container-luxe">
          <Breadcrumbs
            items={[
              { label: "Home", href: "/" },
              { label: "Shop", href: "/shop" },
              {
                label: product.category,
                href: shopHref(product.category as ShopFilter),
              },
              { label: product.name },
            ]}
          />
          <div className="mt-6">
            <ProductDetail product={product} />
          </div>
        </div>
      </section>

      <TrackView id={product.id} />
      <ProductRow
        id="related"
        tone="cream"
        eyebrow="You may also like"
        title={
          <>
            Related <em className="italic text-wine">products.</em>
          </>
        }
        products={related}
        viewAll={{
          filter: product.category as ShopFilter,
          label: `More ${product.category.toLowerCase()}`,
        }}
      />
      <RecentlyViewed excludeId={product.id} />
    </>
  );
}
