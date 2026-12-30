import { Phone } from "lucide-react";
import type { ReactNode } from "react";

import { telHref, whatsappHref } from "@/lib/rules";
import { useStore } from "@/lib/store";
import { cn } from "@/lib/utils";

import { InstagramIcon, WhatsAppIcon } from "./icons";

function Fab({ href, label, className, external, children }: { href: string; label: string; className: string; external?: boolean; children: ReactNode }) {
  return (
    <a
      href={href}
      aria-label={label}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      className={cn(
        "group relative grid size-11 place-items-center rounded-full shadow-elegant ring-1 ring-card/40 transition-all duration-300 hover:-translate-y-1 hover:scale-110 sm:size-12",
        className,
      )}
    >
      {children}
      <span className="pointer-events-none absolute right-full mr-3 hidden whitespace-nowrap rounded-sm bg-primary-deep px-2.5 py-1 text-xs text-ivory opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100 sm:block">
        {label}
      </span>
    </a>
  );
}

export function FloatingContacts() {
  const { settings } = useStore();
  return (
    <div className="fixed bottom-4 right-3 z-40 flex flex-col gap-2.5 sm:bottom-6 sm:right-6 sm:gap-3">
      {settings.instagram ? (
        <Fab href={settings.instagram} label="Follow on Instagram" external className="bg-secondary text-secondary-foreground">
          <InstagramIcon className="size-5" />
        </Fab>
      ) : null}
      <Fab href={whatsappHref(settings.phone)} label="Chat on WhatsApp" external className="bg-whatsapp text-card">
        <WhatsAppIcon className="size-[22px]" />
      </Fab>
      <Fab href={telHref(settings.phone)} label="Call Now" className="bg-gold text-primary-deep">
        <Phone className="size-5" />
      </Fab>
    </div>
  );
}
