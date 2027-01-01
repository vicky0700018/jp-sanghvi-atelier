import { Link } from "@tanstack/react-router";
import { Heart, MapPin, Menu, Phone, Search, ShoppingBag, User } from "lucide-react";
import { useMemo, useState } from "react";

import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { displayPhone, formatINR, telHref } from "@/lib/rules";
import { useStore } from "@/lib/store";

import { InstagramIcon } from "./icons";
import { Logo } from "./Logo";
import { SmartImage } from "./SmartImage";

export const NAV = [
  { to: "/", label: "Home" },
  { to: "/fabrics", label: "Fabrics" },
  { to: "/mens-collection", label: "Men's Collection" },
  { to: "/home-accessories", label: "Home Linen & Accessories" },
  { to: "/about", label: "About Us" },
  { to: "/contact", label: "Contact Us" },
] as const;

function CountBadge({ n }: { n: number }) {
  if (n <= 0) return null;
  return (
    <span className="absolute -right-0.5 -top-0.5 grid h-4 min-w-4 place-items-center rounded-full bg-gold px-1 text-[9px] font-semibold text-primary-deep shadow-xs sm:-right-1 sm:-top-1 sm:h-[18px] sm:min-w-[18px] sm:text-[10px]">
      {n}
    </span>
  );
}

const iconCircle =
  "relative grid size-8 sm:size-10 place-items-center rounded-full border border-border/80 bg-background/80 text-primary transition-all hover:border-gold hover:bg-muted";

