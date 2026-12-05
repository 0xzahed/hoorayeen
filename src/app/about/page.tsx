import type { Metadata } from "next";
import { Community } from "@/components/community";
import { Customise } from "@/components/customise";
import { Gifting } from "@/components/gifting";
import { PageHeader } from "@/components/page-header";
import { Story } from "@/components/story";

export const metadata: Metadata = {
  title: "About us",
  description:
    "Hoorayeen is a Dhaka-based modest wear label — made-to-measure pieces, keepsake gifting and a 22K+ community.",
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return (
    <>
      <PageHeader
        crumbs={[{ label: "Home", href: "/" }, { label: "About" }]}
        eyebrow="Our story"
        title={
          <>
            Made with care, <em className="italic text-wine">in Dhaka.</em>
          </>
        }
      />
      <Story />
      <Customise />
      <Gifting />
      <Community />
    </>
  );
}
