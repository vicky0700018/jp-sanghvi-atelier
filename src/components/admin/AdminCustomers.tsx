import { Eye, Mail, MapPin, Phone, Search } from "lucide-react";
import { useMemo, useState } from "react";

import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import type { BuyerType, Customer, Order } from "@/lib/data";
import { formatINR, normaliseMobile } from "@/lib/rules";
import { useStore } from "@/lib/store";

import { StatusBadge } from "./AdminShared";

type CustomerRecord = {
  key: string;
  customer: Customer;
  buyerType?: BuyerType | undefined;
  registered: boolean;
  orders: Order[];
  totalSpent: number;
  lastOrderDate: string;
};

export function AdminCustomers() {
  const { orders, customerAccounts } = useStore();
  const [query, setQuery] = useState("");
  const [selected, setSelected] = useState<CustomerRecord | null>(null);

  const records = useMemo(() => {
    const map = new Map<string, CustomerRecord>();

    for (const acc of customerAccounts) {
      const key = normaliseMobile(acc.mobile) || acc.email.toLowerCase() || acc.name;
      map.set(key, {
        key,
        customer: acc,
        buyerType: acc.buyerType,
        registered: true,
        orders: [],
        totalSpent: 0,
        lastOrderDate: acc.createdAt,
      });
    }

    for (const o of orders) {
      const key = normaliseMobile(o.customer.mobile) || o.customer.email.toLowerCase() || o.customer.name;
      const existing = map.get(key);
      const spent = o.status === "Cancelled" ? 0 : o.total;
      if (existing) {
        existing.orders.push(o);
        existing.totalSpent += spent;
        if (o.date > existing.lastOrderDate) {
          existing.lastOrderDate = o.date;
          if (!existing.registered) existing.customer = o.customer;
        }
      } else {
        map.set(key, {
          key,
          customer: o.customer,
          registered: false,
          orders: [o],
          totalSpent: spent,
          lastOrderDate: o.date,
        });
      }
    }
    return [...map.values()].sort((a, b) => b.lastOrderDate.localeCompare(a.lastOrderDate));
  }, [orders, customerAccounts]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return records;
    return records.filter(
      (r) =>
        r.customer.name.toLowerCase().includes(q) ||
        r.customer.mobile.includes(q) ||
        r.customer.email.toLowerCase().includes(q) ||
        r.customer.city.toLowerCase().includes(q),
    );
  }, [records, query]);

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-3xl font-medium text-primary">Customer Management</h2>
        <p className="text-sm text-muted-foreground">Browse registered customer accounts and guest buyers along with their order history.</p>
      </div>

      <div className="rounded-lg border bg-card p-4">
        <div className="relative max-w-md">
          <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search by name, mobile, email or city..."
            className="pl-9"
          />
        </div>
      </div>

      <div className="overflow-hidden rounded-lg border bg-card">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[760px] text-left text-sm">
            <thead className="border-b bg-muted/40 text-xs uppercase tracking-wider text-muted-foreground">
              <tr>
                <th className="px-4 py-3">Customer</th>
                <th className="px-3 py-3">Contact</th>
                <th className="px-3 py-3">Location</th>
                <th className="px-3 py-3">Type</th>
                <th className="px-3 py-3">Orders</th>
                <th className="px-3 py-3">Total Spent</th>
                <th className="px-3 py-3">Last Activity</th>
                <th className="px-4 py-3 text-right">History</th>
              </tr>
            </thead>
            <tbody className="divide-y">
              {filtered.length === 0 ? (
                <tr>
                  <td colSpan={8} className="py-12 text-center text-muted-foreground">No matching customers found.</td>
                </tr>
              ) : (
                filtered.map((r) => (
                  <tr key={r.key} className="hover:bg-muted/20">
                    <td className="px-4 py-3 font-medium text-foreground">
                      {r.customer.name}
                      {r.registered ? (
                        <span className="ml-2 rounded-full border border-gold/50 bg-gold/15 px-2 py-0.5 text-[10px] font-medium text-gold-deep">
                          Account
                        </span>
                      ) : null}
                    </td>
                    <td className="px-3 py-3">
                      <span>{r.customer.mobile}</span>
                      {r.customer.email ? <span className="block text-xs text-muted-foreground">{r.customer.email}</span> : null}
                    </td>
                    <td className="px-3 py-3 text-muted-foreground">{r.customer.city}, {r.customer.state}</td>
                    <td className="px-3 py-3 text-xs text-muted-foreground">{r.buyerType ?? "Guest"}</td>
                    <td className="px-3 py-3">{r.orders.length}</td>
                    <td className="px-3 py-3 font-semibold text-primary">{formatINR(r.totalSpent)}</td>
                    <td className="px-3 py-3 text-muted-foreground">{r.lastOrderDate.slice(0, 10)}</td>
                    <td className="px-4 py-3 text-right">
                      <Button type="button" variant="ghost" size="sm" onClick={() => setSelected(r)}>
                        <Eye /> View History
                      </Button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      <Dialog open={Boolean(selected)} onOpenChange={(o) => (!o ? setSelected(null) : undefined)}>
        <DialogContent className="max-h-[90dvh] w-[calc(100%-1.5rem)] max-w-2xl overflow-y-auto bg-card">
          {selected ? (
            <>
              <DialogHeader>
                <DialogTitle className="font-display text-3xl font-medium text-primary">{selected.customer.name}</DialogTitle>
                <DialogDescription>
                  {selected.buyerType ? `${selected.buyerType} Account · ` : ""}
                  {selected.orders.length} {selected.orders.length === 1 ? "order" : "orders"} · Total spent {formatINR(selected.totalSpent)}
                </DialogDescription>
              </DialogHeader>

              <div className="space-y-2 rounded-lg border bg-background p-4 text-sm">
                <p className="flex items-center gap-2"><Phone className="size-4 text-gold-deep" /> {selected.customer.mobile}</p>
                {selected.customer.email ? (
                  <p className="flex items-center gap-2"><Mail className="size-4 text-gold-deep" /> {selected.customer.email}</p>
                ) : null}
                {selected.customer.address ? (
                  <p className="flex items-start gap-2">
                    <MapPin className="mt-0.5 size-4 shrink-0 text-gold-deep" />
                    <span>{selected.customer.address}, {selected.customer.city}, {selected.customer.state} — {selected.customer.pincode}</span>
                  </p>
                ) : null}
              </div>

              <div className="space-y-3">
                <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">Order History</p>
                {selected.orders.length === 0 ? (
                  <p className="rounded-lg border bg-background p-4 text-sm text-muted-foreground">No orders placed by this customer yet.</p>
                ) : (
                  <div className="space-y-3">
                    {selected.orders.map((o) => (
                      <div key={o.id} className="rounded-lg border bg-background p-4 text-sm">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <div>
                            <span className="font-medium text-primary">{o.number}</span>
                            <span className="ml-2 text-xs text-muted-foreground">{o.date.slice(0, 10)}</span>
                          </div>
                          <div className="flex items-center gap-3">
                            <span className="font-semibold text-primary">{formatINR(o.total)}</span>
                            <StatusBadge status={o.status} />
                          </div>
                        </div>
                        <ul className="mt-2 space-y-1 border-t pt-2 text-xs text-muted-foreground">
                          {o.items.map((i, idx) => (
                            <li key={i.productId + idx}>
                              {i.name} — {i.qty} {i.unit === "metre" ? "m" : "pc"} × {formatINR(i.price)}
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </>
          ) : null}
        </DialogContent>
      </Dialog>
    </div>
  );
}
