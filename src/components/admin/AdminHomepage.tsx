import { Pencil, Plus, Trash2 } from "lucide-react";
import { useState, type FormEvent } from "react";
import { toast } from "sonner";

import { Field } from "@/components/site/Field";
import { SmartImage } from "@/components/site/SmartImage";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Switch } from "@/components/ui/switch";
import { Textarea } from "@/components/ui/textarea";
import {
  HOME_SECTION_LABEL,
  SECTION_LABEL,
  SECTIONS,
  type FeaturedCategory,
  type HomeSectionKey,
  type Section,
  type Testimonial,
} from "@/lib/data";
import { useStore } from "@/lib/store";

import { ConfirmDeleteDialog, ImagePickerField, selectCls, uid } from "./AdminShared";

export function AdminHomepage() {
  const { home, products, brands, categories, set } = useStore();
  const [heroHeading, setHeroHeading] = useState(home.heroHeading);
  const [heroSub, setHeroSub] = useState(home.heroSub);
  const [heroImage, setHeroImage] = useState(home.heroImage);

  const [promo, setPromo] = useState(home.promo);
  const [wholesale, setWholesale] = useState(home.wholesale);

  // Featured category modal
  const [fcModal, setFcModal] = useState(false);
  const [fcEdit, setFcEdit] = useState<FeaturedCategory | null>(null);
  const [fcDraft, setFcDraft] = useState<Omit<FeaturedCategory, "id">>({
    title: "",
    image: "/images/giza-cotton.jpg",
    section: "fabrics",
    type: "",
    visible: true,
  });

  // Testimonial modal
  const [tModal, setTModal] = useState(false);
  const [tEdit, setTEdit] = useState<Testimonial | null>(null);
  const [tDraft, setTDraft] = useState({ name: "", role: "", text: "" });
  const [deleteTarget, setDeleteTarget] = useState<{ kind: "fc" | "t"; id: string; label: string } | null>(null);

  const saveHero = (e: FormEvent) => {
    e.preventDefault();
    if (!heroHeading.trim()) {
      toast.error("Hero heading cannot be empty.");
      return;
    }
    set("home", (h) => ({ ...h, heroHeading: heroHeading.trim(), heroSub: heroSub.trim(), heroImage: heroImage.trim() || h.heroImage }));
    toast.success("Hero banner updated");
  };

  const saveBanners = (e: FormEvent) => {
    e.preventDefault();
    set("home", (h) => ({ ...h, promo, wholesale }));
    toast.success("Promotional & wholesale banners updated");
  };

  const openFcAdd = () => {
    setFcEdit(null);
    setFcDraft({ title: "", image: "/images/giza-cotton.jpg", section: "fabrics", type: "", visible: true });
    setFcModal(true);
  };

  const openFcEdit = (fc: FeaturedCategory) => {
    setFcEdit(fc);
    setFcDraft({ title: fc.title, image: fc.image, section: fc.section, type: fc.type, visible: fc.visible });
    setFcModal(true);
  };

  const saveFc = (e: FormEvent) => {
    e.preventDefault();
    if (!fcDraft.title.trim()) {
      toast.error("Enter a card title.");
      return;
    }
    if (fcEdit) {
      set("home", (h) => ({
        ...h,
        featuredCategories: h.featuredCategories.map((c) => (c.id === fcEdit.id ? { ...c, ...fcDraft, title: fcDraft.title.trim() } : c)),
      }));
      toast.success("Featured category updated");
    } else {
      set("home", (h) => ({
        ...h,
        featuredCategories: [...h.featuredCategories, { id: `fc-${uid()}`, ...fcDraft, title: fcDraft.title.trim() }],
      }));
      toast.success("Featured category added");
    }
    setFcModal(false);
  };

  const openTAdd = () => {
    setTEdit(null);
    setTDraft({ name: "", role: "", text: "" });
    setTModal(true);
  };

  const openTEdit = (t: Testimonial) => {
    setTEdit(t);
    setTDraft({ name: t.name, role: t.role, text: t.text });
    setTModal(true);
  };

  const saveT = (e: FormEvent) => {
    e.preventDefault();
    if (!tDraft.name.trim() || !tDraft.text.trim()) {
      toast.error("Enter both customer name and quote.");
      return;
    }
    if (tEdit) {
      set("home", (h) => ({
        ...h,
        testimonials: h.testimonials.map((t) => (t.id === tEdit.id ? { ...t, ...tDraft } : t)),
      }));
      toast.success("Testimonial updated");
    } else {
      set("home", (h) => ({
        ...h,
        testimonials: [...h.testimonials, { id: `t-${uid()}`, ...tDraft }],
      }));
      toast.success("Testimonial added");
    }
    setTModal(false);
  };

  const confirmDelete = () => {
    if (!deleteTarget) return;
    if (deleteTarget.kind === "fc") {
      set("home", (h) => ({ ...h, featuredCategories: h.featuredCategories.filter((c) => c.id !== deleteTarget.id) }));
      toast.success("Category card removed");
    } else {
      set("home", (h) => ({ ...h, testimonials: h.testimonials.filter((t) => t.id !== deleteTarget.id) }));
      toast.success("Testimonial removed");
    }
    setDeleteTarget(null);
  };

  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-3xl font-medium text-primary">Homepage Content Management</h2>
        <p className="text-sm text-muted-foreground">Control hero messaging, section visibility, featured categories, featured products, banners and testimonials.</p>
      </div>

      {/* Section Visibility */}
      <section className="rounded-lg border bg-card p-5">
        <h3 className="text-2xl font-medium text-primary">Section Visibility</h3>
        <p className="mt-1 text-xs text-muted-foreground">Toggle which sections appear on the public homepage.</p>
        <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {(Object.keys(HOME_SECTION_LABEL) as HomeSectionKey[]).map((key) => (
            <label key={key} className="flex items-center justify-between gap-3 rounded-md border bg-background px-3.5 py-2.5 text-sm">
              <span>{HOME_SECTION_LABEL[key]}</span>
              <Switch
                checked={home.sections[key]}
                onCheckedChange={(v) => set("home", (h) => ({ ...h, sections: { ...h.sections, [key]: v } }))}
              />
            </label>
          ))}
        </div>
      </section>

      {/* Hero Banner */}
      <section className="rounded-lg border bg-card p-5">
        <h3 className="text-2xl font-medium text-primary">Hero Banner</h3>
        <form onSubmit={saveHero} className="mt-4 space-y-4">
          <Field label="Hero Headline" htmlFor="h-head" required>
            <Input id="h-head" value={heroHeading} onChange={(e) => setHeroHeading(e.target.value)} />
          </Field>
          <Field label="Hero Subheading" htmlFor="h-sub">
            <Textarea id="h-sub" rows={2} value={heroSub} onChange={(e) => setHeroSub(e.target.value)} />
          </Field>
          <ImagePickerField label="Hero Banner Image" value={heroImage} onChange={setHeroImage} />
          <Button type="submit">Save Hero Banner</Button>
        </form>
      </section>

      {/* Featured Categories */}
      <section className="rounded-lg border bg-card p-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h3 className="text-2xl font-medium text-primary">Featured Categories</h3>
            <p className="text-xs text-muted-foreground">Image cards shown in the homepage category grid.</p>
          </div>
          <Button size="sm" onClick={openFcAdd}><Plus /> Add Card</Button>
        </div>
        <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {home.featuredCategories.map((c) => (
            <div key={c.id} className="flex min-w-0 flex-wrap items-center gap-3 rounded-lg border bg-background p-3">
              <SmartImage src={c.image} alt="" className="size-12 shrink-0 rounded-md border bg-muted sm:size-14" />
              <div className="min-w-0 flex-1">
                <p className="truncate font-medium text-foreground">{c.title}</p>
                <p className="truncate text-xs text-muted-foreground">{SECTION_LABEL[c.section]}</p>
              </div>
              <div className="flex shrink-0 items-center gap-1">
                <Switch
                  aria-label={`Toggle ${c.title}`}
                  checked={c.visible}
                  onCheckedChange={(v) =>
                    set("home", (h) => ({
                      ...h,
                      featuredCategories: h.featuredCategories.map((x) => (x.id === c.id ? { ...x, visible: v } : x)),
                    }))
                  }
                />
                <Button type="button" variant="ghost" size="icon-sm" aria-label={`Edit ${c.title}`} onClick={() => openFcEdit(c)}>
                  <Pencil className="size-4" />
                </Button>
                <Button type="button" variant="ghost" size="icon-sm" className="text-destructive hover:text-destructive" aria-label={`Delete ${c.title}`} onClick={() => setDeleteTarget({ kind: "fc", id: c.id, label: c.title })}>
                  <Trash2 className="size-4" />
                </Button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Featured Products & Brands Quick Controls */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <section className="min-w-0 rounded-lg border bg-card p-5">
          <h3 className="text-2xl font-medium text-primary">Featured Products</h3>
          <p className="mt-1 text-xs text-muted-foreground">Up to 8 products marked Featured appear under Best Selling Products on the homepage.</p>
          <div className="mt-4 max-h-72 space-y-2 overflow-y-auto pr-1">
            {products.map((p) => (
              <label key={p.id} className="flex items-center justify-between gap-3 rounded-md border bg-background px-3 py-2 text-sm">
                <span className="min-w-0 truncate">{p.name}</span>
                <Switch
                  checked={p.featured}
                  onCheckedChange={(v) => set("products", (list) => list.map((x) => (x.id === p.id ? { ...x, featured: v } : x)))}
                />
              </label>
            ))}
          </div>
        </section>

        <section className="min-w-0 rounded-lg border bg-card p-5">
          <h3 className="text-2xl font-medium text-primary">Featured Brands</h3>
          <p className="mt-1 text-xs text-muted-foreground">Choose which brands display in the Homepage Featured Brands showcase.</p>
          <div className="mt-4 max-h-72 space-y-2 overflow-y-auto pr-1">
            {brands.map((b) => (
              <label key={b.id} className="flex items-center justify-between gap-3 rounded-md border bg-background px-3 py-2 text-sm">
                <span className="truncate font-medium">{b.name}</span>
                <Switch
                  checked={b.featured}
                  onCheckedChange={(v) => set("brands", (list) => list.map((x) => (x.id === b.id ? { ...x, featured: v } : x)))}
                />
              </label>
            ))}
          </div>
        </section>
      </div>

      {/* Promotional & Wholesale Banners */}
      <section className="rounded-lg border bg-card p-5">
        <h3 className="text-2xl font-medium text-primary">Promotional &amp; Wholesale Banners</h3>
        <form onSubmit={saveBanners} className="mt-4 grid grid-cols-1 gap-6 lg:grid-cols-2">
          <div className="min-w-0 space-y-3 rounded-lg border bg-background p-4">
            <p className="text-xs font-medium uppercase tracking-wider text-gold-deep">Custom Tailoring Promo Banner</p>
            <Field label="Eyebrow" htmlFor="pr-eye">
              <Input id="pr-eye" value={promo.eyebrow} onChange={(e) => setPromo({ ...promo, eyebrow: e.target.value })} />
            </Field>
            <Field label="Heading" htmlFor="pr-head">
              <Input id="pr-head" value={promo.heading} onChange={(e) => setPromo({ ...promo, heading: e.target.value })} />
            </Field>
            <Field label="Text" htmlFor="pr-txt">
              <Textarea id="pr-txt" rows={2} value={promo.text} onChange={(e) => setPromo({ ...promo, text: e.target.value })} />
            </Field>
            <ImagePickerField label="Promo Image" value={promo.image} onChange={(src) => setPromo({ ...promo, image: src })} />
          </div>

          <div className="min-w-0 space-y-3 rounded-lg border bg-background p-4">
            <p className="text-xs font-medium uppercase tracking-wider text-gold-deep">Wholesale Enquiry Banner</p>
            <Field label="Heading" htmlFor="wh-head">
              <Input id="wh-head" value={wholesale.heading} onChange={(e) => setWholesale({ ...wholesale, heading: e.target.value })} />
            </Field>
            <Field label="Description" htmlFor="wh-txt">
              <Textarea id="wh-txt" rows={3} value={wholesale.text} onChange={(e) => setWholesale({ ...wholesale, text: e.target.value })} />
            </Field>
            <ImagePickerField label="Background Image" value={wholesale.image} onChange={(src) => setWholesale({ ...wholesale, image: src })} />
          </div>

          <div className="lg:col-span-2">
            <Button type="submit">Save Banners</Button>
          </div>
        </form>
      </section>

      {/* Testimonials */}
      <section className="rounded-lg border bg-card p-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h3 className="text-2xl font-medium text-primary">Testimonials</h3>
            <p className="text-xs text-muted-foreground">Sample customer quotes displayed on the homepage.</p>
          </div>
          <Button size="sm" onClick={openTAdd}><Plus /> Add Testimonial</Button>
        </div>
        <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-3">
          {home.testimonials.map((t) => (
            <div key={t.id} className="flex min-w-0 flex-col rounded-lg border bg-background p-4">
              <p className="flex-1 text-sm italic text-foreground">“{t.text}”</p>
              <div className="mt-4 flex items-center justify-between border-t pt-3">
                <div className="min-w-0">
                  <p className="truncate text-sm font-medium text-primary">{t.name}</p>
                  <p className="truncate text-xs text-muted-foreground">{t.role}</p>
                </div>
                <div className="flex gap-1">
                  <Button type="button" variant="ghost" size="icon-sm" aria-label={`Edit ${t.name}`} onClick={() => openTEdit(t)}>
                    <Pencil className="size-4" />
                  </Button>
                  <Button type="button" variant="ghost" size="icon-sm" className="text-destructive hover:text-destructive" aria-label={`Delete ${t.name}`} onClick={() => setDeleteTarget({ kind: "t", id: t.id, label: t.name })}>
                    <Trash2 className="size-4" />
                  </Button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Featured Category Modal */}
      <Dialog open={fcModal} onOpenChange={setFcModal}>
        <DialogContent className="w-[calc(100%-1.5rem)] max-w-lg bg-card">
          <DialogHeader>
            <DialogTitle className="font-display text-2xl text-primary">{fcEdit ? "Edit Featured Category" : "Add Featured Category"}</DialogTitle>
            <DialogDescription>Links to a collection page on the storefront.</DialogDescription>
          </DialogHeader>
          <form onSubmit={saveFc} className="space-y-4">
            <Field label="Title" htmlFor="fc-title" required>
              <Input id="fc-title" value={fcDraft.title} onChange={(e) => setFcDraft({ ...fcDraft, title: e.target.value })} />
            </Field>
            <div className="grid gap-3 sm:grid-cols-2">
              <Field label="Target Collection" htmlFor="fc-sec">
                <select id="fc-sec" className={`${selectCls} w-full h-10`} value={fcDraft.section} onChange={(e) => setFcDraft({ ...fcDraft, section: e.target.value as Section, type: "" })}>
                  {SECTIONS.map((s) => (<option key={s} value={s}>{SECTION_LABEL[s]}</option>))}
                </select>
              </Field>
              <Field label="Filter Sub-Category (Optional)" htmlFor="fc-type">
                <select id="fc-type" className={`${selectCls} w-full h-10`} value={fcDraft.type} onChange={(e) => setFcDraft({ ...fcDraft, type: e.target.value })}>
                  <option value="">All in Collection</option>
                  {categories.filter((c) => c.section === fcDraft.section).map((c) => (
                    <option key={c.id} value={c.id}>{c.name}</option>
                  ))}
                </select>
              </Field>
            </div>
            <ImagePickerField label="Card Image" value={fcDraft.image} onChange={(src) => setFcDraft({ ...fcDraft, image: src })} />
            <div className="flex justify-end gap-2">
              <Button type="button" variant="outline" onClick={() => setFcModal(false)}>Cancel</Button>
              <Button type="submit">Save Card</Button>
            </div>
          </form>
        </DialogContent>
      </Dialog>

      {/* Testimonial Modal */}
      <Dialog open={tModal} onOpenChange={setTModal}>
        <DialogContent className="w-[calc(100%-1.5rem)] max-w-md bg-card">
          <DialogHeader>
            <DialogTitle className="font-display text-2xl text-primary">{tEdit ? "Edit Testimonial" : "Add Testimonial"}</DialogTitle>
            <DialogDescription>Marked as sample/demo testimonial on the homepage.</DialogDescription>
          </DialogHeader>
          <form onSubmit={saveT} className="space-y-4">
            <Field label="Name" htmlFor="t-name" required>
              <Input id="t-name" value={tDraft.name} onChange={(e) => setTDraft({ ...tDraft, name: e.target.value })} />
            </Field>
            <Field label="Role / City" htmlFor="t-role">
              <Input id="t-role" value={tDraft.role} onChange={(e) => setTDraft({ ...tDraft, role: e.target.value })} placeholder="Boutique owner, Pune" />
            </Field>
            <Field label="Quote" htmlFor="t-text" required>
              <Textarea id="t-text" rows={3} value={tDraft.text} onChange={(e) => setTDraft({ ...tDraft, text: e.target.value })} />
            </Field>
            <div className="flex justify-end gap-2">
              <Button type="button" variant="outline" onClick={() => setTModal(false)}>Cancel</Button>
              <Button type="submit">Save Testimonial</Button>
            </div>
          </form>
        </DialogContent>
      </Dialog>

      <ConfirmDeleteDialog
        open={Boolean(deleteTarget)}
        onOpenChange={(o) => (!o ? setDeleteTarget(null) : undefined)}
        title="Remove Item?"
        description={`Remove "${deleteTarget?.label}" from the homepage?`}
        onConfirm={confirmDelete}
      />
    </div>
  );
}
