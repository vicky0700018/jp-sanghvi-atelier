import { useStore } from "@/lib/store";
import { cn } from "@/lib/utils";

import { SmartImage } from "./SmartImage";

export function Logo({ light = false, compact = false }: { light?: boolean; compact?: boolean }) {
  const { settings } = useStore();
  const initials = settings.siteName.split(/\s+/).map((w) => w[0] ?? "").join("").slice(0, 2).toUpperCase() || "JP";
  return (
    <span className="flex items-center gap-3">
      {settings.logo ? (
        <SmartImage src={settings.logo} alt="" eager className="size-11 rounded-sm" />
      ) : (
        <span className={cn("grid size-11 shrink-0 place-items-center rounded-sm border font-display text-xl font-semibold", light ? "border-gold/70 text-gold" : "border-gold bg-primary text-gold")}>
          {initials}
        </span>
      )}
      <span className="min-w-0 leading-none">
        <span className={cn("block truncate font-display text-2xl font-semibold tracking-wide", light ? "text-ivory" : "text-primary")}>{settings.siteName}</span>
        {compact ? null : (
          <span className={cn("mt-1 block truncate text-[10px] uppercase tracking-[0.3em]", light ? "text-ivory/60" : "text-muted-foreground")}>{settings.tagline}</span>
        )}
      </span>
    </span>
  );
}
