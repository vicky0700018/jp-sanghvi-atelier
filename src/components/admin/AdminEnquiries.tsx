import { Eye, Mail, Phone, Search, Trash2 } from "lucide-react";
import { useMemo, useState } from "react";
import { toast } from "sonner";

import { WhatsAppIcon } from "@/components/site/icons";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { ENQUIRY_STATUSES, type Enquiry, type EnquiryStatus } from "@/lib/data";
import { telHref, whatsappHref } from "@/lib/rules";
import { useStore } from "@/lib/store";

import { ConfirmDeleteDialog, StatusBadge, selectCls } from "./AdminShared";

export function AdminEnquiries() {
  const { enquiries, set } = useStore();
  const [query, setQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState<string>("all");
  const [viewing, setViewing] = useState<Enquiry | null>(null);
  const [deleting, setDeleting] = useState<Enquiry | null>(null);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return enquiries.filter((e) => {
      if (statusFilter !== "all" && e.status !== statusFilter) return false;
      if (!q) return true;
      return (
        e.name.toLowerCase().includes(q) ||
        e.mobile.includes(q) ||
        e.productName.toLowerCase().includes(q) ||
        e.message.toLowerCase().includes(q)
      );
    });
  }, [enquiries, query, statusFilter]);

  const updateStatus = (id: string, status: EnquiryStatus) => {
    set("enquiries", (list) => list.map((x) => (x.id === id ? { ...x, status } : x)));
    if (viewing?.id === id) setViewing((v) => (v ? { ...v, status } : null));
    toast.success(`Enquiry marked ${status}`);
  };

  const confirmDelete = () => {
    if (!deleting) return;
    set("enquiries", (list) => list.filter((x) => x.id !== deleting.id));
    toast.success("Enquiry removed");
    setDeleting(null);
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-3xl font-medium text-primary">Wholesale Enquiries</h2>
        <p className="text-sm text-muted-foreground">All enquiries submitted from product pages and contact forms appear here.</p>
      </div>

      <div className="grid grid-cols-1 gap-3 rounded-lg border bg-card p-4 sm:grid-cols-3">
        <div className="relative sm:col-span-2">
          <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
          <Input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search by customer, mobile or product..." className="pl-9" />
        </div>
        <select aria-label="Filter enquiries by status" className={selectCls} value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)}>
          <option value="all">All Statuses ({enquiries.length})</option>
          {ENQUIRY_STATUSES.map((s) => (
            <option key={s} value={s}>{s}</option>
          ))}
        </select>
      </div>

      <div className="overflow-hidden rounded-lg border bg-card">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[820px] text-left text-sm">
            <thead className="border-b bg-muted/40 text-xs uppercase tracking-wider text-muted-foreground">
              <tr>
                <th className="px-4 py-3">Customer</th>
                <th className="px-3 py-3">Contact</th>
                <th className="px-3 py-3">Requested Product</th>
                <th className="px-3 py-3">Quantity</th>
                <th className="px-3 py-3">Message</th>
                <th className="px-3 py-3">Status</th>
                <th className="px-4 py-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y">
              {filtered.length === 0 ? (
                <tr>
                  <td colSpan={7} className="py-12 text-center text-muted-foreground">No enquiries found.</td>
                </tr>
              ) : (
                filtered.map((e) => (
                  <tr key={e.id} className="align-top hover:bg-muted/20">
                    <td className="px-4 py-3 font-medium">
                      {e.name}
                      <span className="block text-xs font-normal text-muted-foreground">{e.date.slice(0, 10)}</span>
                    </td>
                    <td className="px-3 py-3">
                      <span>{e.mobile}</span>
                      <span className="block text-xs text-muted-foreground">{e.email || "—"}</span>
                    </td>
                    <td className="px-3 py-3 font-medium text-primary">{e.productName}</td>
                    <td className="px-3 py-3">{e.quantity}</td>
                    <td className="max-w-xs px-3 py-3 text-muted-foreground">
                      <p className="line-clamp-2">{e.message}</p>
                    </td>
                    <td className="px-3 py-3">
                      <select
                        aria-label={`Status for ${e.name}`}
                        className={selectCls}
                        value={e.status}
                        onChange={(ev) => updateStatus(e.id, ev.target.value as EnquiryStatus)}
                      >
                        {ENQUIRY_STATUSES.map((s) => (
                          <option key={s}>{s}</option>
                        ))}
                      </select>
                    </td>
                    <td className="px-4 py-3 text-right">
                      <div className="inline-flex items-center gap-1">
                        <Button type="button" variant="ghost" size="icon-sm" aria-label={`View enquiry from ${e.name}`} onClick={() => setViewing(e)}>
                          <Eye className="size-4" />
                        </Button>
                        <Button type="button" variant="ghost" size="icon-sm" className="text-destructive hover:text-destructive" aria-label={`Delete enquiry from ${e.name}`} onClick={() => setDeleting(e)}>
                          <Trash2 className="size-4" />
                        </Button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      <Dialog open={Boolean(viewing)} onOpenChange={(o) => (!o ? setViewing(null) : undefined)}>
        <DialogContent className="max-h-[90dvh] w-[calc(100%-1.5rem)] max-w-lg overflow-y-auto bg-card">
          {viewing ? (
            <>
              <DialogHeader>
                <div className="flex flex-wrap items-center gap-3 pr-6">
                  <DialogTitle className="font-display text-3xl font-medium text-primary">{viewing.name}</DialogTitle>
                  <StatusBadge status={viewing.status} />
                </div>
                <DialogDescription>Submitted on {new Date(viewing.date).toLocaleString("en-IN")}</DialogDescription>
              </DialogHeader>

              <div className="space-y-4 text-sm">
                <div className="rounded-lg border bg-background p-4 space-y-2">
                  <p><span className="font-medium">Product:</span> {viewing.productName}</p>
                  <p><span className="font-medium">Required Quantity:</span> {viewing.quantity}</p>
                  <p><span className="font-medium">Mobile:</span> {viewing.mobile}</p>
                  <p><span className="font-medium">Email:</span> {viewing.email || "Not provided"}</p>
                </div>

                <div className="rounded-lg border bg-background p-4">
                  <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">Enquiry Message</p>
                  <p className="mt-2 leading-relaxed text-foreground">{viewing.message}</p>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-3 border-t pt-4">
                  <div className="flex flex-wrap gap-2">
                    <Button asChild size="sm" variant="gold">
                      <a href={telHref(viewing.mobile)}><Phone /> Call</a>
                    </Button>
                    <Button asChild size="sm" variant="outline">
                      <a href={whatsappHref(viewing.mobile)} target="_blank" rel="noopener noreferrer"><WhatsAppIcon className="size-4" /> WhatsApp</a>
                    </Button>
                    {viewing.email ? (
                      <Button asChild size="sm" variant="outline">
                        <a href={`mailto:${viewing.email}`}><Mail /> Email</a>
                      </Button>
                    ) : null}
                  </div>
                  <select
                    aria-label="Enquiry status"
                    className={selectCls}
                    value={viewing.status}
                    onChange={(e) => updateStatus(viewing.id, e.target.value as EnquiryStatus)}
                  >
                    {ENQUIRY_STATUSES.map((s) => (
                      <option key={s}>{s}</option>
                    ))}
                  </select>
                </div>
              </div>
            </>
          ) : null}
        </DialogContent>
      </Dialog>

      <ConfirmDeleteDialog
        open={Boolean(deleting)}
        onOpenChange={(o) => (!o ? setDeleting(null) : undefined)}
        title="Delete Enquiry?"
        description={`Delete the enquiry from "${deleting?.name}"?`}
        onConfirm={confirmDelete}
      />
    </div>
  );
}
