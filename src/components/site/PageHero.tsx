import { Link } from "@tanstack/react-router";
import { ChevronRight } from "lucide-react";

import { SmartImage } from "./SmartImage";

export function PageHero({ eyebrow, title, intro, image, crumb }: { eyebrow: string; title: string; intro?: string; image: string; crumb: string }) {
  return (
    <section className="relative isolate overflow-hidden bg-primary-deep text-ivory">
      <SmartImage src={image} alt="" eager className="absolute inset-0 -z-10 size-full animate-slow-zoom opacity-45" />
      <div className="absolute inset-0 -z-10 bg-linear-to-r from-primary-deep via-primary-deep/80 to-primary-deep/20" />
      <div className="container-x py-14 md:py-20">
        <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-xs text-ivory/60">
          <Link to="/" className="transition-colors hover:text-gold">
            Home
          </Link>
          <ChevronRight className="size-3" />
          <span className="text-gold">{crumb}</span>
        </nav>
        <p className="mt-6 animate-fade-up text-[0.72rem] font-medium uppercase tracking-[0.28em] text-gold">{eyebrow}</p>
        <h1 className="mt-3 max-w-2xl animate-fade-up text-4xl font-medium leading-[1.05] md:text-6xl">{title}</h1>
        {intro ? <p className="mt-4 max-w-xl animate-fade-up text-sm leading-relaxed text-ivory/75 md:text-base">{intro}</p> : null}
      </div>
    </section>
  );
}

export function SectionHeading({ eyebrow, title, text, center = false }: { eyebrow: string; title: string; text?: string; center?: boolean }) {
  return (
    <div className={center ? "mx-auto max-w-2xl text-center" : "max-w-2xl"}>
      <p className="eyebrow">{eyebrow}</p>
      <h2 className="mt-3 text-4xl font-medium leading-tight text-primary md:text-5xl">{title}</h2>
      <div className={center ? "gold-rule mx-auto mt-5 bg-gold!" : "gold-rule mt-5"} />
      {text ? <p className="mt-5 text-sm leading-relaxed text-muted-foreground md:text-base">{text}</p> : null}
    </div>
  );
}
