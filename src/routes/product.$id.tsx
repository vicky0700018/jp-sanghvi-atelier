import { createFileRoute, Link } from "@tanstack/react-router";
import { Heart, MessageSquareText, Phone, ShoppingBag } from "lucide-react";
import { useState } from "react";

import { ProductCard, stockLabel } from "@/components/site/ProductCard";
import { QtyInput } from "@/components/site/QtyInput";
import { SmartImage } from "@/components/site/SmartImage";
import { Button } from "@/components/ui/button";
import { SECTION_LABEL, SECTION_PATH, seedProducts, type Product } from "@/lib/data";
import { clampQty, discountPercent, displayPhone, formatINR, telHref } from "@/lib/rules";
import { stepFor, useStore } from "@/lib/store";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/product/$id")({
  head: ({ params }) => {
    const p = seedProducts.find((x) => x.id === params.id);
    const title = `${p?.name ?? "Product Details"} — JP Sanghvi`;
    const description = p?.description ?? "Product details, price, stock and enquiry at JP Sanghvi.";
    return {
      meta: [
        { title },
        { name: "description", content: description },
        { property: "og:title", content: title },
        { property: "og:description", content: description },
        { property: "og:type", content: "website" },
        { name: "twitter:card", content: "summary_large_image" },
      ],
    };
  },
  component: Page,
});

function Page() {
  const { id } = Route.useParams();
  const { getProduct, ready } = useStore();
  const product = getProduct(id);
  if (!product) {
    return (
      <div className="container-x py-28 text-center">
        <h1 className="text-4xl text-primary">{ready ? "Product not found" : "Loading product…"}</h1>
        {ready ? (
          <Button asChild className="mt-6">
            <Link to="/fabrics">Browse Fabrics</Link>
          </Button>
        ) : null}
      </div>
    );
  }
  return <Details key={product.id} product={product} />;
}

