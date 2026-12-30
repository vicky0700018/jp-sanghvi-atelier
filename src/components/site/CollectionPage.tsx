import { SlidersHorizontal, X } from "lucide-react";
import { useMemo, useState } from "react";

import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import type { CollectionSearch } from "@/lib/collection-search";
import type { Product, Section } from "@/lib/data";
import { useStore } from "@/lib/store";
import { cn } from "@/lib/utils";

import { PageHero } from "./PageHero";
import { ProductCard } from "./ProductCard";
import { SmartImage } from "./SmartImage";

const PRICES = [
  { id: "u500", label: "Under ₹500", min: 0, max: 500 },
  { id: "500-1000", label: "₹500 – ₹1,000", min: 500, max: 1000 },
  { id: "1000-2000", label: "₹1,000 – ₹2,000", min: 1000, max: 2000 },
  { id: "o2000", label: "Above ₹2,000", min: 2000, max: Infinity },
];
const SORTS = [
  { id: "featured", label: "Featured" },
  { id: "price-asc", label: "Price: Low to High" },
  { id: "price-desc", label: "Price: High to Low" },
  { id: "newest", label: "New Arrivals First" },
  { id: "best", label: "Best Sellers First" },
];
const ALL = "all";

function FilterSelect({ label, value, onChange, options, allLabel }: { label: string; value: string | undefined; onChange: (v: string | undefined) => void; options: { id: string; label: string }[]; allLabel?: string }) {
  return (
    <div className="space-y-1.5">
      <span className="text-[11px] font-medium uppercase tracking-wider text-muted-foreground">{label}</span>
      <Select value={value ?? ALL} onValueChange={(v) => onChange(v === ALL ? undefined : v)}>
        <SelectTrigger aria-label={label} className="h-11 w-full bg-card">
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          {allLabel ? <SelectItem value={ALL}>{allLabel}</SelectItem> : null}
          {options.map((o) => (
            <SelectItem key={o.id} value={o.id}>
              {o.label}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </div>
  );
}

function Grid({ items }: { items: Product[] }) {
  return (
    <div className="grid grid-cols-1 gap-5 min-[480px]:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
      {items.map((p) => (
        <ProductCard key={p.id} product={p} />
      ))}
    </div>
  );
}

export function CollectionPage({
  section,
  eyebrow,
  title,
  intro,
  heroImage,
  typeLabel,
  search,
  setSearch,
}: {
  section: Section;
  eyebrow: string;
  title: string;
  intro: string;
  heroImage: string;
  typeLabel: string;
  search: CollectionSearch;
  setSearch: (patch: Partial<CollectionSearch>) => void;
}) {
  const { products, categories } = useStore();
  const [showFilters, setShowFilters] = useState(false);

  const cats = useMemo(() => categories.filter((c) => c.section === section && c.enabled), [categories, section]);
  const sectionProducts = useMemo(() => {
    const disabled = new Set(categories.filter((c) => !c.enabled).map((c) => c.id));
    return products.filter((p) => p.section === section && !disabled.has(p.category));
  }, [products, categories, section]);
  const brandOptions = useMemo(
    () => [...new Set(sectionProducts.map((p) => p.brand))].sort().map((b) => ({ id: b, label: b })),
    [sectionProducts],
  );

  const filtered = useMemo(() => {
    const range = PRICES.find((r) => r.id === search.price);
    const list = sectionProducts.filter(
      (p) =>
        (!search.type || p.category === search.type) &&
        (!search.brand || p.brand === search.brand) &&
        (!range || (p.price >= range.min && p.price < range.max)) &&
        (!search.stock || (search.stock === "in" ? p.stock > 0 : p.stock <= 0)) &&
        (!search.tag || (search.tag === "new" ? p.isNew : p.bestseller)),
    );
    const flag = (b: boolean) => (b ? 0 : 1);
    const sorters: Record<string, (a: Product, b: Product) => number> = {
      "price-asc": (a, b) => a.price - b.price,
      "price-desc": (a, b) => b.price - a.price,
      newest: (a, b) => flag(a.isNew) - flag(b.isNew),
      best: (a, b) => flag(a.bestseller) - flag(b.bestseller),
      featured: (a, b) => flag(a.featured) - flag(b.featured),
    };
    return [...list].sort(sorters[search.sort ?? "featured"] ?? sorters["featured"]);
  }, [sectionProducts, search]);

  const active = [search.type, search.brand, search.price, search.stock, search.tag].filter(Boolean).length;
  const clear = () => setSearch({ type: undefined, brand: undefined, price: undefined, stock: undefined, tag: undefined, sort: undefined });
  const grouped = !search.type;
  const known = new Set(cats.map((c) => c.id));
  const others = filtered.filter((p) => !known.has(p.category));

  return (
    <>
      <PageHero eyebrow={eyebrow} title={title} intro={intro} image={heroImage} crumb={title} />

      <section className="container-x py-8 md:py-10" aria-label="Collections">
        <div className="-mx-5 flex gap-3 overflow-x-auto px-5 pb-2 md:mx-0 md:flex-wrap md:px-0">
          <button
            type="button"
            onClick={() => setSearch({ type: undefined })}
            aria-pressed={!search.type}
            className={cn(
              "flex h-16 shrink-0 items-center rounded-full border px-6 text-sm font-medium transition-colors",
              !search.type ? "border-primary bg-primary text-primary-foreground" : "bg-card hover:border-gold",
            )}
          >
            All {title}
          </button>
          {cats.map((c) => (
            <button
              key={c.id}
              type="button"
              onClick={() => setSearch({ type: c.id })}
              aria-pressed={search.type === c.id}
              className={cn(
                "flex h-16 shrink-0 items-center gap-3 rounded-full border py-1 pl-1.5 pr-5 text-sm font-medium transition-colors",
                search.type === c.id ? "border-primary bg-primary text-primary-foreground" : "bg-card hover:border-gold",
              )}
            >
              <SmartImage src={c.image} alt="" className="size-[52px] rounded-full" />
              {c.name}
            </button>
          ))}
        </div>
      </section>

      <section className="container-x pb-20">
        <div className="flex items-center justify-between gap-3 border-y py-4">
          <p className="text-sm text-muted-foreground" aria-live="polite">
            <span className="font-medium text-foreground">{filtered.length}</span> {filtered.length === 1 ? "product" : "products"}
          </p>
          <div className="flex items-center gap-2">
            {active > 0 ? (
              <Button variant="ghost" size="sm" onClick={clear}>
                <X /> Clear filters
              </Button>
            ) : null}
            <Button variant="outline" size="sm" className="h-10 md:hidden" onClick={() => setShowFilters((s) => !s)} aria-expanded={showFilters}>
              <SlidersHorizontal /> Filters{active > 0 ? ` (${active})` : ""}
            </Button>
          </div>
        </div>

        <div className={cn("grid-cols-2 gap-3 py-5 md:grid md:grid-cols-3 lg:grid-cols-5", showFilters ? "grid" : "hidden")}>
          <FilterSelect label={typeLabel} value={search.type} onChange={(v) => setSearch({ type: v })} options={cats.map((c) => ({ id: c.id, label: c.name }))} allLabel="All types" />
          <FilterSelect label="Brand" value={search.brand} onChange={(v) => setSearch({ brand: v })} options={brandOptions} allLabel="All brands" />
          <FilterSelect label="Price Range" value={search.price} onChange={(v) => setSearch({ price: v })} options={PRICES} allLabel="Any price" />
          <FilterSelect
            label="Availability"
            value={search.stock}
            onChange={(v) => setSearch({ stock: v })}
            options={[{ id: "in", label: "In stock" }, { id: "out", label: "Out of stock" }]}
            allLabel="All items"
          />
          <FilterSelect label="Sort by" value={search.sort ?? "featured"} onChange={(v) => setSearch({ sort: v === "featured" ? undefined : v })} options={SORTS} />
          <div className="col-span-2 flex flex-wrap gap-2 md:col-span-3 lg:col-span-5">
            {[{ id: "new", label: "New Arrivals" }, { id: "best", label: "Best Sellers" }].map((t) => (
              <button
                key={t.id}
                type="button"
                aria-pressed={search.tag === t.id}
                onClick={() => setSearch({ tag: search.tag === t.id ? undefined : t.id })}
                className={cn(
                  "h-10 rounded-full border px-5 text-xs font-medium uppercase tracking-wider transition-colors",
                  search.tag === t.id ? "border-gold bg-gold text-primary-deep" : "bg-card hover:border-gold",
                )}
              >
                {t.label}
              </button>
            ))}
          </div>
        </div>

        {filtered.length === 0 ? (
          <div className="rounded-lg border border-dashed bg-card py-20 text-center">
            <h2 className="text-3xl text-primary">No products match these filters</h2>
            <p className="mt-2 text-sm text-muted-foreground">Try removing a filter to see more of the collection.</p>
            <Button className="mt-6" onClick={clear}>
              Clear filters
            </Button>
          </div>
        ) : grouped ? (
          <div className="space-y-14 pt-6">
            {cats.map((c) => {
              const items = filtered.filter((p) => p.category === c.id);
              if (items.length === 0) return null;
              return (
                <div key={c.id}>
                  <div className="mb-6 flex flex-wrap items-end justify-between gap-3">
                    <div>
                      <h2 className="text-3xl font-medium text-primary md:text-4xl">{c.name}</h2>
                      <p className="mt-1 max-w-xl text-sm text-muted-foreground">{c.description}</p>
                    </div>
                    <button type="button" onClick={() => setSearch({ type: c.id })} className="text-xs font-medium uppercase tracking-wider text-secondary underline-offset-4 hover:underline">
                      View only {c.name}
                    </button>
                  </div>
                  <Grid items={items} />
                </div>
              );
            })}
            {others.length > 0 ? (
              <div>
                <h2 className="mb-6 text-3xl font-medium text-primary md:text-4xl">More from this collection</h2>
                <Grid items={others} />
              </div>
            ) : null}
          </div>
        ) : (
          <div className="pt-6">
            <Grid items={filtered} />
          </div>
        )}
      </section>
    </>
  );
}
