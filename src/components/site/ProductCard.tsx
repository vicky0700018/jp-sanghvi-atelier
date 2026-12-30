import { Link } from "@tanstack/react-router";
import { Heart, MessageSquareText, Phone, ShoppingBag } from "lucide-react";

import { Button } from "@/components/ui/button";
import type { Product } from "@/lib/data";
import { discountPercent, formatINR, telHref } from "@/lib/rules";
import { useStore } from "@/lib/store";
import { cn } from "@/lib/utils";

import { SmartImage } from "./SmartImage";

export function stockLabel(p: Product): { text: string; tone: string } {
  const u = p.unit === "metre" ? "m" : "pcs";
  if (p.stock <= 0) return { text: "Out of stock", tone: "text-destructive" };
  if (p.stock <= 10) return { text: `Only ${p.stock} ${u} left`, tone: "text-gold-deep" };
  return { text: `In stock · ${p.stock} ${u}`, tone: "text-success" };
}

export function ProductCard({ product }: { product: Product }) {
  const { addToCart, toggleWishlist, wishlist, openEnquiry, settings, categoryName } = useStore();
  const off = discountPercent(product.price, product.mrp);
  const wished = wishlist.includes(product.id);
  const stock = stockLabel(product);

  return (
    <article className="group flex flex-col overflow-hidden rounded-lg border bg-card shadow-soft transition-all duration-300 hover:-translate-y-1 hover:shadow-elegant">
      <div className="relative aspect-[4/5] overflow-hidden bg-muted">
        <Link to="/product/$id" params={{ id: product.id }} aria-label={`View ${product.name}`} className="block size-full">
          <SmartImage
            src={product.images[0]}
            alt={product.name}
            className="size-full transition-transform duration-700 ease-out group-hover:scale-105"
          />
        </Link>
        <div className="pointer-events-none absolute left-3 top-3 flex flex-col items-start gap-1.5">
          {off > 0 ? <span className="rounded-sm bg-primary px-2 py-1 text-[11px] font-medium tracking-wide text-primary-foreground">{off}% OFF</span> : null}
          {product.isNew ? <span className="rounded-sm bg-gold px-2 py-1 text-[11px] font-medium tracking-wide text-primary-deep">NEW</span> : null}
          {product.wholesale ? <span className="rounded-sm bg-card/95 px-2 py-1 text-[11px] font-medium tracking-wide text-secondary">WHOLESALE</span> : null}
        </div>
        <button
          type="button"
          onClick={() => toggleWishlist(product)}
          aria-label={wished ? "Remove from wishlist" : "Add to wishlist"}
          aria-pressed={wished}
          className="absolute right-3 top-3 grid size-10 place-items-center rounded-full bg-card/95 text-primary shadow-soft transition-transform hover:scale-110"
        >
          <Heart className={cn("size-[18px]", wished && "fill-destructive text-destructive")} />
        </button>
      </div>

      <div className="flex flex-1 flex-col p-4">
        <div className="flex items-center justify-between gap-2 text-[11px] uppercase tracking-[0.18em] text-gold-deep">
          <span className="truncate">{product.brand}</span>
          <span className="truncate text-muted-foreground">{categoryName(product.category)}</span>
        </div>
        <h3 className="mt-2 line-clamp-2 min-h-[3.25rem] text-[1.3rem] font-medium leading-tight">
          <Link to="/product/$id" params={{ id: product.id }} className="transition-colors hover:text-secondary">
            {product.name}
          </Link>
        </h3>
        <div className="mt-2 flex flex-wrap items-baseline gap-x-2">
          <span className="text-lg font-semibold text-primary">{formatINR(product.price)}</span>
          {off > 0 ? <span className="text-sm text-muted-foreground line-through">{formatINR(product.mrp)}</span> : null}
          <span className="text-xs text-muted-foreground">/ {product.unit}</span>
        </div>
        <p className={cn("mt-1 text-xs font-medium", stock.tone)}>{stock.text}</p>

        <div className="mt-auto pt-4">
          <div className="grid grid-cols-2 gap-2">
            <Button asChild variant="outline" size="sm" className="h-10">
              <Link to="/product/$id" params={{ id: product.id }}>
                View Details
              </Link>
            </Button>
            <Button size="sm" className="h-10" disabled={product.stock <= 0} onClick={() => addToCart(product)}>
              <ShoppingBag /> Add to Cart
            </Button>
          </div>
          <div className="mt-3 flex items-center justify-between border-t pt-3 text-xs font-medium">
            <a href={telHref(settings.phone)} className="inline-flex items-center gap-1.5 text-secondary transition-colors hover:text-gold-deep">
              <Phone className="size-3.5" /> Call Now
            </a>
            <button
              type="button"
              onClick={() => openEnquiry({ productId: product.id, productName: product.name })}
              className="inline-flex items-center gap-1.5 text-secondary transition-colors hover:text-gold-deep"
            >
              <MessageSquareText className="size-3.5" /> Enquiry Now
            </button>
          </div>
        </div>
      </div>
    </article>
  );
}
