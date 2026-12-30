import { useEffect, useRef, useState } from "react";

import { FALLBACK_IMAGE } from "@/lib/data";
import { cn } from "@/lib/utils";

/** Image that always covers its box and swaps to a branded placeholder when the source fails. */
export function SmartImage({
  src,
  alt,
  className,
  eager = false,
}: {
  src: string | undefined;
  alt: string;
  className?: string;
  eager?: boolean;
}) {
  const ref = useRef<HTMLImageElement>(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    const el = ref.current;
    // Covers an error that fired before the page became interactive.
    setFailed(Boolean(el && el.complete && el.naturalWidth === 0));
  }, [src]);

  return (
    <img
      ref={ref}
      src={failed || !src ? FALLBACK_IMAGE : src}
      alt={alt}
      loading={eager ? "eager" : "lazy"}
      fetchPriority={eager ? "high" : "auto"}
      decoding="async"
      onError={() => setFailed(true)}
      className={cn("object-cover", className)}
    />
  );
}
