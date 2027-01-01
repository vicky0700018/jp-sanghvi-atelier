import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, BadgeCheck, Gem, Layers, Quote, Scissors, Store, Truck } from "lucide-react";

import { InstagramIcon } from "@/components/site/icons";
import { SectionHeading } from "@/components/site/PageHero";
import { ProductCard } from "@/components/site/ProductCard";
import { SmartImage } from "@/components/site/SmartImage";
import { Button } from "@/components/ui/button";
import { SECTION_PATH } from "@/lib/data";
import { useStore } from "@/lib/store";
import { cn } from "@/lib/utils";

const title = "JP Sanghvi — Premium Fabrics, Textiles & Fashion in Ichalkaranji";
const description =
  "Discover premium fabrics, sophisticated fashion and timeless textile collections at JP Sanghvi. Wholesale and retail supply across India.";

// No og:image here: hosting supplies the share preview for the home page.
export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const WHY = [
  { icon: Gem, title: "Premium Quality Fabrics", text: "Hand-picked cottons, linens and suitings chosen for feel, fall and finish." },
  { icon: BadgeCheck, title: "Trusted Textile Brands", text: "Genuine fabrics from India's most respected mills and labels." },
  { icon: Store, title: "Wholesale & Retail Availability", text: "A single metre or a full bale — the same care for every order." },
  { icon: Scissors, title: "Custom Tailoring Services", text: "Master tailors who turn your chosen fabric into a perfect fit." },
  { icon: Truck, title: "Pan-India Supply", text: "Reliable dispatch to retailers and businesses across the country." },
  { icon: Layers, title: "Wide Variety of Collections", text: "Fabrics, ready-made garments, home linen and accessories under one roof." },
];

const GALLERY = ["womens-ethnic", "ethnic-fabric", "mens-kurta", "digital-print", "fabric-display", "womens-fashion"];

