import { ArrowRight } from "lucide-react";

import { ORDER_STATUSES, SECTION_LABEL, SECTIONS } from "@/lib/data";
import { formatINR } from "@/lib/rules";
import { useStore } from "@/lib/store";

import { StatusBadge } from "./AdminShared";

export function AdminOverview({ onNavigate }: { onNavigate: (tab: string) => void }) {
  const { products, categories, orders, enquiries } = useStore();
  const liveOrders = orders.filter((o) => o.status !== "Cancelled");
  const totalRevenue = liveOrders.reduce((s, o) => s + o.total, 0);
  const totalStock = products.reduce((s, p) => s + p.stock, 0);
  const totalCustomers = new Set(orders.map((o) => o.customer.mobile)).size;
  const pendingOrders = orders.filter((o) => o.status === "Pending").length;

  const stats: { label: string; value: string; hint: string; tab: string }[] = [
    { label: "Total Products", value: String(products.length), hint: `${products.filter((p) => p.stock <= 0).length} out of stock`, tab: "products" },
    { label: "Total Categories", value: String(categories.length), hint: `${categories.filter((c) => c.enabled).length} enabled`, tab: "categories" },
    { label: "Total Orders", value: String(orders.length), hint: `${liveOrders.length} active`, tab: "orders" },
    { label: "Pending Orders", value: String(pendingOrders), hint: "Awaiting confirmation", tab: "orders" },
    { label: "Total Customers", value: String(totalCustomers), hint: "Unique mobile records", tab: "customers" },
    { label: "Wholesale Enquiries", value: String(enquiries.length), hint: `${enquiries.filter((e) => e.status === "Pending").length} pending`, tab: "enquiries" },
    { label: "Available Stock", value: totalStock.toLocaleString("en-IN"), hint: "Metres & pieces", tab: "products" },
    { label: "Demo Revenue", value: formatINR(totalRevenue), hint: "Active orders total", tab: "orders" },
  ];

  const recentOrders = [...liveOrders].sort((a, b) => a.date.localeCompare(b.date)).slice(-8);
  const maxOrderVal = Math.max(1, ...recentOrders.map((o) => o.total));

  const sectionBreakdown = SECTIONS.map((sec) => {
    const items = products.filter((p) => p.section === sec);
    const stock = items.reduce((s, p) => s + p.stock, 0);
    return { section: sec, label: SECTION_LABEL[sec], count: items.length, stock };
  });
  const maxSectionCount = Math.max(1, ...sectionBreakdown.map((s) => s.count));

  const statusCounts = ORDER_STATUSES.map((st) => ({
    status: st,
    count: orders.filter((o) => o.status === st).length,
  }));
  const maxStatusCount = Math.max(1, ...statusCounts.map((s) => s.count));

  return (
    <div className="space-y-8">
      <div className="grid grid-cols-2 gap-3 sm:gap-4 xl:grid-cols-4">
        {stats.map((item) => (
          <button
            key={item.label}
            type="button"
            onClick={() => onNavigate(item.tab)}
            className="group rounded-lg border bg-card p-4 text-left transition-all hover:-translate-y-0.5 hover:border-gold hover:shadow-soft sm:p-5"
          >
            <p className="text-[11px] font-medium uppercase tracking-wider text-muted-foreground">{item.label}</p>
            <p className="mt-2 font-display text-3xl font-medium text-primary sm:text-4xl">{item.value}</p>
            <p className="mt-1 flex items-center justify-between text-xs text-muted-foreground">
              <span className="truncate">{item.hint}</span>
              <ArrowRight className="size-3.5 shrink-0 text-gold-deep opacity-0 transition-opacity group-hover:opacity-100" />
            </p>
          </button>
        ))}
      </div>

      {/* Native CSS Sales Summary Bar Chart */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        <section className="min-w-0 rounded-lg border bg-card p-5 lg:col-span-2">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <div>
              <h2 className="text-2xl font-medium text-primary">Sales Summary</h2>
              <p className="text-xs text-muted-foreground">Recent live demo orders (oldest to newest)</p>
            </div>
            <span className="text-sm font-semibold text-primary">Total: {formatINR(totalRevenue)}</span>
          </div>
          {recentOrders.length === 0 ? (
            <p className="py-12 text-center text-sm text-muted-foreground">No live orders to chart yet.</p>
          ) : (
            <div className="mt-6">
              <div className="grid h-52 grid-cols-4 items-end gap-2 border-b pb-2 sm:grid-cols-8 sm:gap-3">
                {recentOrders.map((o) => {
                  const pct = Math.max(8, Math.round((o.total / maxOrderVal) * 100));
                  return (
                    <div key={o.id} className="group flex h-full flex-col items-center justify-end gap-1.5">
                      <span className="text-[10px] font-medium text-muted-foreground opacity-0 transition-opacity group-hover:opacity-100">
                        {formatINR(o.total)}
                      </span>
                      <div
                        className="w-full max-w-[44px] rounded-t-sm bg-secondary transition-all duration-300 group-hover:bg-gold"
                        style={{ height: `${pct}%` }}
                        title={`${o.number}: ${formatINR(o.total)}`}
                      />
                    </div>
                  );
                })}
              </div>
              <div className="mt-2 grid grid-cols-4 gap-2 text-center text-[10px] text-muted-foreground sm:grid-cols-8 sm:gap-3">
                {recentOrders.map((o) => (
                  <div key={o.id} className="truncate">
                    <span className="block font-medium text-foreground">{o.date.slice(5, 10)}</span>
                    <span className="block truncate">{formatINR(o.total)}</span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </section>

        {/* Native CSS Order Status & Catalogue Distribution */}
        <section className="min-w-0 space-y-6 rounded-lg border bg-card p-5">
          <div>
            <h2 className="text-2xl font-medium text-primary">Order Status</h2>
            <div className="mt-4 space-y-2.5">
              {statusCounts.map((s) => (
                <div key={s.status} className="space-y-1">
                  <div className="flex justify-between text-xs">
                    <span className="font-medium text-foreground">{s.status}</span>
                    <span className="text-muted-foreground">{s.count}</span>
                  </div>
                  <div className="h-2 overflow-hidden rounded-full bg-muted">
                    <div
                      className="h-full rounded-full bg-primary transition-all duration-500"
                      style={{ width: `${(s.count / maxStatusCount) * 100}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="border-t pt-5">
            <h2 className="text-2xl font-medium text-primary">Catalogue Mix</h2>
            <div className="mt-4 space-y-2.5">
              {sectionBreakdown.map((sec) => (
                <div key={sec.section} className="space-y-1">
                  <div className="flex justify-between text-xs">
                    <span className="font-medium text-foreground">{sec.label}</span>
                    <span className="text-muted-foreground">
                      {sec.count} items · {sec.stock} stock
                    </span>
                  </div>
                  <div className="h-2 overflow-hidden rounded-full bg-muted">
                    <div
                      className="h-full rounded-full bg-gold transition-all duration-500"
                      style={{ width: `${(sec.count / maxSectionCount) * 100}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      </div>

      {/* Quick Recent Tables */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <section className="min-w-0 rounded-lg border bg-card p-5">
          <div className="flex items-center justify-between gap-2">
            <h2 className="text-2xl font-medium text-primary">Recent Orders</h2>
            <button type="button" onClick={() => onNavigate("orders")} className="text-xs font-medium text-secondary hover:underline">
              Manage all →
            </button>
          </div>
          <div className="mt-4 divide-y">
            {orders.slice(0, 5).map((o) => (
              <div key={o.id} className="flex flex-wrap items-center justify-between gap-2 py-3 text-sm">
                <div className="min-w-0 flex-1">
                  <p className="truncate font-medium text-foreground">{o.number} · {o.customer.name}</p>
                  <p className="text-xs text-muted-foreground">{o.date.slice(0, 10)} · {o.items.length} items</p>
                </div>
                <div className="flex shrink-0 items-center gap-2">
                  <span className="font-medium text-primary">{formatINR(o.total)}</span>
                  <StatusBadge status={o.status} />
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="min-w-0 rounded-lg border bg-card p-5">
          <div className="flex items-center justify-between gap-2">
            <h2 className="text-2xl font-medium text-primary">Recent Enquiries</h2>
            <button type="button" onClick={() => onNavigate("enquiries")} className="text-xs font-medium text-secondary hover:underline">
              Manage all →
            </button>
          </div>
          <div className="mt-4 divide-y">
            {enquiries.slice(0, 5).map((e) => (
              <div key={e.id} className="flex flex-wrap items-center justify-between gap-2 py-3 text-sm">
                <div className="min-w-0 flex-1">
                  <p className="truncate font-medium text-foreground">{e.name} · {e.quantity}</p>
                  <p className="truncate text-xs text-muted-foreground">{e.productName}</p>
                </div>
                <StatusBadge status={e.status} />
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
