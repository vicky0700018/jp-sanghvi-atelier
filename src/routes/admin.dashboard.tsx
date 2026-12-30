import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import {
  Award,
  Building2,
  ExternalLink,
  FolderTree,
  Home,
  LayoutDashboard,
  LogOut,
  Menu,
  MessageSquareText,
  Package,
  Settings,
  ShoppingCart,
  Users,
} from "lucide-react";
import { useEffect, useState } from "react";

import { AdminBrands } from "@/components/admin/AdminBrands";
import { AdminCategories } from "@/components/admin/AdminCategories";
import { AdminCustomers } from "@/components/admin/AdminCustomers";
import { AdminEnquiries } from "@/components/admin/AdminEnquiries";
import { AdminHomepage } from "@/components/admin/AdminHomepage";
import { AdminOverview } from "@/components/admin/AdminOverview";
import { AdminProducts } from "@/components/admin/AdminProducts";
import { AdminOrders } from "@/components/admin/AdminOrders";
import { AdminBusinessInfo, AdminWebsiteSettings } from "@/components/admin/AdminSettings";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { useStore } from "@/lib/store";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/admin/dashboard")({
  head: () => ({
    meta: [
      { title: "Admin Dashboard — JP Sanghvi" },
      { name: "description", content: "Demo admin dashboard for the JP Sanghvi website." },
      { name: "robots", content: "noindex" },
    ],
  }),
  component: Page,
});

type TabId =
  | "overview"
  | "products"
  | "categories"
  | "brands"
  | "orders"
  | "customers"
  | "enquiries"
  | "homepage"
  | "business"
  | "settings";

const TABS: { id: TabId; label: string; icon: typeof LayoutDashboard }[] = [
  { id: "overview", label: "Overview", icon: LayoutDashboard },
  { id: "products", label: "Products", icon: Package },
  { id: "categories", label: "Categories", icon: FolderTree },
  { id: "brands", label: "Brands", icon: Award },
  { id: "orders", label: "Orders", icon: ShoppingCart },
  { id: "customers", label: "Customers", icon: Users },
  { id: "enquiries", label: "Wholesale Enquiries", icon: MessageSquareText },
  { id: "homepage", label: "Homepage Content", icon: Home },
  { id: "business", label: "Business Info", icon: Building2 },
  { id: "settings", label: "Website Settings", icon: Settings },
];

function SidebarNav({
  active,
  onSelect,
  counts,
}: {
  active: TabId;
  onSelect: (id: TabId) => void;
  counts: Partial<Record<TabId, number>>;
}) {
  const { settings } = useStore();
  return (
    <div className="flex h-full flex-col bg-sidebar text-sidebar-foreground">
      <div className="border-b border-sidebar-border px-5 py-5">
        <p className="text-[10px] font-medium uppercase tracking-[0.28em] text-gold">Showroom Panel</p>
        <p className="mt-1 truncate font-display text-2xl font-semibold text-ivory">{settings.siteName}</p>
      </div>
      <nav className="flex-1 space-y-1 overflow-y-auto p-3" aria-label="Admin sections">
        {TABS.map((t) => {
          const isActive = active === t.id;
          const badge = counts[t.id];
          return (
            <button
              key={t.id}
              type="button"
              onClick={() => onSelect(t.id)}
              className={cn(
                "flex w-full items-center justify-between gap-2 rounded-md px-3.5 py-2.5 text-left text-sm transition-colors",
                isActive
                  ? "bg-sidebar-primary font-medium text-sidebar-primary-foreground"
                  : "text-sidebar-foreground/80 hover:bg-sidebar-accent hover:text-sidebar-accent-foreground",
              )}
            >
              <span className="flex min-w-0 items-center gap-3">
                <t.icon className="size-4 shrink-0" />
                <span className="truncate">{t.label}</span>
              </span>
              {badge !== undefined && badge > 0 ? (
                <span
                  className={cn(
                    "rounded-full px-2 py-0.5 text-[11px] font-semibold",
                    isActive ? "bg-primary-deep text-gold" : "bg-sidebar-accent text-ivory",
                  )}
                >
                  {badge}
                </span>
              ) : null}
            </button>
          );
        })}
      </nav>
      <div className="border-t border-sidebar-border p-4 text-xs text-sidebar-foreground/60">
        Demo admin · Changes persist in browser storage.
      </div>
    </div>
  );
}

