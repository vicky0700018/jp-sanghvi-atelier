import { useStore } from "@/lib/store";
import { cn } from "@/lib/utils";

import { SmartImage } from "./SmartImage";

export function Logo({ light = false, compact = false }: { light?: boolean; compact?: boolean }) {
  const { settings } = useStore();
  const initials = settings.siteName.split(/\s+/).map((w) => w[0] ?? "").join("").slice(0, 2).toUpperCase() || "JP";
  return (
    <span
      className={cn(
        "flex items-center",
        compact ? "flex-col gap-0.5 text-center sm:flex-row sm:gap-3 sm:text-left" : "gap-2.5 sm:gap-3",
      )}
    >
      {settings.logo ? (
        <SmartImage
          src={settings.logo}
          alt=""
          eager
          className={cn("rounded-sm", compact ? "size-6 sm:size-11" : "size-9 sm:size-11")}
        />
      ) : (
        <span
          className={cn(
            "grid shrink-0 place-items-center rounded-sm border font-display font-semibold",
            compact ? "size-6 text-[11px] sm:size-11 sm:text-xl" : "size-9 text-lg sm:size-11 sm:text-xl",
            light ? "border-gold/70 text-gold" : "border-gold bg-primary text-gold",
          )}
        >
          {initials}
        </span>
      )}
      <span className="min-w-0 leading-none">
        <span
          className={cn(
            "block font-display font-semibold tracking-wide",
            compact ? "whitespace-nowrap text-[15px] leading-none sm:truncate sm:text-2xl" : "truncate text-xl sm:text-2xl",
            light ? "text-ivory" : "text-primary",
          )}
        >
          {settings.siteName}
        </span>
        {compact ? null : (
          <span className={cn("mt-1 block truncate text-[10px] uppercase tracking-[0.3em]", light ? "text-ivory/60" : "text-muted-foreground")}>{settings.tagline}</span>
        )}
      </span>
    </span>
  );
}