export function Header() {
  const { settings, cartCount, wishlist, products, categoryName, currentCustomer } = useStore();
  const [open, setOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [query, setQuery] = useState("");
  const accountTo = currentCustomer ? "/account" : "/login";
  const firstName = currentCustomer?.name.split(/\s+/)[0] ?? "";

  const matches = useMemo(() => {
    const q = query.trim().toLowerCase();
    const list = q
      ? products.filter(
          (p) =>
            p.name.toLowerCase().includes(q) ||
            p.brand.toLowerCase().includes(q) ||
            categoryName(p.category).toLowerCase().includes(q),
        )
      : products.filter((p) => p.featured || p.bestseller);
    return list.slice(0, 8);
  }, [products, query, categoryName]);

  return (
    <header className="sticky top-0 z-40 border-b border-border/70 bg-card/95 backdrop-blur-md">
      {/* Top Announcement Bar */}
      <div className="bg-primary-deep text-ivory">
        <div className="container-x flex h-8 items-center justify-between gap-3 text-[11px] sm:text-xs">
          <a href={telHref(settings.phone)} className="inline-flex items-center gap-1.5 text-ivory/85 transition-colors hover:text-gold">
            <Phone className="size-3" /> {displayPhone(settings.phone)}
          </a>
          <span className="hidden items-center gap-1.5 font-medium tracking-wide text-ivory/95 md:inline-flex">
            <MapPin className="size-3 text-gold" /> Wholesale &amp; Retail · Pan-India Supply · Ichalkaranji
          </span>
          <div className="flex items-center gap-3 text-ivory/85">
            <span className="hidden tracking-wider sm:inline">INDIA · INR ₹</span>
            {settings.instagram ? (
              <a href={settings.instagram} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 transition-colors hover:text-gold">
                <InstagramIcon className="size-3.5" /> <span className="hidden sm:inline">Instagram</span>
              </a>
            ) : null}
          </div>
        </div>
      </div>

      {/* Single-Row Main Header */}
      <div className="mx-auto flex h-16 w-full max-w-[82rem] items-center justify-between gap-2 px-3 sm:gap-3 sm:px-6 md:px-8 lg:h-[72px]">
        <div className="flex min-w-0 flex-1 items-center gap-2 lg:flex-none">
          <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger asChild>
              <button type="button" aria-label="Open menu" className={`${iconCircle} shrink-0 lg:hidden`}>
                <Menu className="size-4 sm:size-5" />
              </button>
            </SheetTrigger>
            <SheetContent side="left" className="w-[86%] max-w-sm bg-card p-0">
              <SheetHeader className="border-b p-5 text-left">
                <SheetTitle className="sr-only">Menu</SheetTitle>
                <Logo />
              </SheetHeader>
              <nav className="flex flex-col p-3" aria-label="Mobile">
                {[...NAV, { to: "/wishlist", label: "Wishlist" } as const, { to: "/cart", label: "Shopping Cart" } as const].map((n) => (
                  <Link
                    key={n.to}
                    to={n.to}
                    onClick={() => setOpen(false)}
                    activeOptions={{ exact: n.to === "/" }}
                    className="rounded-lg border-l-2 border-transparent px-4 py-3 text-base text-foreground transition-colors hover:bg-muted"
                    activeProps={{ className: "border-l-gold! bg-muted font-medium text-primary" }}
                  >
                    {n.label}
                  </Link>
                ))}
              </nav>
              <div className="space-y-2 border-t p-5">
                <Link
                  to={accountTo}
                  onClick={() => setOpen(false)}
                  className="flex h-11 items-center justify-center gap-2 rounded-full border text-sm font-medium text-primary hover:bg-muted"
                >
                  <User className="size-4" /> {currentCustomer ? `My Account (${firstName})` : "Customer Sign In"}
                </Link>
                <a
                  href={telHref(settings.phone)}
                  className="flex h-11 items-center justify-center gap-2 rounded-full bg-primary text-sm font-medium text-primary-foreground"
                >
                  <Phone className="size-4" /> Call {displayPhone(settings.phone)}
                </a>
              </div>
            </SheetContent>
          </Sheet>

          <Link
            to="/"
            aria-label={`${settings.siteName} home`}
            className="flex min-w-0 flex-1 items-center justify-center sm:flex-none sm:justify-start"
          >
            <Logo compact />
          </Link>
        </div>

        {/* Center Desktop Nav */}
        <nav className="hidden lg:block" aria-label="Main">
          <ul className="flex items-center gap-6 xl:gap-8">
            {NAV.map((n) => (
              <li key={n.to}>
                <Link
                  to={n.to}
                  activeOptions={{ exact: n.to === "/" }}
                  className="relative whitespace-nowrap py-2 text-[13px] font-medium tracking-wide text-foreground/80 transition-colors after:absolute after:inset-x-0 after:bottom-0 after:h-[2px] after:origin-left after:scale-x-0 after:rounded-full after:bg-gold after:transition-transform after:duration-200 hover:text-primary hover:after:scale-x-100"
                  activeProps={{ className: "text-primary! font-semibold after:scale-x-100!" }}
                >
                  {n.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        {/* Right Circular Icon Cluster */}
        <div className="flex shrink-0 items-center gap-1 sm:gap-2">
          <button
            type="button"
            aria-label="Search products"
            onClick={() => setSearchOpen(true)}
            className={iconCircle}
          >
            <Search className="size-[15px] sm:size-[18px]" />
          </button>
          <Link to="/wishlist" aria-label="Wishlist" className={iconCircle} activeProps={{ className: "border-gold! text-gold-deep!" }}>
            <Heart className="size-[15px] sm:size-[18px]" />
            <CountBadge n={wishlist.length} />
          </Link>
          <Link
            to={accountTo}
            aria-label={currentCustomer ? `My account (${firstName})` : "Customer sign in"}
            className={iconCircle}
            activeProps={{ className: "border-gold! text-gold-deep!" }}
          >
            <User className="size-[15px] sm:size-[18px]" />
            {currentCustomer ? (
              <span className="absolute right-0 top-0 size-2 rounded-full bg-gold ring-2 ring-card sm:-right-0.5 sm:-top-0.5 sm:size-2.5" />
            ) : null}
          </Link>
          <Link to="/cart" aria-label="Shopping cart" className={iconCircle} activeProps={{ className: "border-gold! text-gold-deep!" }}>
            <ShoppingBag className="size-[15px] sm:size-[18px]" />
            <CountBadge n={cartCount} />
          </Link>
        </div>
      </div>

      {/* Live Search Modal */}
      <Dialog open={searchOpen} onOpenChange={setSearchOpen}>
        <DialogContent className="max-h-[85dvh] w-[calc(100%-1.5rem)] max-w-xl overflow-y-auto rounded-2xl bg-card p-5 sm:p-6">
          <DialogHeader>
            <DialogTitle className="font-display text-2xl font-medium text-primary">Search Collections</DialogTitle>
            <DialogDescription>Find men's wear, Giza cotton, pure linen, suiting, shirting, home linen or perfumes.</DialogDescription>
          </DialogHeader>
          <div className="relative">
            <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              autoFocus
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search fabrics, Raymond, Linen Club, kurta..."
              className="h-11 rounded-full pl-10"
            />
          </div>
          <div className="divide-y">
            {matches.length === 0 ? (
              <p className="py-8 text-center text-sm text-muted-foreground">No matching products found.</p>
            ) : (
              matches.map((p) => (
                <Link
                  key={p.id}
                  to="/product/$id"
                  params={{ id: p.id }}
                  onClick={() => setSearchOpen(false)}
                  className="flex w-full items-center gap-3 py-2.5 text-left transition-colors hover:bg-muted/50"
                >
                  <SmartImage src={p.images[0]} alt="" className="size-12 shrink-0 rounded-lg border bg-muted" />
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-medium text-foreground">{p.name}</p>
                    <p className="truncate text-xs text-muted-foreground">
                      {p.brand} · {categoryName(p.category)}
                    </p>
                  </div>
                  <span className="shrink-0 text-sm font-semibold text-primary">{formatINR(p.price)}</span>
                </Link>
              ))
            )}
          </div>
        </DialogContent>
      </Dialog>
    </header>
  );
}
