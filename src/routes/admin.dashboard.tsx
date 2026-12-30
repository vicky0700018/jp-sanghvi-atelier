import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { LogOut } from "lucide-react";
import { useEffect } from "react";

import { Button } from "@/components/ui/button";
import { ENQUIRY_STATUSES, ORDER_STATUSES, type EnquiryStatus, type OrderStatus } from "@/lib/data";
import { formatINR } from "@/lib/rules";
import { useStore } from "@/lib/store";

export const Route = createFileRoute("/admin/dashboard")({
  head: () => ({ meta: [{ title: "Admin Dashboard — JP Sanghvi" }, { name: "description", content: "Demo admin dashboard for the JP Sanghvi website." }, { name: "robots", content: "noindex" }] }),
  component: Page,
});

const selectCls = "h-9 rounded-md border border-input bg-card px-2 text-sm";

function Page() {
  const { ready, adminAuth, logout, products, categories, orders, enquiries, set } = useStore();
  const navigate = useNavigate();
  useEffect(() => {
    if (ready && !adminAuth) void navigate({ to: "/admin/login", replace: true });
  }, [ready, adminAuth, navigate]);
  if (!ready || !adminAuth) return <div className="grid min-h-dvh place-items-center text-muted-foreground">Loading…</div>;

  const live = orders.filter((o) => o.status !== "Cancelled");
  const stats: [string, string][] = [
    ["Total Products", String(products.length)],
    ["Total Categories", String(categories.length)],
    ["Total Orders", String(orders.length)],
    ["Pending Orders", String(orders.filter((o) => o.status === "Pending").length)],
    ["Total Customers", String(new Set(orders.map((o) => o.customer.mobile)).size)],
    ["Wholesale Enquiries", String(enquiries.length)],
    ["Available Stock", String(products.reduce((s, p) => s + p.stock, 0))],
    ["Demo Revenue", formatINR(live.reduce((s, o) => s + o.total, 0))],
  ];
  const max = Math.max(1, ...live.map((o) => o.total));

  return (
    <div className="min-h-dvh bg-background">
      <header className="bg-primary-deep text-ivory">
        <div className="container-x flex h-16 items-center justify-between gap-3">
          <span className="font-display text-2xl">JP Sanghvi Admin</span>
          <div className="flex items-center gap-2">
            <Button asChild variant="outline-light" size="sm"><Link to="/">View Website</Link></Button>
            <Button variant="gold" size="sm" onClick={logout}><LogOut /> Logout</Button>
          </div>
        </div>
      </header>
      <main className="container-x space-y-10 py-8">
        <section className="grid grid-cols-2 gap-3 lg:grid-cols-4">
          {stats.map(([label, value]) => (
            <div key={label} className="rounded-lg border bg-card p-5">
              <p className="text-xs uppercase tracking-wider text-muted-foreground">{label}</p>
              <p className="mt-2 font-display text-3xl text-primary">{value}</p>
            </div>
          ))}
        </section>

        <section className="rounded-lg border bg-card p-5">
          <h2 className="text-2xl text-primary">Sales Summary</h2>
          <div className="mt-5 flex h-44 items-end gap-2">
            {[...live].reverse().map((o) => (
              <div key={o.id} className="flex-1 rounded-t-sm bg-secondary transition-colors hover:bg-gold" style={{ height: `${Math.max(4, (o.total / max) * 100)}%` }} title={`${o.number}: ${formatINR(o.total)}`} />
            ))}
          </div>
          <p className="mt-2 text-xs text-muted-foreground">Demo order value, oldest to newest.</p>
        </section>

        <section className="rounded-lg border bg-card p-5">
          <h2 className="text-2xl text-primary">Wholesale Enquiries</h2>
          <div className="mt-4 overflow-x-auto">
            <table className="w-full min-w-[760px] text-left text-sm">
              <thead className="text-xs uppercase tracking-wider text-muted-foreground"><tr><th className="py-2">Customer</th><th>Mobile</th><th>Email</th><th>Product</th><th>Quantity</th><th>Message</th><th>Status</th></tr></thead>
              <tbody className="divide-y">
                {enquiries.map((e) => (
                  <tr key={e.id} className="align-top">
                    <td className="py-3 pr-3 font-medium">{e.name}</td><td className="pr-3">{e.mobile}</td><td className="pr-3">{e.email || "—"}</td>
                    <td className="pr-3">{e.productName}</td><td className="pr-3">{e.quantity}</td><td className="max-w-xs pr-3 text-muted-foreground">{e.message}</td>
                    <td>
                      <select aria-label={`Status for ${e.name}`} className={selectCls} value={e.status}
                        onChange={(ev) => set("enquiries", (l) => l.map((x) => (x.id === e.id ? { ...x, status: ev.target.value as EnquiryStatus } : x)))}>
                        {ENQUIRY_STATUSES.map((s) => (<option key={s}>{s}</option>))}
                      </select>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <section className="rounded-lg border bg-card p-5">
          <h2 className="text-2xl text-primary">Orders</h2>
          <div className="mt-4 overflow-x-auto">
            <table className="w-full min-w-[760px] text-left text-sm">
              <thead className="text-xs uppercase tracking-wider text-muted-foreground"><tr><th className="py-2">Order</th><th>Customer</th><th>Items</th><th>Total</th><th>Status</th></tr></thead>
              <tbody className="divide-y">
                {orders.map((o) => (
                  <tr key={o.id} className="align-top">
                    <td className="py-3 pr-3 font-medium">{o.number}<span className="block text-xs font-normal text-muted-foreground">{o.date.slice(0, 10)}</span></td>
                    <td className="pr-3">{o.customer.name}<span className="block text-xs text-muted-foreground">{o.customer.mobile} · {o.customer.city}</span></td>
                    <td className="pr-3 text-muted-foreground">{o.items.map((i) => `${i.name} × ${i.qty}`).join(", ")}</td>
                    <td className="pr-3 font-medium">{formatINR(o.total)}</td>
                    <td>
                      <select aria-label={`Status for ${o.number}`} className={selectCls} value={o.status}
                        onChange={(ev) => set("orders", (l) => l.map((x) => (x.id === o.id ? { ...x, status: ev.target.value as OrderStatus } : x)))}>
                        {ORDER_STATUSES.map((s) => (<option key={s}>{s}</option>))}
                      </select>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      </main>
    </div>
  );
}
