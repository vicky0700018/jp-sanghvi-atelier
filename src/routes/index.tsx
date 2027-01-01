import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowRight,
  BadgeCheck,
  ChevronLeft,
  ChevronRight,
  Gem,
  Layers,
  Quote,
  Scissors,
  Sparkles,
  Store,
  Truck,
} from "lucide-react";
import { useEffect, useRef, useState } from "react";

import { InstagramIcon } from "@/components/site/icons";
import { ProductCard } from "@/components/site/ProductCard";
import { SmartImage } from "@/components/site/SmartImage";
import { Button } from "@/components/ui/button";
import { SECTION_PATH } from "@/lib/data";
import { useStore } from "@/lib/store";

const title = "JP Sanghvi — Men's Fashion, Premium Fabrics & Textiles in Ichalkaranji";
const description =
  "Discover premium fabrics, men's ready-made wear, custom tailoring, home linen and accessories at JP Sanghvi. Wholesale and retail supply across India.";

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
  { icon: Gem, title: "Premium Quality Fabrics", text: "Hand-picked Giza cottons, linens and suitings." },
  { icon: BadgeCheck, title: "Trusted Textile Brands", text: "Genuine fabrics from India's respected mills." },
  { icon: Store, title: "Wholesale & Retail", text: "A single metre or a full bale with equal care." },
  { icon: Scissors, title: "Custom Tailoring", text: "Master tailors crafting garments to your fit." },
  { icon: Truck, title: "Pan-India Supply", text: "Reliable dispatch to retailers across India." },
  { icon: Layers, title: "Curated Men's Range", text: "Fabrics, kurtas, shirts, linen and grooming." },
];

const GALLERY = ["suiting", "mens-kurta", "giza-cotton", "pure-linen", "formal-shirt", "fabric-display"];

function SectionHeader({
  eyebrow,
  title,
  text,
  action,
  center = false,
}: {
  eyebrow: string;
  title: string;
  text?: string;
  action?: { to: "/fabrics" | "/mens-collection" | "/home-accessories"; label: string; search?: Record<string, string> };
  center?: boolean;
}) {
  return (
    <div className={center ? "mx-auto max-w-2xl text-center" : "flex flex-wrap items-end justify-between gap-4"}>
      <div className={center ? undefined : "max-w-2xl"}>
        <p className="text-[11px] font-semibold uppercase tracking-[0.26em] text-gold-deep">{eyebrow}</p>
        <h2 className="mt-2 font-display text-3xl font-medium leading-tight text-primary sm:text-4xl md:text-5xl">{title}</h2>
        {text ? <p className="mt-2 text-sm text-muted-foreground sm:text-base">{text}</p> : null}
      </div>
      {action && !center ? (
        <Link
          to={action.to}
          search={action.search ?? {}}
          className="inline-flex items-center gap-1.5 text-sm font-medium text-secondary transition-colors hover:text-gold-deep"
        >
          {action.label} <ArrowRight className="size-4" />
        </Link>
      ) : null}
    </div>
  );
}

