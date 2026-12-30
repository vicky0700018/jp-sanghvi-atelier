import { ImagePlus, Trash2, Upload } from "lucide-react";
import { useRef, useState, type ChangeEvent } from "react";
import { toast } from "sonner";

import { SmartImage } from "@/components/site/SmartImage";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { IMAGE_LIBRARY, type EnquiryStatus, type OrderStatus } from "@/lib/data";
import { cn } from "@/lib/utils";

export const selectCls =
  "h-9 rounded-md border border-input bg-card px-2.5 text-sm outline-hidden focus:ring-1 focus:ring-ring";

export const uid = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 7);

export function StatusBadge({ status }: { status: OrderStatus | EnquiryStatus }) {
  const tones: Record<string, string> = {
    Pending: "border-gold/50 bg-gold/15 text-gold-deep",
    Confirmed: "border-secondary/40 bg-secondary/10 text-secondary",
    Processing: "border-primary/30 bg-primary/10 text-primary",
    Shipped: "border-secondary/50 bg-secondary/15 text-secondary",
    Delivered: "border-success/40 bg-success/15 text-success",
    Contacted: "border-secondary/40 bg-secondary/10 text-secondary",
    Completed: "border-success/40 bg-success/15 text-success",
    Cancelled: "border-destructive/40 bg-destructive/10 text-destructive",
  };
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-medium",
        tones[status] ?? "border-border bg-muted text-foreground",
      )}
    >
      {status}
    </span>
  );
}

export function ConfirmDeleteDialog({
  open,
  onOpenChange,
  title,
  description,
  confirmLabel = "Delete",
  onConfirm,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  title: string;
  description: string;
  confirmLabel?: string;
  onConfirm: () => void;
}) {
  return (
    <AlertDialog open={open} onOpenChange={onOpenChange}>
      <AlertDialogContent className="w-[calc(100%-1.5rem)] max-w-md rounded-lg bg-card">
        <AlertDialogHeader>
          <AlertDialogTitle className="font-display text-2xl text-primary">{title}</AlertDialogTitle>
          <AlertDialogDescription>{description}</AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel>Cancel</AlertDialogCancel>
          <AlertDialogAction
            onClick={onConfirm}
            className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
          >
            {confirmLabel}
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}

/** Compress uploaded local image to a lightweight JPEG data URL for safe localStorage persistence. */
function readCompressedImage(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error("Could not read file"));
    reader.onload = () => {
      const result = String(reader.result ?? "");
      if (file.type === "image/svg+xml" || result.length < 180_000) {
        resolve(result);
        return;
      }
      const img = new Image();
      img.onerror = () => resolve(result);
      img.onload = () => {
        const maxDim = 960;
        const scale = Math.min(1, maxDim / Math.max(img.width, img.height));
        const canvas = document.createElement("canvas");
        canvas.width = Math.max(1, Math.round(img.width * scale));
        canvas.height = Math.max(1, Math.round(img.height * scale));
        const ctx = canvas.getContext("2d");
        if (!ctx) {
          resolve(result);
          return;
        }
        ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
        resolve(canvas.toDataURL("image/jpeg", 0.82));
      };
      img.src = result;
    };
    reader.readAsDataURL(file);
  });
}

export function ImagePickerField({
  label,
  value,
  onChange,
  allowClear = false,
}: {
  label: string;
  value: string;
  onChange: (src: string) => void;
  allowClear?: boolean;
}) {
  const [libraryOpen, setLibraryOpen] = useState(false);
  const fileRef = useRef<HTMLInputElement>(null);

  const handleFile = async (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = "";
    if (!file) return;
    if (!file.type.startsWith("image/")) {
      toast.error("Please select an image file.");
      return;
    }
    try {
      const dataUrl = await readCompressedImage(file);
      onChange(dataUrl);
      toast.success("Image loaded");
    } catch {
      toast.error("Could not load selected image.");
    }
  };

  return (
    <div className="space-y-2">
      <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">{label}</p>
      <div className="flex flex-wrap items-center gap-3 rounded-lg border bg-background p-3">
        <div className="size-16 shrink-0 overflow-hidden rounded-md border bg-muted">
          {value ? (
            <SmartImage src={value} alt="" className="size-full" />
          ) : (
            <div className="grid size-full place-items-center text-[10px] text-muted-foreground">None</div>
          )}
        </div>
        <div className="min-w-0 flex-1 space-y-2">
          <Input
            value={value}
            onChange={(e) => onChange(e.target.value)}
            placeholder="/images/... or https://..."
            className="h-9 text-xs"
          />
          <div className="flex flex-wrap gap-2">
            <Button type="button" variant="outline" size="sm" onClick={() => setLibraryOpen(true)}>
              <ImagePlus /> Choose from Library
            </Button>
            <Button type="button" variant="outline" size="sm" onClick={() => fileRef.current?.click()}>
              <Upload /> Upload Image
            </Button>
            {allowClear && value ? (
              <Button type="button" variant="ghost" size="sm" onClick={() => onChange("")}>
                <Trash2 /> Clear
              </Button>
            ) : null}
          </div>
          <input ref={fileRef} type="file" accept="image/*" className="hidden" onChange={handleFile} />
        </div>
      </div>

      <Dialog open={libraryOpen} onOpenChange={setLibraryOpen}>
        <DialogContent className="max-h-[85dvh] w-[calc(100%-1.5rem)] max-w-3xl overflow-y-auto bg-card">
          <DialogHeader>
            <DialogTitle className="font-display text-2xl text-primary">Select Showroom Image</DialogTitle>
            <DialogDescription>Choose from bundled high-resolution textile and fashion photographs.</DialogDescription>
          </DialogHeader>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4">
            {IMAGE_LIBRARY.map((item) => (
              <button
                key={item.src}
                type="button"
                onClick={() => {
                  onChange(item.src);
                  setLibraryOpen(false);
                }}
                className={cn(
                  "group overflow-hidden rounded-md border text-left transition-all hover:border-gold",
                  value === item.src && "ring-2 ring-gold",
                )}
              >
                <div className="aspect-[4/3] overflow-hidden bg-muted">
                  <SmartImage src={item.src} alt={item.label} className="size-full transition-transform group-hover:scale-105" />
                </div>
                <p className="truncate px-2 py-1.5 text-xs font-medium text-foreground">{item.label}</p>
              </button>
            ))}
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
