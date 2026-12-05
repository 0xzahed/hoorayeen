import type { Metadata } from "next";
import { Clock, MapPin, MessageCircle } from "lucide-react";
import { ContactCta } from "@/components/contact-cta";
import { FacebookIcon, InstagramIcon } from "@/components/icons";
import { PageHeader } from "@/components/page-header";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact",
  description: "Get in touch with Hoorayeen on Messenger, Facebook or Instagram.",
  alternates: { canonical: "/contact" },
};

const channels = [
  { icon: MessageCircle, label: "Messenger", value: "Chat with us", href: site.messenger },
  { icon: FacebookIcon, label: "Facebook", value: "Hoorayeen", href: site.facebook },
  { icon: InstagramIcon, label: "Instagram", value: "@hoorayeen_", href: site.instagram },
];

export default function ContactPage() {
  return (
    <>
      <PageHeader
        crumbs={[{ label: "Home", href: "/" }, { label: "Contact" }]}
        eyebrow="We're here to help"
        title={
          <>
            Contact <em className="italic text-wine">us.</em>
          </>
        }
        intro="Questions about sizing, a custom piece, a gift box or your order — message us and we'll reply as soon as we can."
      />
      <section className="py-10 md:py-14">
        <div className="container-luxe grid gap-4 sm:grid-cols-3">
          {channels.map(({ icon: Icon, label, value, href }) => (
            <a
              key={label}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              className="group rounded-lg border border-ink/10 bg-ivory p-6 transition-colors hover:border-wine"
            >
              <Icon className="size-6 text-wine" />
              <p className="mt-4 text-[10px] uppercase tracking-[0.12em] text-muted">{label}</p>
              <p className="mt-1 font-display text-2xl text-ink group-hover:text-wine">{value}</p>
            </a>
          ))}
        </div>
        <div className="container-luxe mt-6 flex flex-wrap gap-x-8 gap-y-2 text-[13px] text-ink/70">
          <p className="flex items-center gap-2">
            <MapPin className="size-4 text-wine" /> {site.location}
          </p>
          <p className="flex items-center gap-2">
            <Clock className="size-4 text-wine" /> Online orders, any time
          </p>
        </div>
      </section>
      <ContactCta />
    </>
  );
}
