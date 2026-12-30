import { Minus, Plus } from "lucide-react";

import { clampQty } from "@/lib/rules";
import { cn } from "@/lib/utils";

export function QtyInput({
  value,
  onChange,
  step,
  max,
  unit,
  size = "md",
}: {
  value: number;
  onChange: (qty: number) => void;
  step: number;
  max: number;
  unit: "metre" | "piece";
  size?: "sm" | "md";
}) {
  const set = (n: number) => onChange(clampQty(n, max, step));
  const btn = cn(
    "grid place-items-center text-foreground transition-colors hover:bg-muted disabled:opacity-40",
    size === "sm" ? "size-9" : "size-11",
  );
  return (
    <div className="inline-flex items-center rounded-md border border-input bg-card">
      <button type="button" className={btn} onClick={() => set(value - step)} disabled={value <= step} aria-label="Decrease quantity">
        <Minus className="size-4" />
      </button>
      <input
        type="number"
        inputMode="decimal"
        aria-label={unit === "metre" ? "Quantity in metres" : "Quantity"}
        value={value}
        min={step}
        max={max}
        step={step}
        onChange={(e) => {
          const n = Number(e.target.value);
          if (Number.isFinite(n) && n > 0) set(n);
        }}
        className={cn(
          "border-x border-input bg-transparent text-center text-sm font-medium outline-hidden [appearance:textfield] [&::-webkit-inner-spin-button]:appearance-none",
          size === "sm" ? "h-9 w-14" : "h-11 w-16",
        )}
      />
      <button type="button" className={btn} onClick={() => set(value + step)} disabled={value >= max} aria-label="Increase quantity">
        <Plus className="size-4" />
      </button>
      <span className="px-3 text-xs text-muted-foreground">{unit === "metre" ? "m" : "pc"}</span>
    </div>
  );
}
