import { Link } from "@tanstack/react-router";
import { Lock, Mail, MapPin, Phone } from "lucide-react";

import { SECTION_PATH } from "@/lib/data";
import { displayPhone, telHref } from "@/lib/rules";
import { useStore } from "@/lib/store";

import { InstagramIcon } from "./icons";
import { Logo } from "./Logo";

const QUICK = [
  { to: "/about", label: "About Us" },
  { to: "/contact", label: "Contact Us" },
  { to: "/wishlist", label: "Wishlist" },
  { to: "/cart", label: "Shopping Cart" },
  { to: "/checkout", label: "Checkout" },
] as const;

const link = "text-sm text-ivory/70 transition-colors hover:text-gold";

export function Footer() {
  const { settings, home, openEnquiry } = useStore();
  const cats = home.featuredCategories.filter((c) => c.visible);
  return (
    <footer className="bg-primary-deep text-ivory">
      <div className="container-x grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1.3fr]">
        <div>
          <Logo light />
          <p className="mt-5 max-w-sm text-sm leading-relaxed text-ivory/70">{settings.description}</p>
          {settings.footerText ? <p className="mt-3 max-w-sm text-xs uppercase tracking-wider text-ivory/45">{settings.footerText}</p> : null}
          <div className="mt-5 flex gap-3">
            {settings.instagram ? (
              <a href={settings.instagram} target="_blank" rel="noopener noreferrer" aria-label="Instagram" className="grid size-10 place-items-center rounded-full border border-ivory/25 transition-colors hover:border-gold hover:text-gold">
                <InstagramIcon className="size-[18px]" />
              </a>
            ) : null}
            {settings.facebook ? (
              <a href={settings.facebook} target="_blank" rel="noopener noreferrer" className="grid h-10 place-items-center rounded-full border border-ivory/25 px-4 text-xs transition-colors hover:border-gold hover:text-gold">
                Facebook
              </a>
            ) : null}
          </div>
        </div>

        <div>
          <h2 className="font-sans text-xs font-medium uppercase tracking-[0.24em] text-gold">Quick Links</h2>
          <ul className="mt-5 space-y-3">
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
              <Link to="/admin/login" className={`${link} inline-flex items-center gap-1.5`}>
                <Lock className="size-3.5" /> Admin Login
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h2 className="font-sans text-xs font-medium uppercase tracking-[0.24em] text-gold">Product Categories</h2>
          <ul className="mt-5 space-y-3">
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
          <h2 className="font-sans text-xs font-medium uppercase tracking-[0.24em] text-gold">Visit Our Showroom</h2>
          <ul className="mt-5 space-y-4 text-sm text-ivory/70">
            <li className="flex gap-3">
              <MapPin className="mt-0.5 size-4 shrink-0 text-gold" />
              <span>{settings.address}</span>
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
        </div>
      </div>
      <div className="border-t border-ivory/10">
        <div className="container-x py-5">
          <div className="flex flex-col items-center justify-between gap-2 pr-14 text-center text-xs text-ivory/55 sm:flex-row sm:pr-20 sm:text-left xl:pr-0">
            <p>
              © 2026 {settings.siteName}. All rights reserved. Demo website — no real orders or payments are processed.
            </p>
            <p className="text-ivory/75">{settings.footerCredit}</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
