import { RotateCcw } from "lucide-react";
import { useEffect, useState, type FormEvent } from "react";
import { toast } from "sonner";

import { Field } from "@/components/site/Field";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useStore } from "@/lib/store";

import { ConfirmDeleteDialog, ImagePickerField } from "./AdminShared";

export function AdminBusinessInfo() {
  const { settings, set } = useStore();
  const [phone, setPhone] = useState(settings.phone);
  const [address, setAddress] = useState(settings.address);
  const [email, setEmail] = useState(settings.email);
  const [instagram, setInstagram] = useState(settings.instagram);
  const [facebook, setFacebook] = useState(settings.facebook);
  const [description, setDescription] = useState(settings.description);

  useEffect(() => {
    setPhone(settings.phone);
    setAddress(settings.address);
    setEmail(settings.email);
    setInstagram(settings.instagram);
    setFacebook(settings.facebook);
    setDescription(settings.description);
  }, [settings]);

  const save = (e: FormEvent) => {
    e.preventDefault();
    if (!phone.trim() || !address.trim()) {
      toast.error("Phone number and address are required.");
      return;
    }
    set("settings", (s) => ({
      ...s,
      phone: phone.trim(),
      address: address.trim(),
      email: email.trim(),
      instagram: instagram.trim(),
      facebook: facebook.trim(),
      description: description.trim(),
    }));
    toast.success("Business information updated");
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-3xl font-medium text-primary">Contact &amp; Business Information</h2>
        <p className="text-sm text-muted-foreground">Updates reflect immediately across the header, footer, contact page, Call Now and WhatsApp links.</p>
      </div>

      <form onSubmit={save} className="space-y-4 rounded-lg border bg-card p-5 sm:p-6">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <Field label="Business Phone Number" htmlFor="bi-phone" required>
            <Input id="bi-phone" value={phone} onChange={(e) => setPhone(e.target.value)} />
          </Field>
          <Field label="Business Email (Optional)" htmlFor="bi-email">
            <Input id="bi-email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Optional" />
          </Field>
          <Field label="Instagram URL" htmlFor="bi-ig">
            <Input id="bi-ig" value={instagram} onChange={(e) => setInstagram(e.target.value)} />
          </Field>
          <Field label="Facebook URL (Optional)" htmlFor="bi-fb">
            <Input id="bi-fb" value={facebook} onChange={(e) => setFacebook(e.target.value)} placeholder="Optional" />
          </Field>
        </div>
        <Field label="Showroom Address" htmlFor="bi-addr" required>
          <Textarea id="bi-addr" rows={2} value={address} onChange={(e) => setAddress(e.target.value)} />
        </Field>
        <Field label="Business Description" htmlFor="bi-desc">
          <Textarea id="bi-desc" rows={3} value={description} onChange={(e) => setDescription(e.target.value)} />
        </Field>
        <Button type="submit">Save Business Information</Button>
      </form>
    </div>
  );
}

export function AdminWebsiteSettings() {
  const { settings, set, resetDemo } = useStore();
  const [siteName, setSiteName] = useState(settings.siteName);
  const [tagline, setTagline] = useState(settings.tagline);
  const [logo, setLogo] = useState(settings.logo);
  const [footerText, setFooterText] = useState(settings.footerText);
  const [footerCredit, setFooterCredit] = useState(settings.footerCredit);
  const [instagram, setInstagram] = useState(settings.instagram);
  const [facebook, setFacebook] = useState(settings.facebook);
  const [phone, setPhone] = useState(settings.phone);
  const [resetOpen, setResetOpen] = useState(false);

  useEffect(() => {
    setSiteName(settings.siteName);
    setTagline(settings.tagline);
    setLogo(settings.logo);
    setFooterText(settings.footerText);
    setFooterCredit(settings.footerCredit);
    setInstagram(settings.instagram);
    setFacebook(settings.facebook);
    setPhone(settings.phone);
  }, [settings]);

  const save = (e: FormEvent) => {
    e.preventDefault();
    if (!siteName.trim()) {
      toast.error("Website name is required.");
      return;
    }
    set("settings", (s) => ({
      ...s,
      siteName: siteName.trim(),
      tagline: tagline.trim(),
      logo: logo.trim(),
      footerText: footerText.trim(),
      footerCredit: footerCredit.trim() || s.footerCredit,
      instagram: instagram.trim(),
      facebook: facebook.trim(),
      phone: phone.trim() || s.phone,
    }));
    toast.success("Website settings saved");
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-3xl font-medium text-primary">Website Settings</h2>
        <p className="text-sm text-muted-foreground">Manage brand identity, logo, footer copy, social links and demo storage.</p>
      </div>

      <form onSubmit={save} className="space-y-4 rounded-lg border bg-card p-5 sm:p-6">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <Field label="Website Name" htmlFor="ws-name" required>
            <Input id="ws-name" value={siteName} onChange={(e) => setSiteName(e.target.value)} />
          </Field>
          <Field label="Tagline" htmlFor="ws-tag">
            <Input id="ws-tag" value={tagline} onChange={(e) => setTagline(e.target.value)} />
          </Field>
        </div>

        <ImagePickerField
          label="Custom Logo (leave empty for JP monogram)"
          value={logo}
          onChange={setLogo}
          allowClear
        />

        <Field label="Footer Text" htmlFor="ws-ft">
          <Textarea id="ws-ft" rows={2} value={footerText} onChange={(e) => setFooterText(e.target.value)} />
        </Field>
        <Field label="Footer Developer Credit" htmlFor="ws-fc">
          <Input id="ws-fc" value={footerCredit} onChange={(e) => setFooterCredit(e.target.value)} />
        </Field>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          <Field label="Phone" htmlFor="ws-phone">
            <Input id="ws-phone" value={phone} onChange={(e) => setPhone(e.target.value)} />
          </Field>
          <Field label="Instagram URL" htmlFor="ws-ig">
            <Input id="ws-ig" value={instagram} onChange={(e) => setInstagram(e.target.value)} />
          </Field>
          <Field label="Facebook URL" htmlFor="ws-fb">
            <Input id="ws-fb" value={facebook} onChange={(e) => setFacebook(e.target.value)} />
          </Field>
        </div>

        <Button type="submit">Save Website Settings</Button>
      </form>

      <div className="flex flex-wrap items-center justify-between gap-4 rounded-lg border border-destructive/30 bg-card p-5">
        <div>
          <h3 className="text-xl font-medium text-primary">Reset Demo Data</h3>
          <p className="text-xs text-muted-foreground">Restore all products, categories, brands, orders, enquiries and settings to defaults.</p>
        </div>
        <Button type="button" variant="outline" onClick={() => setResetOpen(true)}>
          <RotateCcw /> Reset Demo Data
        </Button>
      </div>

      <ConfirmDeleteDialog
        open={resetOpen}
        onOpenChange={setResetOpen}
        title="Reset Demo Data?"
        description="This will restore all sample products, categories, brands, orders, enquiries, homepage content and settings to their initial values."
        confirmLabel="Reset Everything"
        onConfirm={() => {
          resetDemo();
          toast.success("Demo data restored");
          setResetOpen(false);
        }}
      />
    </div>
  );
}
