import { Link } from "@tanstack/react-router";
import { ExternalLink, Eye, Pencil, Plus, Search, Trash2, X } from "lucide-react";
import { useMemo, useState, type FormEvent } from "react";
import { toast } from "sonner";

import { Field } from "@/components/site/Field";
import { SmartImage } from "@/components/site/SmartImage";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Switch } from "@/components/ui/switch";
import { Textarea } from "@/components/ui/textarea";
import { FALLBACK_IMAGE, SECTION_LABEL, SECTIONS, type Product, type Section, type Unit } from "@/lib/data";
import { discountPercent, formatINR } from "@/lib/rules";
import { useStore } from "@/lib/store";

import { ConfirmDeleteDialog, ImagePickerField, selectCls, uid } from "./AdminShared";

type ProductDraft = {
  name: string;
  brand: string;
  section: Section;
  category: string;
  price: string;
  mrp: string;
  stock: string;
  unit: Unit;
  wholesale: boolean;
  featured: boolean;
  bestseller: boolean;
  isNew: boolean;
  description: string;
  details: string;
  colours: string;
  sizes: string;
  images: string[];
};

const makeBlankDraft = (defaultBrand: string, defaultCategory: string): ProductDraft => ({
  name: "",
  brand: defaultBrand,
  section: "fabrics",
  category: defaultCategory,
  price: "",
  mrp: "",
  stock: "20",
  unit: "metre",
  wholesale: true,
  featured: false,
  bestseller: false,
  isNew: true,
  description: "",
  details: "",
  colours: "",
  sizes: "",
  images: ["/images/giza-cotton.jpg"],
});

function toDraft(p: Product): ProductDraft {
  return {
    name: p.name,
    brand: p.brand,
    section: p.section,
    category: p.category,
    price: String(p.price),
    mrp: String(p.mrp),
    stock: String(p.stock),
    unit: p.unit,
    wholesale: p.wholesale,
    featured: p.featured,
    bestseller: p.bestseller,
    isNew: p.isNew,
    description: p.description,
    details: p.details,
    colours: p.colours.join(", "),
    sizes: p.sizes.join(", "),
    images: p.images.length > 0 ? [...p.images] : [FALLBACK_IMAGE],
  };
}