function Page() {
  const { ready, adminAuth, logout, orders, enquiries, products } = useStore();
  const navigate = useNavigate();
  const [tab, setTab] = useState<TabId>("overview");
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    if (ready && !adminAuth) void navigate({ to: "/admin/login", replace: true });
  }, [ready, adminAuth, navigate]);

  if (!ready || !adminAuth) {
    return <div className="grid min-h-dvh place-items-center text-muted-foreground">Loading…</div>;
  }

  const selectTab = (next: string) => {
    setTab(next as TabId);
    setMobileOpen(false);
  };

  const pendingOrders = orders.filter((o) => o.status === "Pending").length;
  const pendingEnquiries = enquiries.filter((e) => e.status === "Pending").length;
  const counts: Partial<Record<TabId, number>> = {
    products: products.length,
    orders: pendingOrders,
    enquiries: pendingEnquiries,
  };

  const currentTab = TABS.find((t) => t.id === tab) ?? TABS[0]!;

  return (
    <div className="flex min-h-dvh bg-background">
      {/* Desktop Sidebar */}
      <aside className="hidden w-64 shrink-0 border-r border-sidebar-border lg:sticky lg:top-0 lg:block lg:h-dvh">
        <SidebarNav active={tab} onSelect={selectTab} counts={counts} />
      </aside>

      <div className="flex min-w-0 flex-1 flex-col">
        {/* Top Bar */}
        <header className="sticky top-0 z-30 border-b bg-card/95 backdrop-blur-md">
          <div className="flex h-16 items-center justify-between gap-3 px-4 sm:px-6 lg:px-8">
            <div className="flex min-w-0 items-center gap-3">
              <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
                <SheetTrigger asChild>
                  <button
                    type="button"
                    aria-label="Open admin menu"
                    className="grid size-10 place-items-center rounded-md border text-primary hover:bg-muted lg:hidden"
                  >
                    <Menu className="size-5" />
                  </button>
                </SheetTrigger>
                <SheetContent side="left" className="w-[82%] max-w-xs border-r-0 bg-sidebar p-0 text-ivory">
                  <SheetHeader className="sr-only">
                    <SheetTitle>Admin Navigation</SheetTitle>
                  </SheetHeader>
                  <SidebarNav active={tab} onSelect={selectTab} counts={counts} />
                </SheetContent>
              </Sheet>
              <div className="min-w-0">
                <p className="text-[10px] uppercase tracking-[0.22em] text-gold-deep">Admin Dashboard</p>
                <h1 className="truncate font-display text-2xl font-medium text-primary sm:text-3xl">
                  {currentTab.label}
                </h1>
              </div>
            </div>

            <div className="flex shrink-0 items-center gap-2">
              <Button asChild variant="outline" size="sm">
                <Link to="/">
                  <ExternalLink /> <span className="hidden sm:inline">View Website</span>
                </Link>
              </Button>
              <Button variant="gold" size="sm" onClick={logout}>
                <LogOut /> <span className="hidden sm:inline">Logout</span>
              </Button>
            </div>
          </div>
        </header>

        <main className="flex-1 p-4 pb-16 sm:p-6 lg:p-8">
          <div className="mx-auto max-w-6xl">
            {tab === "overview" ? <AdminOverview onNavigate={selectTab} /> : null}
            {tab === "products" ? <AdminProducts /> : null}
            {tab === "categories" ? <AdminCategories /> : null}
            {tab === "brands" ? <AdminBrands /> : null}
            {tab === "orders" ? <AdminOrders /> : null}
            {tab === "customers" ? <AdminCustomers /> : null}
            {tab === "enquiries" ? <AdminEnquiries /> : null}
            {tab === "homepage" ? <AdminHomepage /> : null}
            {tab === "business" ? <AdminBusinessInfo /> : null}
            {tab === "settings" ? <AdminWebsiteSettings /> : null}
          </div>
        </main>
      </div>
    </div>
  );
}
