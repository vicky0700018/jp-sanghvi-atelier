import { Link } from "@tanstack/react-router";
import { Heart, MapPin, Menu, Phone, ShoppingBag } from "lucide-react";
import { useState } from "react";

import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { displayPhone, telHref } from "@/lib/rules";
import { useStore } from "@/lib/store";

import { InstagramIcon } from "./icons";
import { Logo } from "./Logo";

export const NAV = [
  { to: "/", label: "Home" },
  { to: "/fabrics", label: "Fabrics" },
  { to: "/mens-collection", label: "Men's Collection" },
  { to: "/womens-collection", label: "Women's Collection" },
  { to: "/home-accessories", label: "Home Linen & Accessories" },
  { to: "/contact", label: "Contact Us" },
] as const;

function CountBadge({ n }: { n: number }) {
  if (n <= 0) return null;
  return (
    <span className="absolute -right-1 -top-1 grid h-[18px] min-w-[18px] place-items-center rounded-full bg-gold px-1 text-[10px] font-semibold text-primary-deep">
      {n}
    </span>
  );
}

export function Header() {
  const { settings, cartCount, wishlist } = useStore();
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b bg-background/95 backdrop-blur-md">
      <div className="bg-primary-deep text-ivory/80">
        <div className="container-x flex h-9 items-center justify-between gap-4 text-xs">
          <a href={telHref(settings.phone)} className="inline-flex items-center gap-1.5 transition-colors hover:text-gold">
            <Phone className="size-3.5" /> {displayPhone(settings.phone)}
          </a>
          <span className="hidden items-center gap-1.5 md:inline-flex">
            <MapPin className="size-3.5 text-gold" /> Wholesale &amp; Retail · Ichalkaranji, Maharashtra · Pan-India Supply
          </span>
          {settings.instagram ? (
            <a href={settings.instagram} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 transition-colors hover:text-gold">
              <InstagramIcon className="size-3.5" /> <span className="hidden sm:inline">Follow us</span>
            </a>
          ) : null}
        </div>
      </div>

      <div className="container-x grid h-[68px] grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-3 lg:h-20">
        <Sheet open={open} onOpenChange={setOpen}>
          <SheetTrigger asChild>
            <button type="button" aria-label="Open menu" className="grid size-11 place-items-center rounded-md text-primary transition-colors hover:bg-muted lg:hidden">
              <Menu className="size-6" />
            </button>
          </SheetTrigger>
          <SheetContent side="left" className="w-[86%] max-w-sm bg-background p-0">
            <SheetHeader className="border-b p-5 text-left">
              <SheetTitle className="sr-only">Menu</SheetTitle>
              <Logo />
            </SheetHeader>
            <nav className="flex flex-col p-3" aria-label="Mobile">
              {[...NAV, { to: "/about", label: "About Us" } as const, { to: "/wishlist", label: "Wishlist" } as const, { to: "/cart", label: "Shopping Cart" } as const].map((n) => (
                <Link
                  key={n.to}
                  to={n.to}
                  onClick={() => setOpen(false)}
                  activeOptions={{ exact: n.to === "/" }}
                  className="rounded-md border-l-2 border-transparent px-4 py-3.5 text-base text-foreground transition-colors hover:bg-muted"
                  activeProps={{ className: "border-l-gold! bg-muted font-medium text-primary" }}
                >
                  {n.label}
                </Link>
              ))}
            </nav>
            <div className="border-t p-5">
              <a href={telHref(settings.phone)} className="flex h-12 items-center justify-center gap-2 rounded-md bg-primary text-sm font-medium text-primary-foreground">
                <Phone className="size-4" /> Call {displayPhone(settings.phone)}
              </a>
            </div>
          </SheetContent>
        </Sheet>

        <Link to="/" aria-label={`${settings.siteName} home`} className="min-w-0 justify-self-start lg:col-span-2">
          <Logo />
        </Link>

        <div className="flex items-center gap-1 justify-self-end">
          <Link to="/wishlist" aria-label="Wishlist" className="relative grid size-11 place-items-center rounded-md text-primary transition-colors hover:bg-muted" activeProps={{ className: "text-gold-deep" }}>
            <Heart className="size-[22px]" />
            <CountBadge n={wishlist.length} />
          </Link>
          <Link to="/cart" aria-label="Shopping cart" className="relative grid size-11 place-items-center rounded-md text-primary transition-colors hover:bg-muted" activeProps={{ className: "text-gold-deep" }}>
            <ShoppingBag className="size-[22px]" />
            <CountBadge n={cartCount} />
          </Link>
        </div>
      </div>

      <nav className="hidden border-t lg:block" aria-label="Main">
        <ul className="container-x flex h-12 items-center justify-center gap-9">
          {NAV.map((n) => (
            <li key={n.to}>
              <Link
                to={n.to}
                activeOptions={{ exact: n.to === "/" }}
                className="relative py-3.5 text-[13px] uppercase tracking-[0.16em] text-foreground/80 transition-colors after:absolute after:inset-x-0 after:bottom-2 after:h-px after:origin-left after:scale-x-0 after:bg-gold after:transition-transform after:duration-300 hover:text-primary hover:after:scale-x-100"
                activeProps={{ className: "text-primary! font-medium after:scale-x-100!" }}
              >
                {n.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
