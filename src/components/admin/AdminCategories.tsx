import { Pencil, Plus, Search, Trash2 } from "lucide-react";
import { useMemo, useState, type FormEvent } from "react";
import { toast } from "sonner";

import { Field } from "@/components/site/Field";
import { SmartImage } from "@/components/site/SmartImage";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Switch } from "@/components/ui/switch";
import { Textarea } from "@/components/ui/textarea";
import { SECTION_LABEL, SECTIONS, type Category, type Section } from "@/lib/data";
import { useStore } from "@/lib/store";

import { ConfirmDeleteDialog, ImagePickerField, selectCls, uid } from "./AdminShared";

type CatDraft = {
  name: string;
  section: Section;
  image: string;
  description: string;
  enabled: boolean;
};

const blankCat: CatDraft = {
  name: "",
  section: "fabrics",
  image: "/images/giza-cotton.jpg",
  description: "",
  enabled: true,
};

export function AdminCategories() {
  const { categories, products, set } = useStore();
  const [query, setQuery] = useState("");
  const [sectionFilter, setSectionFilter] = useState<string>("all");
  const [editing, setEditing] = useState<Category | null>(null);
  const [deleting, setDeleting] = useState<Category | null>(null);
  const [formOpen, setFormOpen] = useState(false);
  const [draft, setDraft] = useState<CatDraft>(blankCat);
  const [errors, setErrors] = useState<{ name?: string; description?: string }>({});

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return categories.filter((c) => {
      if (sectionFilter !== "all" && c.section !== sectionFilter) return false;
      if (!q) return true;
      return c.name.toLowerCase().includes(q) || c.description.toLowerCase().includes(q);
    });
  }, [categories, query, sectionFilter]);

  const openAdd = () => {
    setEditing(null);
    setDraft(blankCat);
    setErrors({});
    setFormOpen(true);
  };

  const openEdit = (c: Category) => {
    setEditing(c);
    setDraft({
      name: c.name,
      section: c.section,
      image: c.image,
      description: c.description,
      enabled: c.enabled,
    });
    setErrors({});
    setFormOpen(true);
  };

  const save = (e: FormEvent) => {
    e.preventDefault();
    const nextErr: { name?: string; description?: string } = {};
    if (draft.name.trim().length < 2) nextErr.name = "Enter a category name.";
    if (draft.description.trim().length < 4) nextErr.description = "Enter a short description.";
    setErrors(nextErr);
    if (Object.keys(nextErr).length > 0) return;

    if (editing) {
      set("categories", (list) =>
        list.map((c) =>
          c.id === editing.id
            ? {
                ...c,
                name: draft.name.trim(),
                section: draft.section,
                image: draft.image.trim() || "/images/giza-cotton.jpg",
                description: draft.description.trim(),
                enabled: draft.enabled,
              }
            : c,
        ),
      );
      toast.success("Category updated");
    } else {
      const slug =
        draft.name
          .trim()
          .toLowerCase()
          .replace(/[^a-z0-9]+/g, "-")
          .replace(/^-|-$/g, "") || `cat-${uid()}`;
      const uniqueId = categories.some((c) => c.id === slug) ? `${slug}-${uid().slice(0, 3)}` : slug;
      set("categories", (list) => [
        ...list,
        {
          id: uniqueId,
          name: draft.name.trim(),
          section: draft.section,
          image: draft.image.trim() || "/images/giza-cotton.jpg",
          description: draft.description.trim(),
          enabled: draft.enabled,
        },
      ]);
      toast.success("Category added");
    }
    setFormOpen(false);
  };

  const confirmDelete = () => {
    if (!deleting) return;
    set("categories", (list) => list.filter((c) => c.id !== deleting.id));
    toast.success(`Deleted ${deleting.name}`);
    setDeleting(null);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-3xl font-medium text-primary">Category Management</h2>
          <p className="text-sm text-muted-foreground">Manage collection categories, images, descriptions and storefront visibility.</p>
        </div>
        <Button onClick={openAdd}>
          <Plus /> Add Category
        </Button>
      </div>

      <div className="grid grid-cols-1 gap-3 rounded-lg border bg-card p-4 sm:grid-cols-3">
        <div className="relative sm:col-span-2">
          <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
          <Input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search categories..." className="pl-9" />
        </div>
        <select aria-label="Filter by collection" className={selectCls} value={sectionFilter} onChange={(e) => setSectionFilter(e.target.value)}>
          <option value="all">All Collections</option>
          {SECTIONS.map((s) => (
            <option key={s} value={s}>{SECTION_LABEL[s]}</option>
          ))}
        </select>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {filtered.map((c) => {
          const count = products.filter((p) => p.category === c.id).length;
          return (
            <div key={c.id} className="flex min-w-0 flex-col overflow-hidden rounded-lg border bg-card">
              <div className="flex gap-4 p-4">
                <SmartImage src={c.image} alt={c.name} className="size-20 shrink-0 rounded-md border bg-muted" />
                <div className="min-w-0 flex-1">
                  <div className="flex items-start justify-between gap-2">
                    <div className="min-w-0">
                      <p className="text-[11px] uppercase tracking-wider text-gold-deep">{SECTION_LABEL[c.section]}</p>
                      <h3 className="font-display text-xl font-medium leading-snug text-primary">{c.name}</h3>
                    </div>
                    <Switch
                      aria-label={`Enable ${c.name}`}
                      checked={c.enabled}
                      onCheckedChange={(v) =>
                        set("categories", (list) => list.map((x) => (x.id === c.id ? { ...x, enabled: v } : x)))
                      }
                    />
                  </div>
                  <p className="mt-1 line-clamp-2 text-xs text-muted-foreground">{c.description}</p>
                </div>
              </div>
              <div className="mt-auto flex items-center justify-between border-t bg-muted/20 px-4 py-2.5 text-xs">
                <span className="text-muted-foreground">
                  {count} {count === 1 ? "product" : "products"} · {c.enabled ? "Enabled" : "Disabled"}
                </span>
                <div className="flex items-center gap-1">
                  <Button type="button" variant="ghost" size="icon-sm" aria-label={`Edit ${c.name}`} onClick={() => openEdit(c)}>
                    <Pencil className="size-4" />
                  </Button>
                  <Button type="button" variant="ghost" size="icon-sm" className="text-destructive hover:text-destructive" aria-label={`Delete ${c.name}`} onClick={() => setDeleting(c)}>
                    <Trash2 className="size-4" />
                  </Button>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <Dialog open={formOpen} onOpenChange={setFormOpen}>
        <DialogContent className="max-h-[90dvh] w-[calc(100%-1.5rem)] max-w-xl overflow-y-auto bg-card">
          <DialogHeader>
            <DialogTitle className="font-display text-3xl font-medium text-primary">
              {editing ? "Edit Category" : "Add Category"}
            </DialogTitle>
            <DialogDescription>Disabling a category hides it and its items from public collection pages.</DialogDescription>
          </DialogHeader>
          <form onSubmit={save} noValidate className="space-y-4">
            <Field label="Category Name" htmlFor="c-name" error={errors.name} required>
              <Input id="c-name" value={draft.name} onChange={(e) => setDraft({ ...draft, name: e.target.value })} />
            </Field>
            <Field label="Collection Section" htmlFor="c-sec" required>
              <select id="c-sec" className={`${selectCls} w-full h-10`} value={draft.section} onChange={(e) => setDraft({ ...draft, section: e.target.value as Section })}>
                {SECTIONS.map((s) => (
                  <option key={s} value={s}>{SECTION_LABEL[s]}</option>
                ))}
              </select>
            </Field>
            <Field label="Description" htmlFor="c-desc" error={errors.description} required>
              <Textarea id="c-desc" rows={3} value={draft.description} onChange={(e) => setDraft({ ...draft, description: e.target.value })} />
            </Field>
            <ImagePickerField label="Category Image" value={draft.image} onChange={(src) => setDraft({ ...draft, image: src })} />
            <label className="flex items-center justify-between rounded-lg border bg-background p-3 text-sm">
              <span>Category Enabled</span>
              <Switch checked={draft.enabled} onCheckedChange={(v) => setDraft({ ...draft, enabled: v })} />
            </label>
            <div className="flex justify-end gap-2 pt-2">
              <Button type="button" variant="outline" onClick={() => setFormOpen(false)}>Cancel</Button>
              <Button type="submit">{editing ? "Save Changes" : "Add Category"}</Button>
            </div>
          </form>
        </DialogContent>
      </Dialog>

      <ConfirmDeleteDialog
        open={Boolean(deleting)}
        onOpenChange={(o) => (!o ? setDeleting(null) : undefined)}
        title="Delete Category?"
        description={`Delete "${deleting?.name}"? Existing products in this category will remain until reassigned.`}
        onConfirm={confirmDelete}
      />
    </div>
  );
}