function Index() {
  const { home, products, brands, settings, openEnquiry } = useStore();
  const show = home.sections;
  const cats = home.featuredCategories.filter((c) => c.visible);
  const featured = products.filter((p) => p.featured);
  const best = (featured.length > 0 ? featured : products.filter((p) => p.bestseller)).slice(0, 8);
  const featuredBrands = brands.filter((b) => b.featured);

  return (
    <>
      {/* Hero */}
      <section className="relative isolate flex min-h-[78svh] items-center overflow-hidden bg-primary-deep text-ivory md:min-h-[640px]">
        <SmartImage src={home.heroImage} alt="Inside the JP Sanghvi textile showroom" eager className="absolute inset-0 -z-10 size-full animate-slow-zoom" />
        <div className="absolute inset-0 -z-10 bg-linear-to-r from-primary-deep via-primary-deep/75 to-primary-deep/10" />
        <div className="absolute inset-x-0 bottom-0 -z-10 h-40 bg-linear-to-t from-primary-deep/80 to-transparent" />
        <div className="container-x py-20">
          <div className="max-w-2xl">
            <p className="animate-fade-up text-[0.72rem] font-medium uppercase tracking-[0.32em] text-gold">Wholesale &amp; Retail · Ichalkaranji</p>
            <h1 className="mt-5 animate-fade-up text-[2.75rem] font-medium leading-[1.02] [animation-delay:120ms] sm:text-6xl lg:text-7xl">{home.heroHeading}</h1>
            <p className="mt-6 max-w-xl animate-fade-up text-base leading-relaxed text-ivory/80 [animation-delay:240ms] md:text-lg">{home.heroSub}</p>
            <div className="mt-9 flex animate-fade-up flex-col gap-3 [animation-delay:360ms] sm:flex-row">
              <Button asChild variant="gold" size="xl">
                <a
                  href="#collections"
                  onClick={(e) => {
                    e.preventDefault();
                    document.getElementById("collections")?.scrollIntoView({ behavior: "smooth" });
                  }}
                >
                  Explore Collection <ArrowRight />
                </a>
              </Button>
              <Button asChild variant="outline-light" size="xl">
                <Link to="/fabrics">Shop Now</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Featured categories */}
      {show.categories && cats.length > 0 ? (
        <section id="collections" className="container-x scroll-mt-40 py-16 md:py-24">
          <SectionHeading eyebrow="Shop by Category" title="Featured Categories" text="From everyday cottons to occasion weaves — explore the collections our customers return for." />
          <div className="mt-10 grid auto-rows-[190px] grid-cols-2 gap-3 sm:auto-rows-[240px] md:gap-4 lg:grid-cols-4">
            {cats.map((c, i) => (
              <Link
                key={c.id}
                to={SECTION_PATH[c.section]}
                search={c.type ? { type: c.type } : {}}
                className={cn("group relative isolate overflow-hidden rounded-lg bg-primary-deep", i === 0 && "col-span-2 lg:row-span-2")}
              >
                <SmartImage src={c.image} alt={c.title} className="absolute inset-0 -z-10 size-full transition-transform duration-700 ease-out group-hover:scale-105" />
                <div className="absolute inset-0 -z-10 bg-linear-to-t from-primary-deep/90 via-primary-deep/20 to-transparent transition-opacity group-hover:opacity-90" />
                <div className="flex h-full flex-col justify-end p-4 text-ivory md:p-6">
                  <h3 className={cn("font-medium leading-tight", i === 0 ? "text-3xl md:text-4xl" : "text-xl md:text-2xl")}>{c.title}</h3>
                  <span className="mt-1 inline-flex items-center gap-1.5 text-[11px] uppercase tracking-[0.2em] text-gold">
                    Explore <ArrowRight className="size-3.5 transition-transform group-hover:translate-x-1" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </section>
      ) : null}

      {/* Brands */}
      {show.brands && featuredBrands.length > 0 ? (
        <section className="border-y bg-card py-14 md:py-20">
          <div className="container-x">
            <SectionHeading center eyebrow="Trusted Names" title="Featured Brands" />
            <ul className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
              {featuredBrands.map((b) => (
                <li key={b.id} className="group flex h-24 flex-col items-center justify-center rounded-lg border bg-background px-3 text-center transition-all duration-300 hover:-translate-y-0.5 hover:border-gold hover:shadow-soft">
                  <span className="font-display text-2xl font-semibold tracking-wide text-primary transition-colors group-hover:text-secondary">{b.name}</span>
                  <span className="mt-1 h-px w-8 bg-gold" />
                </li>
              ))}
            </ul>
            <p className="mt-6 text-center text-xs text-muted-foreground">Brand names are shown as text and belong to their respective owners.</p>
          </div>
        </section>
      ) : null}

      {/* Best sellers */}
      {show.bestsellers && best.length > 0 ? (
        <section className="container-x py-16 md:py-24">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <SectionHeading eyebrow="Customer Favourites" title="Best Selling Products" />
            <Button asChild variant="outline">
              <Link to="/fabrics" search={{ tag: "best" }}>
                View all best sellers <ArrowRight />
              </Link>
            </Button>
          </div>
          <div className="mt-10 grid grid-cols-1 gap-5 min-[480px]:grid-cols-2 lg:grid-cols-4">
            {best.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </section>
      ) : null}

      {/* Why choose */}
      {show.why ? (
        <section className="bg-primary text-ivory">
          <div className="container-x py-16 md:py-24">
            <div className="max-w-2xl">
              <p className="text-[0.72rem] font-medium uppercase tracking-[0.28em] text-gold">The JP Sanghvi Promise</p>
              <h2 className="mt-3 text-4xl font-medium md:text-5xl">Why Choose {settings.siteName}</h2>
            </div>
            <div className="mt-10 grid gap-px overflow-hidden rounded-lg bg-ivory/15 sm:grid-cols-2 lg:grid-cols-3">
              {WHY.map((w) => (
                <div key={w.title} className="group bg-primary p-7 transition-colors duration-300 hover:bg-secondary md:p-9">
                  <w.icon className="size-8 text-gold transition-transform duration-300 group-hover:-translate-y-1" strokeWidth={1.4} />
                  <h3 className="mt-5 text-2xl font-medium">{w.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-ivory/70">{w.text}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      ) : null}

      {/* Promo */}
      {show.promo ? (
        <section className="container-x py-16 md:py-24">
          <div className="grid overflow-hidden rounded-lg border bg-card shadow-soft md:grid-cols-2">
            <SmartImage src={home.promo.image} alt={home.promo.heading} className="aspect-[4/3] size-full md:aspect-auto md:min-h-[420px]" />
            <div className="flex flex-col justify-center p-8 md:p-14">
              <p className="eyebrow">{home.promo.eyebrow}</p>
              <h2 className="mt-3 text-4xl font-medium leading-tight text-primary md:text-5xl">{home.promo.heading}</h2>
              <p className="mt-4 text-sm leading-relaxed text-muted-foreground md:text-base">{home.promo.text}</p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Button asChild size="xl">
                  <Link to="/contact">Book a Fitting</Link>
                </Button>
                <Button asChild size="xl" variant="outline">
                  <Link to="/about">Our Story</Link>
                </Button>
              </div>
            </div>
          </div>
        </section>
      ) : null}

      {/* Wholesale */}
      {show.wholesale ? (
        <section className="relative isolate overflow-hidden bg-primary-deep text-ivory">
          <SmartImage src={home.wholesale.image} alt="" className="absolute inset-0 -z-10 size-full opacity-40" />
          <div className="absolute inset-0 -z-10 bg-linear-to-r from-primary-deep via-primary-deep/85 to-primary-deep/40" />
          <div className="container-x flex flex-col items-start gap-8 py-16 md:flex-row md:items-center md:justify-between md:py-24">
            <div className="max-w-2xl">
              <p className="text-[0.72rem] font-medium uppercase tracking-[0.28em] text-gold">Wholesale &amp; Business</p>
              <h2 className="mt-3 text-4xl font-medium leading-tight md:text-6xl">{home.wholesale.heading}</h2>
              <p className="mt-4 text-base leading-relaxed text-ivory/75">{home.wholesale.text}</p>
            </div>
            <Button variant="gold" size="xl" className="w-full shrink-0 sm:w-auto" onClick={() => openEnquiry()}>
              Send Wholesale Enquiry <ArrowRight />
            </Button>
          </div>
        </section>
      ) : null}

      {/* Instagram */}
      {show.instagram ? (
        <section className="container-x py-16 md:py-24">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <SectionHeading eyebrow="@jpsanghvi_" title="Follow Our Instagram" text="New arrivals, styling ideas and a look inside the showroom." />
            <Button asChild>
              <a href={settings.instagram} target="_blank" rel="noopener noreferrer">
                <InstagramIcon /> Follow Us
              </a>
            </Button>
          </div>
          <div className="mt-10 grid grid-cols-2 gap-2 sm:grid-cols-3 md:gap-3 lg:grid-cols-6">
            {GALLERY.map((g) => (
              <a key={g} href={settings.instagram} target="_blank" rel="noopener noreferrer" aria-label="Open JP Sanghvi on Instagram" className="group relative aspect-square overflow-hidden rounded-lg bg-muted">
                <SmartImage src={`/images/${g}.jpg`} alt="" className="size-full transition-transform duration-700 group-hover:scale-110" />
                <span className="absolute inset-0 grid place-items-center bg-primary-deep/55 text-ivory opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                  <InstagramIcon className="size-7" />
                </span>
              </a>
            ))}
          </div>
        </section>
      ) : null}

      {/* Testimonials */}
      {show.testimonials && home.testimonials.length > 0 ? (
        <section className="border-t bg-card py-16 md:py-24">
          <div className="container-x">
            <SectionHeading center eyebrow="Kind Words" title="What Customers Say" />
            <div className="mt-10 grid gap-5 md:grid-cols-3">
              {home.testimonials.map((t) => (
                <figure key={t.id} className="flex flex-col rounded-lg border bg-background p-7 transition-shadow duration-300 hover:shadow-elegant">
                  <Quote className="size-7 text-gold" />
                  <blockquote className="mt-4 flex-1 font-display text-xl leading-relaxed text-foreground">“{t.text}”</blockquote>
                  <figcaption className="mt-6 border-t pt-4">
                    <span className="block text-sm font-medium text-primary">{t.name}</span>
                    <span className="block text-xs text-muted-foreground">{t.role}</span>
                  </figcaption>
                </figure>
              ))}
            </div>
            <p className="mt-6 text-center text-xs text-muted-foreground">Sample testimonials shown for demonstration — not verified customer reviews.</p>
          </div>
        </section>
      ) : null}
    </>
  );
}
