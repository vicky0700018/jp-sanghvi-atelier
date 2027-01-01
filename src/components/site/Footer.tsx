import { Link } from "@tanstack/react-router";
import { Clock, ExternalLink, Lock, Mail, MapPin, Phone } from "lucide-react";

import { SECTION_PATH } from "@/lib/data";
import { displayPhone, telHref, whatsappHref } from "@/lib/rules";
import { useStore } from "@/lib/store";

import { InstagramIcon, WhatsAppIcon } from "./icons";
import { Logo } from "./Logo";

const QUICK = [
  { to: "/fabrics", label: "Fabrics" },
  { to: "/mens-collection", label: "Men's Collection" },
  { to: "/home-accessories", label: "Home Linen & Accessories" },
  { to: "/about", label: "About Us" },
  { to: "/contact", label: "Contact Us" },
  { to: "/wishlist", label: "Wishlist" },
  { to: "/cart", label: "Shopping Cart" },
  { to: "/checkout", label: "Checkout" },
] as const;

const link = "text-sm text-ivory/75 transition-colors hover:text-gold";

export function Footer() {
  const { settings, home, openEnquiry, currentCustomer } = useStore();
  const cats = home.featuredCategories.filter((c) => c.visible);
  const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(settings.address)}`;

  return (
    <footer className="bg-primary-deep text-ivory">
      <div className="container-x grid grid-cols-1 gap-10 py-14 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1.35fr]">
        <div>
          <Logo light />
          <p className="mt-5 max-w-sm text-sm leading-relaxed text-ivory/75">{settings.description}</p>
          {settings.footerText ? <p className="mt-3 max-w-sm text-xs uppercase tracking-wider text-ivory/50">{settings.footerText}</p> : null}
          <div className="mt-5 flex flex-wrap gap-2.5">
            {settings.instagram ? (
              <a href={settings.instagram} target="_blank" rel="noopener noreferrer" aria-label="Instagram" className="grid size-10 place-items-center rounded-full border border-ivory/25 transition-colors hover:border-gold hover:text-gold">
                <InstagramIcon className="size-[18px]" />
              </a>
            ) : null}
            <a href={whatsappHref(settings.phone)} target="_blank" rel="noopener noreferrer" aria-label="WhatsApp" className="grid size-10 place-items-center rounded-full border border-ivory/25 transition-colors hover:border-gold hover:text-gold">
              <WhatsAppIcon className="size-[18px]" />
            </a>
            {settings.facebook ? (
              <a href={settings.facebook} target="_blank" rel="noopener noreferrer" className="grid h-10 place-items-center rounded-full border border-ivory/25 px-4 text-xs transition-colors hover:border-gold hover:text-gold">
                Facebook
              </a>
            ) : null}
          </div>
        </div>

        <div>
          <h2 className="font-sans text-xs font-semibold uppercase tracking-[0.22em] text-gold">Quick Links</h2>
          <ul className="mt-5 space-y-2.5">
            {QUICK.map((q) => (
              <li key={q.to}>
                <Link to={q.to} className={link}>
                  {q.label}
                </Link>
              </li>
            ))}
            <li>
              <button type="button" onClick={() => openEnquiry()} className={link}>
                Wholesale Enquiry
              </button>
            </li>
            <li>
              <Link to={currentCustomer ? "/account" : "/login"} className={link}>
                {currentCustomer ? "My Account" : "Customer Login"}
              </Link>
            </li>
            <li>
              <Link to="/admin/login" className={`${link} inline-flex items-center gap-1.5`}>
                <Lock className="size-3.5" /> Admin Login
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h2 className="font-sans text-xs font-semibold uppercase tracking-[0.22em] text-gold">Collections</h2>
          <ul className="mt-5 space-y-2.5">
            {cats.map((c) => (
              <li key={c.id}>
                <Link to={SECTION_PATH[c.section]} search={c.type ? { type: c.type } : {}} className={link}>
                  {c.title}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className="font-sans text-xs font-semibold uppercase tracking-[0.22em] text-gold">Visit Our Showroom</h2>
          <ul className="mt-5 space-y-3.5 text-sm text-ivory/75">
            <li className="flex gap-3">
              <MapPin className="mt-0.5 size-4 shrink-0 text-gold" />
              <span>{settings.address}</span>
            </li>
            <li className="flex gap-3">
              <Clock className="mt-0.5 size-4 shrink-0 text-gold" />
              <span>Mon – Sun: 10:00 AM – 9:00 PM</span>
            </li>
            <li className="flex gap-3">
              <Phone className="mt-0.5 size-4 shrink-0 text-gold" />
              <a href={telHref(settings.phone)} className="transition-colors hover:text-gold">
                {displayPhone(settings.phone)}
              </a>
            </li>
            {settings.email ? (
              <li className="flex gap-3">
                <Mail className="mt-0.5 size-4 shrink-0 text-gold" />
                <a href={`mailto:${settings.email}`} className="break-all transition-colors hover:text-gold">
                  {settings.email}
                </a>
              </li>
            ) : null}
          </ul>
          <a
            href={mapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-5 inline-flex items-center gap-2 rounded-full border border-ivory/25 bg-ivory/5 px-4 py-2 text-xs font-medium text-gold transition-colors hover:border-gold hover:bg-ivory/10"
          >
            Ichalkaranji Showroom · Get Directions <ExternalLink className="size-3.5" />
          </a>
        </div>
      </div>

      <div className="border-t border-ivory/10">
        <div className="container-x py-5">
          <div className="flex flex-col items-center justify-between gap-2 pr-14 text-center text-xs text-ivory/60 sm:flex-row sm:pr-20 sm:text-left 2xl:pr-0">
            <p>
              © 2027 {settings.siteName}. All rights reserved. · Wholesale &amp; Retail · Ichalkaranji, Maharashtra
            </p>
            <p className="text-ivory/80">{settings.footerCredit}</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
