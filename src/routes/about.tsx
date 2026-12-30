import { createFileRoute, Link } from "@tanstack/react-router";

import { PageHero } from "@/components/site/PageHero";
import { SmartImage } from "@/components/site/SmartImage";
import { Button } from "@/components/ui/button";
import { useStore } from "@/lib/store";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About Us — JP Sanghvi" },
      { name: "description", content: "JP Sanghvi is a wholesale and retail textile, fabrics, ready-made garments and accessories business in Ichalkaranji, Maharashtra." },
      { property: "og:title", content: "About Us — JP Sanghvi" },
      { property: "og:description", content: "JP Sanghvi is a wholesale and retail textile, fabrics, ready-made garments and accessories business in Ichalkaranji, Maharashtra." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Page,
});

function Page() {
  const { settings } = useStore();
  return (
    <>
      <PageHero eyebrow="Our Story" title="About Us" intro="A textile house in the heart of Ichalkaranji, serving families, tailors and retailers alike." image="/images/fabric-display.jpg" crumb="About Us" />
      <section className="container-x grid gap-10 py-16 md:grid-cols-2 md:items-center md:py-24">
        <SmartImage src="/images/tailoring.jpg" alt="A tailor measuring suiting fabric" className="aspect-[4/3] w-full rounded-lg" />
        <div>
          <p className="eyebrow">Wholesale &amp; Retail</p>
          <h2 className="mt-3 text-4xl font-medium text-primary md:text-5xl">Fabric, fashion and fine tailoring under one roof</h2>
          <p className="mt-5 leading-relaxed text-muted-foreground">{settings.description}</p>
          <p className="mt-4 leading-relaxed text-muted-foreground">Visit us at {settings.address}.</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button asChild size="xl"><Link to="/fabrics">Explore Fabrics</Link></Button>
            <Button asChild size="xl" variant="outline"><Link to="/contact">Contact Us</Link></Button>
          </div>
        </div>
      </section>
    </>
  );
}
