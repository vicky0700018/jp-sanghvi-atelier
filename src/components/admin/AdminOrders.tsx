import { Eye, Search } from "lucide-react";
import { useMemo, useState } from "react";
import { toast } from "sonner";

import { SmartImage } from "@/components/site/SmartImage";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { ORDER_STATUSES, type Order, type OrderStatus } from "@/lib/data";
import { formatINR } from "@/lib/rules";
import { useStore } from "@/lib/store";

import { StatusBadge, selectCls } from "./AdminShared";

export function AdminOrders() {
  const { orders, set } = useStore();
  const [query, setQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState<string>("all");
  const [viewing, setViewing] = useState<Order | null>(null);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return orders.filter((o) => {
      if (statusFilter !== "all" && o.status !== statusFilter) return false;
      if (!q) return true;
      return (
        o.number.toLowerCase().includes(q) ||
        o.customer.name.toLowerCase().includes(q) ||
        o.customer.mobile.includes(q) ||
        o.customer.city.toLowerCase().includes(q)
      );
    });
  }, [orders, query, statusFilter]);

  const updateStatus = (id: string, status: OrderStatus) => {
    set("orders", (list) => list.map((o) => (o.id === id ? { ...o, status } : o)));
    if (viewing?.id === id) setViewing((v) => (v ? { ...v, status } : null));
    toast.success(`Order marked ${status}`);
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-3xl font-medium text-primary">Order Management</h2>
        <p className="text-sm text-muted-foreground">View demo checkout orders, inspect customer &amp; item details, and update order status.</p>
      </div>

      <div className="grid grid-cols-1 gap-3 rounded-lg border bg-card p-4 sm:grid-cols-3">
        <div className="relative sm:col-span-2">
          <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
          <Input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search by order number, customer, mobile or city..." className="pl-9" />
        </div>
        <select aria-label="Filter by order status" className={selectCls} value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)}>
          <option value="all">All Statuses ({orders.length})</option>
          {ORDER_STATUSES.map((s) => (
            <option key={s} value={s}>{s}</option>
          ))}
        </select>
      </div>

      <div className="overflow-hidden rounded-lg border bg-card">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[780px] text-left text-sm">
            <thead className="border-b bg-muted/40 text-xs uppercase tracking-wider text-muted-foreground">
              <tr>
                <th className="px-4 py-3">Order</th>
                <th className="px-3 py-3">Customer</th>
                <th className="px-3 py-3">Items</th>
                <th className="px-3 py-3">Total</th>
                <th className="px-3 py-3">Status</th>
                <th className="px-4 py-3 text-right">Details</th>
              </tr>
            </thead>
            <tbody className="divide-y">
              {filtered.length === 0 ? (
                <tr>
                  <td colSpan={6} className="py-12 text-center text-muted-foreground">No orders found.</td>
                </tr>
              ) : (
                filtered.map((o) => (
                  <tr key={o.id} className="align-top hover:bg-muted/20">
                    <td className="px-4 py-3 font-medium">
                      {o.number}
                      <span className="block text-xs font-normal text-muted-foreground">{o.date.slice(0, 10)}</span>
                    </td>
                    <td className="px-3 py-3">
                      {o.customer.name}
                      <span className="block text-xs text-muted-foreground">
                        {o.customer.mobile} · {o.customer.city}
                      </span>
                    </td>
                    <td className="max-w-xs px-3 py-3 text-muted-foreground">
                      {o.items.map((i) => `${i.name} × ${i.qty}`).join(", ")}
                    </td>
                    <td className="px-3 py-3 font-semibold text-primary">{formatINR(o.total)}</td>
                    <td className="px-3 py-3">
                      <select
                        aria-label={`Status for ${o.number}`}
                        className={selectCls}
                        value={o.status}
                        onChange={(e) => updateStatus(o.id, e.target.value as OrderStatus)}
                      >
                        {ORDER_STATUSES.map((s) => (
                          <option key={s}>{s}</option>
                        ))}
                      </select>
                    </td>
                    <td className="px-4 py-3 text-right">
                      <Button type="button" variant="ghost" size="icon-sm" aria-label={`View order ${o.number}`} onClick={() => setViewing(o)}>
                        <Eye className="size-4" />
                      </Button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      <Dialog open={Boolean(viewing)} onOpenChange={(o) => (!o ? setViewing(null) : undefined)}>
        <DialogContent className="max-h-[90dvh] w-[calc(100%-1.5rem)] max-w-2xl overflow-y-auto bg-card">
          {viewing ? (
            <>
              <DialogHeader>
                <div className="flex flex-wrap items-center gap-3 pr-6">
                  <DialogTitle className="font-display text-3xl font-medium text-primary">{viewing.number}</DialogTitle>
                  <StatusBadge status={viewing.status} />
                </div>
                <DialogDescription>Placed on {new Date(viewing.date).toLocaleString("en-IN")}</DialogDescription>
              </DialogHeader>

              <div className="grid gap-4 rounded-lg border bg-background p-4 text-sm sm:grid-cols-2">
                <div>
                  <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">Customer</p>
                  <p className="mt-1 font-medium text-foreground">{viewing.customer.name}</p>
                  <p className="text-muted-foreground">{viewing.customer.mobile}</p>
                  {viewing.customer.email ? <p className="text-muted-foreground">{viewing.customer.email}</p> : null}
                </div>
                <div>
                  <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">Delivery Address</p>
                  <p className="mt-1 text-foreground">{viewing.customer.address}</p>
                  <p className="text-muted-foreground">
                    {viewing.customer.city}, {viewing.customer.state} — {viewing.customer.pincode}
                  </p>
                </div>
              </div>

              <div className="space-y-3">
                <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">Ordered Products</p>
                <ul className="divide-y rounded-lg border bg-background">
                  {viewing.items.map((item, idx) => (
                    <li key={item.productId + idx} className="flex items-center gap-3 p-3 text-sm">
                      <SmartImage src={item.image} alt="" className="size-12 shrink-0 rounded-md border bg-muted" />
                      <div className="min-w-0 flex-1">
                        <p className="truncate font-medium text-foreground">{item.name}</p>
                        <p className="text-xs text-muted-foreground">
                          {item.qty} {item.unit === "metre" ? "m" : "pc"} × {formatINR(item.price)}
                        </p>
                      </div>
                      <span className="shrink-0 font-semibold text-primary">{formatINR(item.price * item.qty)}</span>
                    </li>
                  ))}
                </ul>
                <div className="flex items-center justify-between border-t pt-3">
                  <div className="flex items-center gap-2">
                    <span className="text-xs uppercase tracking-wider text-muted-foreground">Update Status:</span>
                    <select
                      aria-label="Update order status"
                      className={selectCls}
                      value={viewing.status}
                      onChange={(e) => updateStatus(viewing.id, e.target.value as OrderStatus)}
                    >
                      {ORDER_STATUSES.map((s) => (
                        <option key={s}>{s}</option>
                      ))}
                    </select>
                  </div>
                  <p className="text-lg font-semibold text-primary">Total: {formatINR(viewing.total)}</p>
                </div>
              </div>
            </>
          ) : null}
        </DialogContent>
      </Dialog>
    </div>
  );
}
