import { Categories } from "@/components/categories";
import { DeliveryBanner } from "@/components/delivery-banner";
import { FlashSale } from "@/components/flash-sale";
import { Hero } from "@/components/hero";
import { InstaGrid } from "@/components/insta-grid";
import { ProductRow } from "@/components/product-row";
import { ProductTabs } from "@/components/product-tabs";
import { PromoBanners } from "@/components/promo-banners";
import { RecentlyViewed } from "@/components/recently-viewed";
import { Reviews } from "@/components/reviews";
import { UspStrip } from "@/components/usp-strip";
import { shopProducts } from "@/lib/shop";

const byId = (ids: string[]) =>
  ids.map((id) => shopProducts.find((p) => p.id === id)!);

export default function Home() {
  return (
    <>
      <Hero />
      <UspStrip />
      <Categories />
      <FlashSale />
      <ProductTabs />
      <PromoBanners />
      <DeliveryBanner />
      <ProductRow
        id="kaftans"
        eyebrow="Printed kaftans"
        title={
          <>
            Prints to <em className="italic text-wine">live in.</em>
          </>
        }
        products={byId(["cherry-blossom", "rose-patchwork", "pink-petal", "autumn-leaf"])}
        viewAll={{ filter: "Printed kaftan", label: "View all" }}
      />
      <ProductRow
        id="checks"
        tone="cream"
        eyebrow="Everyday checks"
        title={
          <>
            Quietly <em className="italic text-wine">classic.</em>
          </>
        }
        products={byId(["navy-check", "sand-check", "sage-check", "lilac-check"])}
        viewAll={{ filter: "Checks", label: "View all" }}
      />
      <RecentlyViewed />
      <Reviews />
      <InstaGrid />
    </>
  );
}
