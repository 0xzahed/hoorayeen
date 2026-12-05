import { Collection } from "@/components/collection";
import { Community } from "@/components/community";
import { ContactCta } from "@/components/contact-cta";
import { Customise } from "@/components/customise";
import { Gifting } from "@/components/gifting";
import { Hero } from "@/components/hero";
import { Marquee } from "@/components/marquee";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { Story } from "@/components/story";

export default function Home() {
  return (
    <>
      <a href="#main" className="skip-link">
        Skip to content
      </a>
      <SiteHeader />
      <main id="main" className="flex-1">
        <Hero />
        <Marquee />
        <Collection />
        <Story />
        <Customise />
        <Gifting />
        <Community />
        <ContactCta />
      </main>
      <SiteFooter />
    </>
  );
}
