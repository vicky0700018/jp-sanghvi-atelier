import { createFileRoute } from "@tanstack/react-router";
import { MapPin, Phone } from "lucide-react";
import { useEffect, useState } from "react";

import { EnquiryForm } from "@/components/site/EnquiryForm";
import { InstagramIcon, WhatsAppIcon } from "@/components/site/icons";
import { PageHero } from "@/components/site/PageHero";
import { Button } from "@/components/ui/button";
import { displayPhone, telHref, whatsappHref } from "@/lib/rules";
import { useStore } from "@/lib/store";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact Us — JP Sanghvi" },
      { name: "description", content: "Call, WhatsApp or visit JP Sanghvi in Ichalkaranji, Maharashtra for retail and wholesale textile enquiries." },
      { property: "og:title", content: "Contact Us — JP Sanghvi" },
      { property: "og:description", content: "Call, WhatsApp or visit JP Sanghvi in Ichalkaranji, Maharashtra for retail and wholesale textile enquiries." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Page,
});

function Page() {
  const { settings } = useStore();
  const [showMap, setShowMap] = useState(false);

  useEffect(() => {
    const id = window.setTimeout(() => setShowMap(true), 80);
    return () => window.clearTimeout(id);
  }, []);

  return (
    <>
      <PageHero eyebrow="Get in Touch" title="Contact Us" intro="Retail or wholesale, we would be glad to help you find the right fabric." image="/images/hero-showroom.jpg" crumb="Contact Us" />
      <section className="container-x grid grid-cols-1 gap-10 py-14 pb-24 lg:grid-cols-[minmax(0,1fr)_1.2fr] md:py-20">
        <div className="min-w-0">
          <h2 className="text-4xl font-medium text-primary">Visit Our Showroom</h2>
          <ul className="mt-6 space-y-5 text-sm">
            <li className="flex gap-3"><MapPin className="mt-0.5 size-5 shrink-0 text-gold-deep" /><span>{settings.address}</span></li>
            <li className="flex gap-3"><Phone className="mt-0.5 size-5 shrink-0 text-gold-deep" /><a href={telHref(settings.phone)} className="hover:text-secondary">{displayPhone(settings.phone)}</a></li>
          </ul>
          <div className="mt-7 grid gap-3 sm:grid-cols-3 lg:grid-cols-1 xl:grid-cols-3">
            <Button asChild size="xl" variant="gold"><a href={telHref(settings.phone)}><Phone /> Call Now</a></Button>
            <Button asChild size="xl"><a href={whatsappHref(settings.phone)} target="_blank" rel="noopener noreferrer"><WhatsAppIcon className="size-4" /> WhatsApp</a></Button>
            <Button asChild size="xl" variant="outline"><a href={settings.instagram} target="_blank" rel="noopener noreferrer"><InstagramIcon className="size-4" /> Instagram</a></Button>
          </div>
          {showMap ? (
            <iframe title="Map to JP Sanghvi" loading="lazy" className="mt-8 h-64 w-full rounded-lg border" src={`https://www.google.com/maps?q=${encodeURIComponent(settings.address)}&output=embed`} />
          ) : (
            <div className="mt-8 grid h-64 w-full place-items-center rounded-lg border bg-muted/40 text-xs text-muted-foreground">Loading showroom map…</div>
          )}
        </div>
        <div className="min-w-0 rounded-lg border bg-card p-5 sm:p-8">
          <p className="eyebrow">Send an Enquiry</p>
          <h2 className="mb-6 mt-2 text-3xl font-medium text-primary">How can we help?</h2>
          <EnquiryForm target={null} defaultSubject="General Enquiry" idPrefix="contact" />
        </div>
      </section>
    </>
  );
}