function Index() {
  const { home, products, brands, settings, openEnquiry } = useStore();
  const show = home.sections;
  const cats = home.featuredCategories.filter((c) => c.visible);
  const featured = products.filter((p) => p.featured);
  const best = (featured.length > 0 ? featured : products.filter((p) => p.bestseller)).slice(0, 4);
  const newArrivals = products.filter((p) => p.isNew).slice(0, 4);
  const mensItems = products.filter((p) => p.section === "mens").slice(0, 4);
  const featuredBrands = brands.filter((b) => b.featured);

  const [slide, setSlide] = useState(0);
  const catTrackRef = useRef<HTMLDivElement>(null);

  const slides = [
    {
      eyebrow: "Wholesale & Retail · Ichalkaranji",
      heading: home.heroHeading,
      sub: home.heroSub,
      image: home.heroImage,
      primaryLabel: "Explore Collection",
      primaryAction: "scroll" as const,
      secondaryLabel: "Shop Now",
      secondaryTo: "/fabrics" as const,
    },
    {
      eyebrow: "Exclusively For Men",
      heading: "Ready-Made Kurtas, Shirts & Fine Suiting",
      sub: "Tailored silhouettes, Giza cotton formal shirts, pure linen casuals and festive men's kurtas under one roof.",
      image: "/images/mens-kurta.jpg",
      primaryLabel: "Men's Collection",
      primaryAction: "/mens-collection" as const,
      secondaryLabel: "Browse Suitings",
      secondaryTo: "/fabrics" as const,
    },
    {
      eyebrow: "Pan-India B2B & Retail",
      heading: "Direct Mill Textiles & Pure Cotton Home Linen",
      sub: "Reliable bulk fabric supplies from Raymond, Linen Club, Arvind, Luthai and Reid & Taylor across India.",
      image: "/images/textile-rolls.jpg",
      primaryLabel: "Shop Fabrics",
      primaryAction: "/fabrics" as const,
      secondaryLabel: "Home Linen",
      secondaryTo: "/home-accessories" as const,
    },
  ];

  useEffect(() => {
    const timer = window.setInterval(() => setSlide((s) => (s + 1) % slides.length), 6000);
    return () => window.clearInterval(timer);
  }, [slides.length]);

  const currentSlide = slides[slide] ?? slides[0]!;
  const scrollCategories = (dir: -1 | 1) => {
    const el = catTrackRef.current;
    if (!el) return;
    el.scrollBy({ left: dir * 320, behavior: "smooth" });
  };

  return (
    <>
      {/* Hero Carousel Banner */}
      <section className="relative isolate flex min-h-[500px] items-center overflow-hidden bg-primary-deep text-ivory sm:min-h-[560px] lg:min-h-[600px]">
        <SmartImage
          key={currentSlide.image}
          src={currentSlide.image}
          alt={currentSlide.heading}
          eager
          className="absolute inset-0 -z-10 size-full animate-slow-zoom"
        />
        <div className="absolute inset-0 -z-10 bg-linear-to-r from-primary-deep via-primary-deep/80 to-primary-deep/20" />
        <div className="absolute inset-x-0 bottom-0 -z-10 h-32 bg-linear-to-t from-primary-deep/85 to-transparent" />

        <div className="container-x py-14 sm:py-20 md:px-16">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-gold/40 bg-primary-deep/60 px-3.5 py-1 text-[11px] font-medium uppercase tracking-[0.22em] text-gold backdrop-blur-xs">
              <Sparkles className="size-3" /> {currentSlide.eyebrow}
            </span>
            <h1 className="mt-4 font-display text-4xl font-medium leading-[1.04] sm:text-5xl lg:text-6xl">
              {currentSlide.heading}
            </h1>
            <p className="mt-4 max-w-xl text-sm leading-relaxed text-ivory/85 sm:text-base lg:text-lg">
              {currentSlide.sub}
            </p>

            <div className="mt-5 flex flex-wrap gap-x-5 gap-y-2 text-xs text-ivory/80">
              <span className="inline-flex items-center gap-1.5">
                <BadgeCheck className="size-3.5 text-gold" /> Authentic Branded Mills
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Scissors className="size-3.5 text-gold" /> Custom Men's Tailoring
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Truck className="size-3.5 text-gold" /> Pan-India Supply
              </span>
            </div>

            <div className="mt-7 flex flex-col gap-3 sm:flex-row">
              {currentSlide.primaryAction === "scroll" ? (
                <Button asChild variant="gold" size="xl" className="rounded-full">
                  <a
                    href="#collections"
                    onClick={(e) => {
                      e.preventDefault();
                      document.getElementById("collections")?.scrollIntoView({ behavior: "smooth" });
                    }}
                  >
                    {currentSlide.primaryLabel} <ArrowRight />
                  </a>
                </Button>
              ) : (
                <Button asChild variant="gold" size="xl" className="rounded-full">
                  <Link to={currentSlide.primaryAction}>
                    {currentSlide.primaryLabel} <ArrowRight />
                  </Link>
                </Button>
              )}
              <Button asChild variant="outline-light" size="xl" className="rounded-full">
                <Link to={currentSlide.secondaryTo}>{currentSlide.secondaryLabel}</Link>
              </Button>
            </div>
          </div>
        </div>

        {/* Hero Controls */}
        <button
          type="button"
          aria-label="Previous slide"
          onClick={() => setSlide((s) => (s - 1 + slides.length) % slides.length)}
          className="absolute left-3 top-1/2 hidden size-10 -translate-y-1/2 place-items-center rounded-full border border-ivory/30 bg-primary-deep/60 text-ivory backdrop-blur-xs transition-colors hover:border-gold hover:text-gold md:grid"
        >
          <ChevronLeft className="size-5" />
        </button>
        <button
          type="button"
          aria-label="Next slide"
          onClick={() => setSlide((s) => (s + 1) % slides.length)}
          className="absolute right-3 top-1/2 hidden size-10 -translate-y-1/2 place-items-center rounded-full border border-ivory/30 bg-primary-deep/60 text-ivory backdrop-blur-xs transition-colors hover:border-gold hover:text-gold md:grid"
        >
          <ChevronRight className="size-5" />
        </button>
        <div className="absolute bottom-5 left-1/2 flex -translate-x-1/2 items-center gap-2">
          {slides.map((s, idx) => (
            <button
              key={s.eyebrow}
              type="button"
              aria-label={`Slide ${idx + 1}`}
              onClick={() => setSlide(idx)}
              className={`h-2 rounded-full transition-all ${idx === slide ? "w-7 bg-gold" : "w-2 bg-ivory/45 hover:bg-ivory/75"}`}
            />
          ))}
        </div>
      </section>

      {/* Shop by Category Carousel */}
      {show.categories && cats.length > 0 ? (
        <section id="collections" className="container-x scroll-mt-28 py-12 md:py-16">
          <div className="flex items-end justify-between gap-4">
            <SectionHeader
              eyebrow="The JP Sanghvi Collections"
              title="Shop by Category"
              text="Browse our signature fabrics, men's wear and home linen collections."
            />
            <div className="hidden shrink-0 items-center gap-2 sm:flex">
              <button
                type="button"
                aria-label="Scroll categories left"
                onClick={() => scrollCategories(-1)}
                className="grid size-10 place-items-center rounded-full border bg-card text-primary shadow-xs transition-colors hover:border-gold"
              >
                <ChevronLeft className="size-5" />
              </button>
              <button
                type="button"
                aria-label="Scroll categories right"
                onClick={() => scrollCategories(1)}
                className="grid size-10 place-items-center rounded-full border bg-card text-primary shadow-xs transition-colors hover:border-gold"
              >
                <ChevronRight className="size-5" />
              </button>
            </div>
          </div>

          <div
            ref={catTrackRef}
            className="no-scrollbar mt-7 flex snap-x snap-mandatory gap-3.5 overflow-x-auto pb-2 sm:gap-4"
          >
            {cats.map((c) => (
              <Link
                key={c.id}
                to={SECTION_PATH[c.section]}
                search={c.type ? { type: c.type } : {}}
                className="group relative isolate aspect-[3/4] w-[162px] shrink-0 snap-start overflow-hidden rounded-2xl bg-primary-deep shadow-soft sm:w-[215px] lg:w-[240px]"
              >
                <SmartImage
                  src={c.image}
                  alt={c.title}
                  className="absolute inset-0 -z-10 size-full transition-transform duration-700 ease-out group-hover:scale-105"
                />
                <div className="absolute inset-0 -z-10 bg-linear-to-t from-primary-deep/90 via-primary-deep/20 to-transparent" />
                <div className="flex h-full flex-col justify-end p-4 text-ivory">
                  <h3 className="font-display text-xl font-medium leading-tight sm:text-2xl">{c.title}</h3>
                  <span className="mt-1 inline-flex items-center gap-1 text-[11px] font-medium uppercase tracking-[0.16em] text-gold">
                    Explore <ArrowRight className="size-3 transition-transform group-hover:translate-x-1" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </section>
      ) : null}

      {/* Best Selling Products */}
      {show.bestsellers && best.length > 0 ? (
        <section className="border-t border-border/50 bg-linear-to-b from-amber-50/45 to-transparent py-12 md:py-16">
          <div className="container-x">
            <SectionHeader
              eyebrow="Most Loved"
              title="Best Selling Products"
              text="Our highest-rated Giza cottons, linens, men's kurtas and suiting lengths."
              action={{ to: "/fabrics", label: "View More", search: { tag: "best" } }}
            />
            <div className="mt-7 grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4">
              {best.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          </div>
        </section>
      ) : null}

      {/* New Arrivals */}
      {newArrivals.length > 0 ? (
        <section className="border-t border-border/50 py-12 md:py-16">
          <div className="container-x">
            <SectionHeader
              eyebrow="Fresh Off The Loom"
              title="New Arrivals"
              text="Discover the latest weaves and seasonal men's styles just added to the showroom."
              action={{ to: "/fabrics", label: "View More", search: { tag: "new" } }}
            />
            <div className="mt-7 grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4">
              {newArrivals.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          </div>
        </section>
      ) : null}

      {/* Men's Collection Highlight */}
      {mensItems.length > 0 ? (
        <section className="border-t border-border/50 bg-linear-to-b from-slate-100/60 to-transparent py-12 md:py-16">
          <div className="container-x">
            <SectionHeader
              eyebrow="For Him"
              title="Men's Collection"
              text="Ready-made festive kurtas, formal shirts, linen casuals and signature suit packs."
              action={{ to: "/mens-collection", label: "View All Men's" }}
            />
            <div className="mt-7 grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4">
              {mensItems.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          </div>
        </section>
      ) : null}

      {/* Featured Brands */}
      {show.brands && featuredBrands.length > 0 ? (
        <section className="border-y border-border/60 bg-card py-12 md:py-16">
          <div className="container-x">
            <SectionHeader
              center
              eyebrow="Trusted Mills & Labels"
              title="Featured Brands"
              text="Authorised retail and wholesale showcase of India's leading textile houses."
            />
            <ul className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
              {featuredBrands.map((b) => (
                <li
                  key={b.id}
                  className="group flex h-24 flex-col items-center justify-center rounded-xl border border-border/70 bg-background px-3 text-center transition-all duration-300 hover:-translate-y-0.5 hover:border-gold hover:shadow-soft"
                >
                  <span className="font-display text-2xl font-semibold tracking-wide text-primary transition-colors group-hover:text-secondary">
                    {b.name}
                  </span>
                  <span className="mt-1.5 h-px w-8 bg-gold" />
                </li>
              ))}
            </ul>
            <p className="mt-5 text-center text-xs text-muted-foreground">Brand names are shown as text and belong to their respective owners.</p>
          </div>
        </section>
      ) : null}

      {/* Editorial Story & Why Choose JP Sanghvi */}
      {show.promo || show.why ? (
        <section className="container-x py-12 md:py-20">
          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-2 lg:gap-12">
            <div className="overflow-hidden rounded-2xl border bg-card shadow-elegant">
              <SmartImage src={home.promo.image} alt={home.promo.heading} className="aspect-[4/3] w-full" />
            </div>
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.26em] text-gold-deep">{home.promo.eyebrow}</p>
              <h2 className="mt-2 font-display text-4xl font-medium leading-tight text-primary md:text-5xl">
                {home.promo.heading}
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-muted-foreground md:text-base">{home.promo.text}</p>

              {show.why ? (
                <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
                  {WHY.map((w) => (
                    <div key={w.title} className="flex items-start gap-3 rounded-xl border border-border/70 bg-card p-3.5">
                      <w.icon className="mt-0.5 size-5 shrink-0 text-gold-deep" strokeWidth={1.6} />
                      <div className="min-w-0">
                        <h3 className="font-sans text-sm font-semibold text-primary">{w.title}</h3>
                        <p className="mt-0.5 text-xs text-muted-foreground">{w.text}</p>
                      </div>
                    </div>
                  ))}
                </div>
              ) : null}

              <div className="mt-7 flex flex-wrap gap-3">
                <Button asChild size="xl" className="rounded-full">
                  <Link to="/about">
                    Discover Our Story <ArrowRight />
                  </Link>
                </Button>
                <Button asChild size="xl" variant="outline" className="rounded-full">
                  <Link to="/contact">Book Tailoring Visit</Link>
                </Button>
              </div>
            </div>
          </div>
        </section>
      ) : null}

      {/* Wholesale Enquiry Banner */}
      {show.wholesale ? (
        <section className="relative isolate overflow-hidden bg-primary-deep text-ivory">
          <SmartImage src={home.wholesale.image} alt="" className="absolute inset-0 -z-10 size-full opacity-35" />
          <div className="absolute inset-0 -z-10 bg-linear-to-r from-primary-deep via-primary-deep/85 to-primary-deep/45" />
          <div className="container-x flex flex-col items-start gap-6 py-14 md:flex-row md:items-center md:justify-between md:py-20">
            <div className="max-w-2xl">
              <p className="text-[11px] font-semibold uppercase tracking-[0.26em] text-gold">Wholesale &amp; Business</p>
              <h2 className="mt-2 font-display text-3xl font-medium leading-tight sm:text-5xl">{home.wholesale.heading}</h2>
              <p className="mt-3 text-sm leading-relaxed text-ivory/80 sm:text-base">{home.wholesale.text}</p>
            </div>
            <Button variant="gold" size="xl" className="w-full shrink-0 rounded-full sm:w-auto" onClick={() => openEnquiry()}>
              Send Wholesale Enquiry <ArrowRight />
            </Button>
          </div>
        </section>
      ) : null}

      {/* Instagram Gallery */}
      {show.instagram ? (
        <section className="container-x py-12 md:py-16">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <SectionHeader eyebrow="@jpsanghvi_" title="Follow Our Showroom" text="New fabric arrivals, men's styling and behind-the-scenes tailoring." />
            <Button asChild className="rounded-full">
              <a href={settings.instagram} target="_blank" rel="noopener noreferrer">
                <InstagramIcon /> Follow Us
              </a>
            </Button>
          </div>
          <div className="mt-7 grid grid-cols-2 gap-2.5 sm:grid-cols-3 md:gap-3.5 lg:grid-cols-6">
            {GALLERY.map((g) => (
              <a
                key={g}
                href={settings.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Open JP Sanghvi on Instagram"
                className="group relative aspect-square overflow-hidden rounded-2xl bg-muted shadow-xs"
              >
                <SmartImage src={`/images/${g}.jpg`} alt="" className="size-full transition-transform duration-700 group-hover:scale-110" />
                <span className="absolute inset-0 grid place-items-center bg-primary-deep/55 text-ivory opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                  <InstagramIcon className="size-7" />
                </span>
              </a>
            ))}
          </div>
        </section>
      ) : null}

      {/* Customer Reviews */}
      {show.testimonials && home.testimonials.length > 0 ? (
        <section className="border-t border-border/50 bg-muted/40 py-12 md:py-16">
          <div className="container-x">
            <SectionHeader center eyebrow="Real Experiences" title="What Customers Say" />
            <div className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-3">
              {home.testimonials.map((t) => {
                const initials = t.name
                  .split(/\s+/)
                  .map((w) => w[0] ?? "")
                  .join("")
                  .slice(0, 2)
                  .toUpperCase();
                return (
                  <figure
                    key={t.id}
                    className="flex flex-col rounded-2xl border border-border/70 bg-card p-6 shadow-xs transition-shadow duration-300 hover:shadow-soft"
                  >
                    <Quote className="size-6 text-gold" />
                    <blockquote className="mt-3 flex-1 font-display text-xl leading-relaxed text-foreground">“{t.text}”</blockquote>
                    <figcaption className="mt-5 flex items-center gap-3 border-t pt-4">
                      <span className="grid size-10 shrink-0 place-items-center rounded-full bg-primary text-xs font-semibold text-gold">
                        {initials}
                      </span>
                      <div className="min-w-0">
                        <span className="block truncate text-sm font-semibold text-primary">{t.name}</span>
                        <span className="block truncate text-xs text-muted-foreground">{t.role}</span>
                      </div>
                    </figcaption>
                  </figure>
                );
              })}
            </div>
            <p className="mt-5 text-center text-xs text-muted-foreground">Sample testimonials shown for demonstration — not verified customer reviews.</p>
          </div>
        </section>
      ) : null}

      {/* Bottom Luxury Gradient CTA */}
      <section className="bg-linear-to-r from-primary-deep via-primary to-secondary py-14 text-center text-ivory md:py-20">
        <div className="container-x max-w-3xl">
          <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-gold">A Fabric For Every Occasion</p>
          <h2 className="mt-3 font-display text-4xl font-medium sm:text-5xl">Discover Your Signature Weave</h2>
          <p className="mx-auto mt-3 max-w-xl text-sm text-ivory/80 sm:text-base">
            Explore our complete range of Giza cottons, pure European linens, men's kurtas, formal shirts and home linen.
          </p>
          <div className="mt-7 flex flex-wrap justify-center gap-3">
            <Button asChild variant="gold" size="xl" className="rounded-full">
              <Link to="/fabrics">
                Browse All Fabrics <ArrowRight />
              </Link>
            </Button>
            <Button asChild variant="outline-light" size="xl" className="rounded-full">
              <Link to="/mens-collection">Explore Men's Collection</Link>
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}