function Details({ product }: { product: Product }) {
  const { addToCart, toggleWishlist, wishlist, openEnquiry, settings, categoryName, products } = useStore();
  const step = stepFor(product);
  const [image, setImage] = useState(0);
  const [qty, setQty] = useState(() => (product.stock > 0 ? clampQty(1, product.stock, step) : 1));
  const [colour, setColour] = useState(product.colours[0] ?? "");
  const [size, setSize] = useState(product.sizes[0] ?? "");
  const off = discountPercent(product.price, product.mrp);
  const stock = stockLabel(product);
  const wished = wishlist.includes(product.id);
  const out = product.stock <= 0;
  const enquire = () => openEnquiry({ productId: product.id, productName: product.name });
  const related = products
    .filter((p) => p.id !== product.id && p.section === product.section)
    .sort((a, b) => Number(b.category === product.category) - Number(a.category === product.category))
    .slice(0, 4);
  const chip = (on: boolean) =>
    cn("h-10 rounded-md border px-4 text-sm transition-colors", on ? "border-primary bg-primary text-primary-foreground" : "bg-card hover:border-gold");

  return (
    <div className="container-x py-8 md:py-12">
      <nav aria-label="Breadcrumb" className="text-xs text-muted-foreground">
        <Link to="/" className="hover:text-primary">Home</Link> /{" "}
        <Link to={SECTION_PATH[product.section]} className="hover:text-primary">{SECTION_LABEL[product.section]}</Link> /{" "}
        <span className="text-foreground">{product.name}</span>
      </nav>

      <div className="mt-6 grid gap-8 lg:grid-cols-2 lg:gap-14">
        <div>
          <div className="aspect-[4/5] overflow-hidden rounded-lg border bg-muted">
            <SmartImage src={product.images[image]} alt={product.name} eager className="size-full" />
          </div>
          {product.images.length > 1 ? (
            <div className="mt-3 grid grid-cols-4 gap-3">
              {product.images.map((src, i) => (
                <button key={src + i} type="button" onClick={() => setImage(i)} aria-label={`Show image ${i + 1}`} aria-pressed={i === image}
                  className={cn("aspect-square overflow-hidden rounded-md border-2 transition-colors", i === image ? "border-gold" : "border-transparent hover:border-border")}>
                  <SmartImage src={src} alt="" className="size-full" />
                </button>
              ))}
            </div>
          ) : null}
        </div>

        <div>
          <p className="eyebrow">{product.brand} · {categoryName(product.category)}</p>
          <h1 className="mt-3 text-4xl font-medium leading-tight text-primary md:text-5xl">{product.name}</h1>
          <div className="mt-5 flex flex-wrap items-baseline gap-x-3">
            <span className="text-3xl font-semibold text-primary">{formatINR(product.price)}</span>
            {off > 0 ? <span className="text-lg text-muted-foreground line-through">{formatINR(product.mrp)}</span> : null}
            {off > 0 ? <span className="rounded-sm bg-gold px-2 py-0.5 text-xs font-medium text-primary-deep">{off}% OFF</span> : null}
            <span className="text-sm text-muted-foreground">per {product.unit}</span>
          </div>
          <p className={cn("mt-2 text-sm font-medium", stock.tone)}>{stock.text}</p>
          <p className="mt-5 leading-relaxed text-muted-foreground">{product.description}</p>

          {product.colours.length > 0 ? (
            <div className="mt-6">
              <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">Available Colours</p>
              <div className="mt-2 flex flex-wrap gap-2">
                {product.colours.map((c) => (
                  <button key={c} type="button" aria-pressed={c === colour} onClick={() => setColour(c)} className={chip(c === colour)}>{c}</button>
                ))}
              </div>
            </div>
          ) : null}
          {product.sizes.length > 0 ? (
            <div className="mt-5">
              <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">Size</p>
              <div className="mt-2 flex flex-wrap gap-2">
                {product.sizes.map((s) => (
                  <button key={s} type="button" aria-pressed={s === size} onClick={() => setSize(s)} className={chip(s === size)}>{s}</button>
                ))}
              </div>
            </div>
          ) : null}

          {!out ? (
            <div className="mt-6">
              <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
                {product.unit === "metre" ? "Quantity (metres)" : "Quantity"}
              </p>
              <div className="mt-2 flex flex-wrap items-center gap-3">
                <QtyInput value={qty} onChange={setQty} step={step} max={product.stock} unit={product.unit} />
                <span className="text-sm text-muted-foreground">Total <span className="font-semibold text-primary">{formatINR(product.price * qty)}</span></span>
              </div>
              {product.unit === "metre" ? (
                <div className="mt-3 flex flex-wrap gap-2">
                  {[5, 10, 25, 50, 100].filter((n) => n <= product.stock).map((n) => (
                    <button key={n} type="button" onClick={() => setQty(n)} className={chip(qty === n)}>{n} m</button>
                  ))}
                </div>
              ) : null}
            </div>
          ) : null}

          <div className="mt-7 grid gap-3 sm:grid-cols-2">
            <Button size="xl" disabled={out} onClick={() => addToCart(product, qty)}><ShoppingBag /> Add to Cart</Button>
            <Button size="xl" variant="outline" onClick={() => toggleWishlist(product)}>
              <Heart className={cn(wished && "fill-destructive text-destructive")} /> {wished ? "In Wishlist" : "Add to Wishlist"}
            </Button>
            <Button asChild size="xl" variant="gold">
              <a href={telHref(settings.phone)}><Phone /> Call Now</a>
            </Button>
            <Button size="xl" variant="secondary" onClick={enquire}><MessageSquareText /> Enquiry Now</Button>
          </div>
          <p className="mt-2 text-xs text-muted-foreground">Call us on {displayPhone(settings.phone)}</p>

          {product.wholesale ? (
            <div className="mt-6 rounded-lg border border-gold/50 bg-card p-5">
              <p className="font-display text-2xl text-primary">Wholesale available</p>
              <p className="mt-1 text-sm text-muted-foreground">Buying in bulk? Ask for trade pricing and pan-India dispatch.</p>
              <Button variant="link" className="mt-1 h-auto p-0" onClick={enquire}>Wholesale Enquiry →</Button>
            </div>
          ) : null}

          {product.details.trim() ? (
            <div className="mt-6 border-t pt-5">
              <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">{product.section === "home" ? "Product Details" : "Fabric Details"}</p>
              <ul className="mt-2 space-y-1 text-sm">
                {product.details.split("·").filter((d) => d.trim()).map((d) => (<li key={d}>• {d.trim()}</li>))}
              </ul>
            </div>
          ) : null}
        </div>
      </div>

      {related.length > 0 ? (
        <section className="mt-16">
          <h2 className="text-4xl font-medium text-primary">Related Products</h2>
          <div className="mt-8 grid grid-cols-1 gap-5 min-[480px]:grid-cols-2 lg:grid-cols-4">
            {related.map((p) => (<ProductCard key={p.id} product={p} />))}
          </div>
        </section>
      ) : null}
    </div>
  );
}