export function AdminProducts() {
  const { products, categories, brands, categoryName, set } = useStore();
  const [query, setQuery] = useState("");
  const [sectionFilter, setSectionFilter] = useState<string>("all");
  const [stockFilter, setStockFilter] = useState<string>("all");
  const [viewing, setViewing] = useState<Product | null>(null);
  const [deleting, setDeleting] = useState<Product | null>(null);
  const [editing, setEditing] = useState<Product | null>(null);
  const [formOpen, setFormOpen] = useState(false);

  const defaultBrand = brands[0]?.name ?? "JP Sanghvi Select";
  const defaultCat = categories.find((c) => c.section === "fabrics")?.id ?? categories[0]?.id ?? "";
  const [draft, setDraft] = useState<ProductDraft>(() => makeBlankDraft(defaultBrand, defaultCat));
  const [errors, setErrors] = useState<Partial<Record<keyof ProductDraft, string>>>({});

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return products.filter((p) => {
      if (sectionFilter !== "all" && p.section !== sectionFilter) return false;
      if (stockFilter === "in" && p.stock <= 0) return false;
      if (stockFilter === "out" && p.stock > 0) return false;
      if (stockFilter === "featured" && !p.featured) return false;
      if (!q) return true;
      return (
        p.name.toLowerCase().includes(q) ||
        p.brand.toLowerCase().includes(q) ||
        categoryName(p.category).toLowerCase().includes(q)
      );
    });
  }, [products, query, sectionFilter, stockFilter, categoryName]);

  const sectionCategories = useMemo(
    () => categories.filter((c) => c.section === draft.section),
    [categories, draft.section],
  );

  const openAdd = () => {
    setEditing(null);
    setDraft(makeBlankDraft(defaultBrand, defaultCat));
    setErrors({});
    setFormOpen(true);
  };

  const openEdit = (p: Product) => {
    setEditing(p);
    setDraft(toDraft(p));
    setErrors({});
    setFormOpen(true);
  };

  const handleSectionChange = (sec: Section) => {
    const firstCat = categories.find((c) => c.section === sec)?.id ?? "";
    setDraft((d) => ({
      ...d,
      section: sec,
      category: categories.some((c) => c.id === d.category && c.section === sec) ? d.category : firstCat,
      unit: sec === "fabrics" ? "metre" : d.unit,
    }));
  };

  const saveProduct = (e: FormEvent) => {
    e.preventDefault();
    const nextErr: Partial<Record<keyof ProductDraft, string>> = {};
    const price = Number(draft.price);
    const mrp = draft.mrp.trim() ? Number(draft.mrp) : price;
    const stock = Number(draft.stock);
    if (draft.name.trim().length < 2) nextErr.name = "Enter a product name.";
    if (!draft.brand.trim()) nextErr.brand = "Select a brand.";
    if (!draft.category.trim()) nextErr.category = "Select a category.";
    if (!Number.isFinite(price) || price <= 0) nextErr.price = "Enter a valid selling price.";
    if (!Number.isFinite(mrp) || mrp < price) nextErr.mrp = "MRP must be equal to or greater than price.";
    if (!Number.isFinite(stock) || stock < 0) nextErr.stock = "Enter valid stock (0 or more).";
    if (draft.description.trim().length < 5) nextErr.description = "Enter a product description.";
    setErrors(nextErr);
    if (Object.keys(nextErr).length > 0) return;

    const cleanImages = draft.images.map((s) => s.trim()).filter(Boolean);
    const record: Product = {
      id: editing?.id ?? `p-${uid()}`,
      name: draft.name.trim(),
      brand: draft.brand.trim(),
      section: draft.section,
      category: draft.category,
      price: Math.round(price),
      mrp: Math.round(mrp),
      stock: Number(stock),
      unit: draft.unit,
      wholesale: draft.wholesale,
      featured: draft.featured,
      bestseller: draft.bestseller,
      isNew: draft.isNew,
      description: draft.description.trim(),
      details: draft.details.trim() || "Premium quality assured by JP Sanghvi",
      colours: draft.colours.split(",").map((s) => s.trim()).filter(Boolean),
      sizes: draft.sizes.split(",").map((s) => s.trim()).filter(Boolean),
      images: cleanImages.length > 0 ? cleanImages : [FALLBACK_IMAGE],
    };

    if (editing) {
      set("products", (list) => list.map((p) => (p.id === editing.id ? record : p)));
      toast.success("Product updated");
    } else {
      set("products", (list) => [record, ...list]);
      toast.success("Product added");
    }
    setFormOpen(false);
  };

  const confirmDelete = () => {
    if (!deleting) return;
    const id = deleting.id;
    set("products", (list) => list.filter((p) => p.id !== id));
    set("cart", (c) => c.filter((item) => item.productId !== id));
    set("wishlist", (w) => w.filter((pid) => pid !== id));
    toast.success(`Deleted ${deleting.name}`);
    setDeleting(null);
  };

  const toggleFlag = (id: string, key: "featured" | "bestseller" | "wholesale") => {
    set("products", (list) => list.map((p) => (p.id === id ? { ...p, [key]: !p[key] } : p)));
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-3xl font-medium text-primary">Product Management</h2>
          <p className="text-sm text-muted-foreground">Add, edit, price, stock and feature products across all collections.</p>
        </div>
        <Button onClick={openAdd}>
          <Plus /> Add Product
        </Button>
      </div>

      {/* Filters */}
      <div className="grid grid-cols-1 gap-3 rounded-lg border bg-card p-4 sm:grid-cols-2 lg:grid-cols-4">
        <div className="relative sm:col-span-2">
          <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search by product, brand or category..."
            className="pl-9"
          />
        </div>
        <select aria-label="Filter by collection" className={selectCls} value={sectionFilter} onChange={(e) => setSectionFilter(e.target.value)}>
          <option value="all">All Collections</option>
          {SECTIONS.map((s) => (
            <option key={s} value={s}>{SECTION_LABEL[s]}</option>
          ))}
        </select>
        <select aria-label="Filter by stock or badge" className={selectCls} value={stockFilter} onChange={(e) => setStockFilter(e.target.value)}>
          <option value="all">All Stock ({products.length})</option>
          <option value="in">In Stock</option>
          <option value="out">Out of Stock</option>
          <option value="featured">Featured Only</option>
        </select>
      </div>

      {/* Product Table */}
      <div className="overflow-hidden rounded-lg border bg-card">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[820px] text-left text-sm">
            <thead className="border-b bg-muted/40 text-xs uppercase tracking-wider text-muted-foreground">
              <tr>
                <th className="px-4 py-3">Product</th>
                <th className="px-3 py-3">Brand / Category</th>
                <th className="px-3 py-3">Price</th>
                <th className="px-3 py-3">Stock</th>
                <th className="px-3 py-3">Featured</th>
                <th className="px-3 py-3">Wholesale</th>
                <th className="px-4 py-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y">
              {filtered.length === 0 ? (
                <tr>
                  <td colSpan={7} className="py-12 text-center text-muted-foreground">
                    No products match your search.
                  </td>
                </tr>
              ) : (
                filtered.map((p) => {
                  const off = discountPercent(p.price, p.mrp);
                  return (
                    <tr key={p.id} className="hover:bg-muted/20">
                      <td className="px-4 py-3">
                        <div className="flex items-center gap-3">
                          <SmartImage src={p.images[0]} alt="" className="size-12 shrink-0 rounded-md border bg-muted" />
                          <div className="min-w-0">
                            <p className="max-w-[240px] truncate font-medium text-foreground">{p.name}</p>
                            <p className="text-xs text-muted-foreground">{SECTION_LABEL[p.section]}</p>
                          </div>
                        </div>
                      </td>
                      <td className="px-3 py-3">
                        <p className="font-medium">{p.brand}</p>
                        <p className="text-xs text-muted-foreground">{categoryName(p.category)}</p>
                      </td>
                      <td className="px-3 py-3 whitespace-nowrap">
                        <p className="font-medium text-primary">{formatINR(p.price)} / {p.unit === "metre" ? "m" : "pc"}</p>
                        {off > 0 ? <p className="text-xs text-muted-foreground line-through">{formatINR(p.mrp)} ({off}% off)</p> : null}
                      </td>
                      <td className="px-3 py-3">
                        <span className={p.stock <= 0 ? "font-medium text-destructive" : "font-medium text-success"}>
                          {p.stock} {p.unit === "metre" ? "m" : "pcs"}
                        </span>
                      </td>
                      <td className="px-3 py-3">
                        <Switch aria-label={`Toggle featured for ${p.name}`} checked={p.featured} onCheckedChange={() => toggleFlag(p.id, "featured")} />
                      </td>
                      <td className="px-3 py-3">
                        <Switch aria-label={`Toggle wholesale for ${p.name}`} checked={p.wholesale} onCheckedChange={() => toggleFlag(p.id, "wholesale")} />
                      </td>
                      <td className="px-4 py-3 text-right">
                        <div className="inline-flex items-center gap-1">
                          <Button type="button" variant="ghost" size="icon-sm" aria-label={`View ${p.name}`} onClick={() => setViewing(p)}>
                            <Eye className="size-4" />
                          </Button>
                          <Button type="button" variant="ghost" size="icon-sm" aria-label={`Edit ${p.name}`} onClick={() => openEdit(p)}>
                            <Pencil className="size-4" />
                          </Button>
                          <Button type="button" variant="ghost" size="icon-sm" className="text-destructive hover:text-destructive" aria-label={`Delete ${p.name}`} onClick={() => setDeleting(p)}>
                            <Trash2 className="size-4" />
                          </Button>
                        </div>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* View Product Dialog */}
      <Dialog open={Boolean(viewing)} onOpenChange={(o) => (!o ? setViewing(null) : undefined)}>
        <DialogContent className="max-h-[90dvh] w-[calc(100%-1.5rem)] max-w-2xl overflow-y-auto bg-card">
          {viewing ? (
            <>
              <DialogHeader>
                <p className="eyebrow">{viewing.brand} · {categoryName(viewing.category)}</p>
                <DialogTitle className="font-display text-3xl font-medium text-primary">{viewing.name}</DialogTitle>
                <DialogDescription>{SECTION_LABEL[viewing.section]}</DialogDescription>
              </DialogHeader>
              <div className="grid gap-5 sm:grid-cols-[200px_minmax(0,1fr)]">
                <div className="space-y-2">
                  <SmartImage src={viewing.images[0]} alt={viewing.name} className="aspect-[4/5] w-full rounded-md border" />
                  {viewing.images.length > 1 ? (
                    <div className="grid grid-cols-3 gap-1.5">
                      {viewing.images.slice(1).map((src, i) => (
                        <SmartImage key={src + i} src={src} alt="" className="aspect-square w-full rounded-sm border" />
                      ))}
                    </div>
                  ) : null}
                </div>
                <div className="space-y-3 text-sm">
                  <div className="flex flex-wrap items-baseline gap-2">
                    <span className="text-2xl font-semibold text-primary">{formatINR(viewing.price)}</span>
                    {viewing.mrp > viewing.price ? <span className="text-muted-foreground line-through">{formatINR(viewing.mrp)}</span> : null}
                    <span className="text-xs text-muted-foreground">per {viewing.unit}</span>
                  </div>
                  <p className="text-muted-foreground">{viewing.description}</p>
                  <p><span className="font-medium">Details:</span> {viewing.details}</p>
                  <p><span className="font-medium">Stock:</span> {viewing.stock} {viewing.unit === "metre" ? "metres" : "pieces"}</p>
                  {viewing.colours.length > 0 ? <p><span className="font-medium">Colours:</span> {viewing.colours.join(", ")}</p> : null}
                  {viewing.sizes.length > 0 ? <p><span className="font-medium">Sizes:</span> {viewing.sizes.join(", ")}</p> : null}
                  <div className="flex flex-wrap gap-2 pt-2">
                    <Button asChild variant="outline" size="sm">
                      <Link to="/product/$id" params={{ id: viewing.id }}>
                        Open Public Page <ExternalLink />
                      </Link>
                    </Button>
                    <Button size="sm" onClick={() => { const p = viewing; setViewing(null); openEdit(p); }}>
                      <Pencil /> Edit Product
                    </Button>
                  </div>
                </div>
              </div>
            </>
          ) : null}
        </DialogContent>
      </Dialog>

      {/* Add / Edit Product Dialog */}
      <Dialog open={formOpen} onOpenChange={setFormOpen}>
        <DialogContent className="max-h-[92dvh] w-[calc(100%-1.5rem)] max-w-3xl overflow-y-auto bg-card">
          <DialogHeader>
            <DialogTitle className="font-display text-3xl font-medium text-primary">
              {editing ? "Edit Product" : "Add New Product"}
            </DialogTitle>
            <DialogDescription>Changes save immediately to browser storage and reflect on the storefront.</DialogDescription>
          </DialogHeader>
          <form onSubmit={saveProduct} noValidate className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <Field label="Product Name" htmlFor="p-name" error={errors.name} required className="sm:col-span-2">
              <Input id="p-name" value={draft.name} onChange={(e) => setDraft({ ...draft, name: e.target.value })} />
            </Field>
            <Field label="Collection Section" htmlFor="p-section" required>
              <select id="p-section" className={`${selectCls} w-full h-10`} value={draft.section} onChange={(e) => handleSectionChange(e.target.value as Section)}>
                {SECTIONS.map((s) => (
                  <option key={s} value={s}>{SECTION_LABEL[s]}</option>
                ))}
              </select>
            </Field>
            <Field label="Category" htmlFor="p-cat" error={errors.category} required>
              <select id="p-cat" className={`${selectCls} w-full h-10`} value={draft.category} onChange={(e) => setDraft({ ...draft, category: e.target.value })}>
                {(sectionCategories.length > 0 ? sectionCategories : categories).map((c) => (
                  <option key={c.id} value={c.id}>{c.name}</option>
                ))}
              </select>
            </Field>
            <Field label="Brand" htmlFor="p-brand" error={errors.brand} required>
              <select id="p-brand" className={`${selectCls} w-full h-10`} value={draft.brand} onChange={(e) => setDraft({ ...draft, brand: e.target.value })}>
                {brands.map((b) => (
                  <option key={b.id} value={b.name}>{b.name}</option>
                ))}
              </select>
            </Field>
            <Field label="Unit" htmlFor="p-unit" required>
              <select id="p-unit" className={`${selectCls} w-full h-10`} value={draft.unit} onChange={(e) => setDraft({ ...draft, unit: e.target.value as Unit })}>
                <option value="metre">Metre (Fabric)</option>
                <option value="piece">Piece (Garment / Linen / Perfume)</option>
              </select>
            </Field>
            <Field label="Selling Price (₹)" htmlFor="p-price" error={errors.price} required>
              <Input id="p-price" type="number" min="1" value={draft.price} onChange={(e) => setDraft({ ...draft, price: e.target.value })} />
            </Field>
            <Field label="MRP / Regular Price (₹)" htmlFor="p-mrp" error={errors.mrp}>
              <Input id="p-mrp" type="number" min="1" value={draft.mrp} onChange={(e) => setDraft({ ...draft, mrp: e.target.value })} placeholder="Same as price if no discount" />
            </Field>
            <Field label="Available Stock" htmlFor="p-stock" error={errors.stock} required>
              <Input id="p-stock" type="number" min="0" step={draft.unit === "metre" ? "0.5" : "1"} value={draft.stock} onChange={(e) => setDraft({ ...draft, stock: e.target.value })} />
            </Field>
            <Field label="Available Colours (comma separated)" htmlFor="p-colours">
              <Input id="p-colours" value={draft.colours} onChange={(e) => setDraft({ ...draft, colours: e.target.value })} placeholder="Ivory, Navy, Gold" />
            </Field>
            <Field label="Sizes / Dimensions (comma separated)" htmlFor="p-sizes" className="sm:col-span-2">
              <Input id="p-sizes" value={draft.sizes} onChange={(e) => setDraft({ ...draft, sizes: e.target.value })} placeholder="S, M, L, XL (optional)" />
            </Field>
            <Field label="Description" htmlFor="p-desc" error={errors.description} required className="sm:col-span-2">
              <Textarea id="p-desc" rows={3} value={draft.description} onChange={(e) => setDraft({ ...draft, description: e.target.value })} />
            </Field>
            <Field label="Fabric / Product Details (separate points with ·)" htmlFor="p-details" className="sm:col-span-2">
              <Input id="p-details" value={draft.details} onChange={(e) => setDraft({ ...draft, details: e.target.value })} placeholder='100% Giza cotton · 58" width · Machine washable' />
            </Field>

            <div className="grid grid-cols-2 gap-3 rounded-lg border bg-background p-4 sm:col-span-2 sm:grid-cols-4">
              {(
                [
                  ["featured", "Featured"],
                  ["bestseller", "Best Seller"],
                  ["isNew", "New Arrival"],
                  ["wholesale", "Wholesale"],
                ] as const
              ).map(([key, label]) => (
                <label key={key} className="flex items-center justify-between gap-2 text-sm">
                  <span>{label}</span>
                  <Switch checked={draft[key]} onCheckedChange={(v) => setDraft({ ...draft, [key]: v })} />
                </label>
              ))}
            </div>

            <div className="space-y-3 sm:col-span-2">
              <div className="flex items-center justify-between">
                <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">Product Images</p>
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={() => setDraft({ ...draft, images: [...draft.images, "/images/fabric-display.jpg"] })}
                >
                  <Plus /> Add Gallery Image
                </Button>
              </div>
              {draft.images.map((imgUrl, idx) => (
                <div key={idx} className="relative rounded-lg border p-3">
                  <div className="mb-2 flex items-center justify-between">
                    <span className="text-xs font-medium text-primary">{idx === 0 ? "Primary Image" : `Gallery Image ${idx + 1}`}</span>
                    {draft.images.length > 1 ? (
                      <Button
                        type="button"
                        variant="ghost"
                        size="xs"
                        onClick={() => setDraft({ ...draft, images: draft.images.filter((_, i) => i !== idx) })}
                      >
                        <X /> Remove
                      </Button>
                    ) : null}
                  </div>
                  <ImagePickerField
                    label=""
                    value={imgUrl}
                    onChange={(src) =>
                      setDraft({
                        ...draft,
                        images: draft.images.map((item, i) => (i === idx ? src : item)),
                      })
                    }
                  />
                </div>
              ))}
            </div>

            <div className="flex justify-end gap-2 pt-2 sm:col-span-2">
              <Button type="button" variant="outline" onClick={() => setFormOpen(false)}>Cancel</Button>
              <Button type="submit">{editing ? "Save Changes" : "Create Product"}</Button>
            </div>
          </form>
        </DialogContent>
      </Dialog>

      <ConfirmDeleteDialog
        open={Boolean(deleting)}
        onOpenChange={(o) => (!o ? setDeleting(null) : undefined)}
        title="Delete Product?"
        description={`Are you sure you want to delete "${deleting?.name}"? This will also remove it from any active cart or wishlist.`}
        onConfirm={confirmDelete}
      />
    </div>
  );
}
