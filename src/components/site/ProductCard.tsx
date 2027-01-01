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
    <article className="group flex flex-col overflow-hidden rounded-2xl border border-border/70 bg-card shadow-xs transition-all duration-300 hover:-translate-y-1 hover:border-gold/60 hover:shadow-elegant">
      <div className="relative aspect-[3/4] overflow-hidden bg-muted">
        <Link to="/product/$id" params={{ id: product.id }} aria-label={`View ${product.name}`} className="block size-full">
          <SmartImage
            src={product.images[0]}
            alt={product.name}
            className="size-full transition-transform duration-700 ease-out group-hover:scale-105"
          />
        </Link>

        {/* Top-left Pill Badges */}
        <div className="pointer-events-none absolute left-2.5 top-2.5 flex flex-wrap items-start gap-1">
          {off > 0 ? (
            <span className="rounded-full bg-primary px-2.5 py-0.5 text-[10px] font-semibold tracking-wide text-primary-foreground shadow-xs">
              {off}% OFF
            </span>
          ) : null}
          {product.isNew ? (
            <span className="rounded-full bg-gold px-2.5 py-0.5 text-[10px] font-semibold tracking-wide text-primary-deep shadow-xs">
              NEW
            </span>
          ) : null}
          {product.wholesale ? (
            <span className="hidden rounded-full bg-card/95 px-2.5 py-0.5 text-[10px] font-semibold tracking-wide text-secondary shadow-xs sm:inline-block">
              WHOLESALE
            </span>
          ) : null}
        </div>

        {/* Top-right Circular Wishlist Button */}
        <button
          type="button"
          onClick={() => toggleWishlist(product)}
          aria-label={wished ? "Remove from wishlist" : "Add to wishlist"}
          aria-pressed={wished}
          className="absolute right-2.5 top-2.5 grid size-8 place-items-center rounded-full bg-card/90 text-primary shadow-sm backdrop-blur-xs transition-transform hover:scale-110 sm:size-9"
        >
          <Heart className={cn("size-4", wished && "fill-destructive text-destructive")} />
        </button>
      </div>

      <div className="flex flex-1 flex-col p-3 sm:p-4">
        <div className="flex items-center justify-between gap-1.5 text-[10px] font-medium uppercase tracking-[0.14em] text-gold-deep">
          <span className="truncate">{product.brand}</span>
          <span className="hidden truncate text-muted-foreground sm:inline">{categoryName(product.category)}</span>
        </div>

        <h3 className="mt-1.5 line-clamp-2 min-h-[2.45rem] font-display text-base font-medium leading-snug text-foreground sm:min-h-[3.1rem] sm:text-xl">
          <Link to="/product/$id" params={{ id: product.id }} className="transition-colors hover:text-secondary">
            {product.name}
          </Link>
        </h3>

        <div className="mt-1.5 flex flex-wrap items-baseline gap-x-1.5">
          <span className="text-base font-bold text-primary sm:text-lg">{formatINR(product.price)}</span>
          {off > 0 ? <span className="text-xs text-muted-foreground line-through sm:text-sm">{formatINR(product.mrp)}</span> : null}
          <span className="text-[11px] text-muted-foreground">/ {product.unit}</span>
        </div>

        <p className={cn("mt-1 text-[11px] font-medium", stock.tone)}>{stock.text}</p>

        <div className="mt-auto space-y-2 pt-3">
          <div className="grid grid-cols-1 gap-1.5 sm:grid-cols-2">
            <Button
              size="sm"
              className="h-9 rounded-full text-xs"
              disabled={product.stock <= 0}
              onClick={() => addToCart(product)}
            >
              <ShoppingBag className="size-3.5" /> Add to Cart
            </Button>
            <Button asChild variant="outline" size="sm" className="h-9 rounded-full text-xs">
              <Link to="/product/$id" params={{ id: product.id }}>
                View Details
              </Link>
            </Button>
          </div>

          <div className="flex items-center justify-between border-t border-border/60 pt-2 text-[11px] font-medium">
            <a
              href={telHref(settings.phone)}
              className="inline-flex items-center gap-1 text-secondary transition-colors hover:text-gold-deep"
            >
              <Phone className="size-3" /> Call Now
            </a>
            <button
              type="button"
              onClick={() => openEnquiry({ productId: product.id, productName: product.name })}
              className="inline-flex items-center gap-1 text-secondary transition-colors hover:text-gold-deep"
            >
              <MessageSquareText className="size-3" /> Enquiry
            </button>
          </div>
        </div>
      </div>
    </article>
  );
}
