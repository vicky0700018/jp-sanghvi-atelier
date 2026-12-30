import { Pencil, Plus, Trash2 } from "lucide-react";
import { useState, type FormEvent } from "react";
import { toast } from "sonner";

import { Field } from "@/components/site/Field";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Switch } from "@/components/ui/switch";
import { Textarea } from "@/components/ui/textarea";
import type { Brand } from "@/lib/data";
import { useStore } from "@/lib/store";

import { ConfirmDeleteDialog, uid } from "./AdminShared";

export function AdminBrands() {
  const { brands, products, set } = useStore();
  const [editing, setEditing] = useState<Brand | null>(null);
  const [deleting, setDeleting] = useState<Brand | null>(null);
  const [formOpen, setFormOpen] = useState(false);
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [featured, setFeatured] = useState(true);
  const [error, setError] = useState("");

  const openAdd = () => {
    setEditing(null);
    setName("");
    setDescription("");
    setFeatured(true);
    setError("");
    setFormOpen(true);
  };

  const openEdit = (b: Brand) => {
    setEditing(b);
    setName(b.name);
    setDescription(b.description);
    setFeatured(b.featured);
    setError("");
    setFormOpen(true);
  };

  const save = (e: FormEvent) => {
    e.preventDefault();
    if (name.trim().length < 2) {
      setError("Enter a brand name.");
      return;
    }
    const cleanName = name.trim();
    if (editing) {
      const oldName = editing.name;
      set("brands", (list) =>
        list.map((b) =>
          b.id === editing.id ? { ...b, name: cleanName, description: description.trim(), featured } : b,
        ),
      );
      if (oldName !== cleanName) {
        set("products", (list) => list.map((p) => (p.brand === oldName ? { ...p, brand: cleanName } : p)));
      }
      toast.success("Brand updated");
    } else {
      const id = cleanName.toLowerCase().replace(/[^a-z0-9]+/g, "-") || `brand-${uid()}`;
      set("brands", (list) => [...list, { id: `${id}-${uid().slice(0, 3)}`, name: cleanName, description: description.trim(), featured }]);
      toast.success("Brand added");
    }
    setFormOpen(false);
  };

  const confirmDelete = () => {
    if (!deleting) return;
    set("brands", (list) => list.filter((b) => b.id !== deleting.id));
    toast.success(`Deleted ${deleting.name}`);
    setDeleting(null);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-3xl font-medium text-primary">Brand Management</h2>
          <p className="text-sm text-muted-foreground">Manage mill partners and brands. Featured brands appear on the homepage.</p>
        </div>
        <Button onClick={openAdd}>
          <Plus /> Add Brand
        </Button>
      </div>

      <div className="overflow-hidden rounded-lg border bg-card">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[640px] text-left text-sm">
            <thead className="border-b bg-muted/40 text-xs uppercase tracking-wider text-muted-foreground">
              <tr>
                <th className="px-4 py-3">Brand</th>
                <th className="px-3 py-3">Description</th>
                <th className="px-3 py-3">Products</th>
                <th className="px-3 py-3">Featured on Home</th>
                <th className="px-4 py-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y">
              {brands.map((b) => {
                const count = products.filter((p) => p.brand === b.name).length;
                return (
                  <tr key={b.id} className="hover:bg-muted/20">
                    <td className="px-4 py-3 font-display text-xl font-medium text-primary">{b.name}</td>
                    <td className="px-3 py-3 text-muted-foreground">{b.description || "—"}</td>
                    <td className="px-3 py-3">{count}</td>
                    <td className="px-3 py-3">
                      <Switch
                        aria-label={`Feature ${b.name} on homepage`}
                        checked={b.featured}
                        onCheckedChange={(v) =>
                          set("brands", (list) => list.map((x) => (x.id === b.id ? { ...x, featured: v } : x)))
                        }
                      />
                    </td>
                    <td className="px-4 py-3 text-right">
                      <div className="inline-flex items-center gap-1">
                        <Button type="button" variant="ghost" size="icon-sm" aria-label={`Edit ${b.name}`} onClick={() => openEdit(b)}>
                          <Pencil className="size-4" />
                        </Button>
                        <Button type="button" variant="ghost" size="icon-sm" className="text-destructive hover:text-destructive" aria-label={`Delete ${b.name}`} onClick={() => setDeleting(b)}>
                          <Trash2 className="size-4" />
                        </Button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      <Dialog open={formOpen} onOpenChange={setFormOpen}>
        <DialogContent className="w-[calc(100%-1.5rem)] max-w-md bg-card">
          <DialogHeader>
            <DialogTitle className="font-display text-3xl font-medium text-primary">
              {editing ? "Edit Brand" : "Add Brand"}
            </DialogTitle>
            <DialogDescription>Displayed as refined editorial typography on the storefront.</DialogDescription>
          </DialogHeader>
          <form onSubmit={save} noValidate className="space-y-4">
            <Field label="Brand Name" htmlFor="b-name" error={error || undefined} required>
              <Input id="b-name" value={name} onChange={(e) => setName(e.target.value)} />
            </Field>
            <Field label="Description" htmlFor="b-desc">
              <Textarea id="b-desc" rows={3} value={description} onChange={(e) => setDescription(e.target.value)} />
            </Field>
            <label className="flex items-center justify-between rounded-lg border bg-background p-3 text-sm">
              <span>Show in Homepage Featured Brands</span>
              <Switch checked={featured} onCheckedChange={setFeatured} />
            </label>
            <div className="flex justify-end gap-2">
              <Button type="button" variant="outline" onClick={() => setFormOpen(false)}>Cancel</Button>
              <Button type="submit">{editing ? "Save Changes" : "Add Brand"}</Button>
            </div>
          </form>
        </DialogContent>
      </Dialog>

      <ConfirmDeleteDialog
        open={Boolean(deleting)}
        onOpenChange={(o) => (!o ? setDeleting(null) : undefined)}
        title="Delete Brand?"
        description={`Remove "${deleting?.name}" from your brand directory?`}
        onConfirm={confirmDelete}
      />
    </div>
  );
}
