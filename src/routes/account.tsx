import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import {
  Heart,
  LogOut,
  MapPin,
  MessageSquareText,
  Package,
  RotateCcw,
  ShoppingBag,
  User,
} from "lucide-react";
import { useEffect, useMemo, useState, type FormEvent } from "react";
import { toast } from "sonner";

import { StatusBadge } from "@/components/admin/AdminShared";
import { Field } from "@/components/site/Field";
import { ProductCard } from "@/components/site/ProductCard";
import { SmartImage } from "@/components/site/SmartImage";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Textarea } from "@/components/ui/textarea";
import type { BuyerType, Order } from "@/lib/data";
import { formatINR, isValidEmail, isValidMobile, isValidPincode, normaliseMobile } from "@/lib/rules";
import { useStore } from "@/lib/store";

export const Route = createFileRoute("/account")({
  head: () => ({
    meta: [
      { title: "My Account — JP Sanghvi" },
      { name: "description", content: "Manage your demo customer profile, orders, enquiries and wishlist at JP Sanghvi." },
      { name: "robots", content: "noindex" },
    ],
  }),
  component: Page,
});

function Page() {
  const {
    ready,
    currentCustomer,
    customerLogout,
    updateCustomerProfile,
    orders,
    enquiries,
    products,
    wishlist,
    getProduct,
    addToCart,
    openEnquiry,
  } = useStore();
  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [mobile, setMobile] = useState("");
  const [email, setEmail] = useState("");
  const [buyerType, setBuyerType] = useState<BuyerType>("Retail");
  const [address, setAddress] = useState("");
  const [city, setCity] = useState("");
  const [stateVal, setStateVal] = useState("Maharashtra");
  const [pincode, setPincode] = useState("");
  const [errors, setErrors] = useState<{
    name?: string;
    mobile?: string;
    email?: string;
    pincode?: string;
  }>({});

  useEffect(() => {
    if (ready && !currentCustomer) {
      void navigate({ to: "/login", replace: true });
    }
  }, [ready, currentCustomer, navigate]);

  useEffect(() => {
    if (!currentCustomer) return;
    setName(currentCustomer.name);
    setMobile(currentCustomer.mobile);
    setEmail(currentCustomer.email);
    setBuyerType(currentCustomer.buyerType);
    setAddress(currentCustomer.address);
    setCity(currentCustomer.city);
    setStateVal(currentCustomer.state);
    setPincode(currentCustomer.pincode);
  }, [currentCustomer]);

  const myOrders = useMemo(() => {
    if (!currentCustomer) return [];
    const custMob = normaliseMobile(currentCustomer.mobile) ?? currentCustomer.mobile;
    const custEmail = currentCustomer.email.trim().toLowerCase();
    return orders.filter((o) => {
      const oMob = normaliseMobile(o.customer.mobile) ?? o.customer.mobile;
      const oEmail = o.customer.email.trim().toLowerCase();
      return oMob === custMob || (custEmail.length > 0 && oEmail === custEmail);
    });
  }, [orders, currentCustomer]);

  const myEnquiries = useMemo(() => {
    if (!currentCustomer) return [];
    const custMob = normaliseMobile(currentCustomer.mobile) ?? currentCustomer.mobile;
    const custEmail = currentCustomer.email.trim().toLowerCase();
    return enquiries.filter((e) => {
      const eMob = normaliseMobile(e.mobile) ?? e.mobile;
      const eEmail = e.email.trim().toLowerCase();
      return eMob === custMob || (custEmail.length > 0 && eEmail === custEmail);
    });
  }, [enquiries, currentCustomer]);

  const wishlistProducts = useMemo(
    () => products.filter((p) => wishlist.includes(p.id)),
    [products, wishlist],
  );

  if (!ready || !currentCustomer) {
    return <div className="grid min-h-[50dvh] place-items-center text-muted-foreground">Loading account…</div>;
  }

  const reorder = (order: Order) => {
    let added = 0;
    for (const item of order.items) {
      const product = getProduct(item.productId);
      if (product && product.stock > 0) {
        addToCart(product, item.qty);
        added++;
      }
    }
    if (added > 0) {
      void navigate({ to: "/cart" });
    } else {
      toast.error("Items from this order are currently out of stock.");
    }
  };

  const saveProfile = (e: FormEvent) => {
    e.preventDefault();
    const errs: typeof errors = {};
    if (name.trim().length < 2) errs.name = "Enter your full name.";
    if (!isValidMobile(mobile)) errs.mobile = "Enter a valid 10-digit mobile number.";
    if (email.trim() && !isValidEmail(email)) errs.email = "Enter a valid email address.";
    if (pincode.trim() && !isValidPincode(pincode)) errs.pincode = "Enter a valid 6-digit pincode.";
    setErrors(errs);
    if (Object.keys(errs).length > 0) return;

    updateCustomerProfile({
      name: name.trim(),
      mobile: normaliseMobile(mobile) ?? mobile.trim(),
      email: email.trim(),
      buyerType,
      address: address.trim(),
      city: city.trim(),
      state: stateVal.trim(),
      pincode: pincode.trim(),
    });
  };

  return (
    <div className="container-x py-10 pb-24 md:py-14">
      {/* Account Hero Summary */}
      <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border bg-card p-6 shadow-xs sm:p-8">
        <div className="flex min-w-0 items-center gap-4">
          <span className="grid size-14 shrink-0 place-items-center rounded-full bg-primary font-display text-2xl font-semibold text-gold">
            {currentCustomer.name
              .split(/\s+/)
              .map((w) => w[0] ?? "")
              .join("")
              .slice(0, 2)
              .toUpperCase()}
          </span>
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2">
              <h1 className="truncate font-display text-3xl font-medium text-primary sm:text-4xl">
                {currentCustomer.name}
              </h1>
              <span className="rounded-full border border-gold/50 bg-gold/15 px-2.5 py-0.5 text-xs font-medium text-gold-deep">
                {currentCustomer.buyerType}
              </span>
            </div>
            <p className="mt-1 truncate text-sm text-muted-foreground">
              {currentCustomer.mobile}
              {currentCustomer.email ? ` · ${currentCustomer.email}` : ""}
              {currentCustomer.city ? ` · ${currentCustomer.city}` : ""}
            </p>
          </div>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <Button asChild variant="outline" size="sm" className="rounded-full">
            <Link to="/fabrics">
              <ShoppingBag /> Continue Shopping
            </Link>
          </Button>
          <Button
            type="button"
            variant="gold"
            size="sm"
            className="rounded-full"
            onClick={() => {
              customerLogout();
              void navigate({ to: "/login" });
            }}
          >
            <LogOut /> Sign Out
          </Button>
        </div>
      </div>

      <Tabs defaultValue="orders" className="mt-8">
        <TabsList className="flex h-auto w-full flex-wrap justify-start gap-1 rounded-xl bg-muted/60 p-1.5">
          <TabsTrigger value="orders" className="rounded-lg px-4 py-2 text-xs sm:text-sm">
            <Package className="mr-1.5 size-4" /> My Orders ({myOrders.length})
          </TabsTrigger>
          <TabsTrigger value="enquiries" className="rounded-lg px-4 py-2 text-xs sm:text-sm">
            <MessageSquareText className="mr-1.5 size-4" /> My Enquiries ({myEnquiries.length})
          </TabsTrigger>
          <TabsTrigger value="profile" className="rounded-lg px-4 py-2 text-xs sm:text-sm">
            <MapPin className="mr-1.5 size-4" /> Address &amp; Profile
          </TabsTrigger>
          <TabsTrigger value="wishlist" className="rounded-lg px-4 py-2 text-xs sm:text-sm">
            <Heart className="mr-1.5 size-4" /> Wishlist ({wishlistProducts.length})
          </TabsTrigger>
        </TabsList>

        {/* My Orders */}
        <TabsContent value="orders" className="mt-6 space-y-4">
          {myOrders.length === 0 ? (
            <div className="rounded-2xl border border-dashed bg-card py-16 text-center">
              <Package className="mx-auto size-10 text-muted-foreground" />
              <h2 className="mt-3 text-2xl text-primary">No orders placed yet</h2>
              <p className="mt-1 text-sm text-muted-foreground">Browse our fabrics and men’s wear to place your first demo order.</p>
              <Button asChild className="mt-5 rounded-full">
                <Link to="/fabrics">Explore Collections</Link>
              </Button>
            </div>
          ) : (
            myOrders.map((o) => (
              <div key={o.id} className="rounded-2xl border bg-card p-5 shadow-xs">
                <div className="flex flex-wrap items-center justify-between gap-3 border-b pb-3">
                  <div>
                    <span className="font-semibold text-primary">{o.number}</span>
                    <span className="ml-2 text-xs text-muted-foreground">{o.date.slice(0, 10)}</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <StatusBadge status={o.status} />
                    <span className="text-base font-bold text-primary">{formatINR(o.total)}</span>
                  </div>
                </div>
                <ul className="divide-y">
                  {o.items.map((item, idx) => (
                    <li key={item.productId + idx} className="flex items-center gap-3 py-3 text-sm">
                      <SmartImage src={item.image} alt="" className="size-12 shrink-0 rounded-lg border bg-muted" />
                      <div className="min-w-0 flex-1">
                        <Link to="/product/$id" params={{ id: item.productId }} className="block truncate font-medium text-foreground hover:text-secondary">
                          {item.name}
                        </Link>
                        <p className="text-xs text-muted-foreground">
                          {item.qty} {item.unit === "metre" ? "m" : "pc"} × {formatINR(item.price)}
                        </p>
                      </div>
                      <span className="shrink-0 font-medium text-primary">{formatINR(item.price * item.qty)}</span>
                    </li>
                  ))}
                </ul>
                <div className="flex flex-wrap items-center justify-between gap-3 border-t pt-3">
                  <p className="text-xs text-muted-foreground">
                    Delivery: {o.customer.address}, {o.customer.city} — {o.customer.pincode}
                  </p>
                  <Button type="button" size="sm" variant="outline" className="rounded-full" onClick={() => reorder(o)}>
                    <RotateCcw className="size-3.5" /> Reorder to Cart
                  </Button>
                </div>
              </div>
            ))
          )}
        </TabsContent>

        {/* My Enquiries */}
        <TabsContent value="enquiries" className="mt-6 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <p className="text-sm text-muted-foreground">Track your wholesale and product enquiries.</p>
            <Button type="button" size="sm" className="rounded-full" onClick={() => openEnquiry()}>
              <MessageSquareText /> New Wholesale Enquiry
            </Button>
          </div>
          {myEnquiries.length === 0 ? (
            <div className="rounded-2xl border border-dashed bg-card py-16 text-center">
              <MessageSquareText className="mx-auto size-10 text-muted-foreground" />
              <h2 className="mt-3 text-2xl text-primary">No enquiries submitted yet</h2>
              <p className="mt-1 text-sm text-muted-foreground">Use Enquiry Now on any product page or send a bulk wholesale enquiry.</p>
            </div>
          ) : (
            myEnquiries.map((e) => (
              <div key={e.id} className="rounded-2xl border bg-card p-5 shadow-xs">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <h3 className="font-display text-xl font-medium text-primary">{e.productName}</h3>
                    <p className="text-xs text-muted-foreground">
                      Submitted {e.date.slice(0, 10)} · Required quantity: <span className="font-medium text-foreground">{e.quantity}</span>
                    </p>
                  </div>
                  <StatusBadge status={e.status} />
                </div>
                <p className="mt-3 rounded-lg bg-background p-3 text-sm text-muted-foreground">{e.message}</p>
              </div>
            ))
          )}
        </TabsContent>

        {/* Saved Address & Profile */}
        <TabsContent value="profile" className="mt-6">
          <form onSubmit={saveProfile} noValidate className="grid grid-cols-1 gap-4 rounded-2xl border bg-card p-6 sm:grid-cols-2 sm:p-8">
            <div className="flex items-center gap-2 sm:col-span-2">
              <User className="size-5 text-gold-deep" />
              <h2 className="font-display text-2xl font-medium text-primary">Saved Details &amp; Delivery Address</h2>
            </div>
            <Field label="Full Name" htmlFor="prof-name" error={errors.name} required>
              <Input id="prof-name" value={name} onChange={(e) => setName(e.target.value)} />
            </Field>
            <Field label="Buyer Type" htmlFor="prof-type">
              <select
                id="prof-type"
                value={buyerType}
                onChange={(e) => setBuyerType(e.target.value as BuyerType)}
                className="h-9 w-full rounded-md border border-input bg-background px-3 text-sm outline-hidden focus:ring-1 focus:ring-ring"
              >
                <option value="Retail">Retail Customer</option>
                <option value="Wholesale">Wholesale / Boutique</option>
              </select>
            </Field>
            <Field label="Mobile Number" htmlFor="prof-mobile" error={errors.mobile} required>
              <Input id="prof-mobile" value={mobile} onChange={(e) => setMobile(e.target.value)} inputMode="tel" />
            </Field>
            <Field label="Email Address" htmlFor="prof-email" error={errors.email}>
              <Input id="prof-email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} />
            </Field>
            <Field label="Delivery Address" htmlFor="prof-addr" className="sm:col-span-2">
              <Textarea id="prof-addr" rows={3} value={address} onChange={(e) => setAddress(e.target.value)} />
            </Field>
            <Field label="City" htmlFor="prof-city">
              <Input id="prof-city" value={city} onChange={(e) => setCity(e.target.value)} />
            </Field>
            <Field label="State" htmlFor="prof-state">
              <Input id="prof-state" value={stateVal} onChange={(e) => setStateVal(e.target.value)} />
            </Field>
            <Field label="Pincode" htmlFor="prof-pin" error={errors.pincode}>
              <Input id="prof-pin" value={pincode} onChange={(e) => setPincode(e.target.value)} inputMode="numeric" />
            </Field>
            <div className="flex items-end sm:justify-end">
              <Button type="submit" size="xl" className="w-full rounded-full sm:w-auto">
                Save Profile
              </Button>
            </div>
          </form>
        </TabsContent>

        {/* Wishlist */}
        <TabsContent value="wishlist" className="mt-6">
          {wishlistProducts.length === 0 ? (
            <div className="rounded-2xl border border-dashed bg-card py-16 text-center">
              <Heart className="mx-auto size-10 text-muted-foreground" />
              <h2 className="mt-3 text-2xl text-primary">Your wishlist is empty</h2>
              <Button asChild className="mt-5 rounded-full">
                <Link to="/fabrics">Browse Fabrics</Link>
              </Button>
            </div>
          ) : (
            <div className="grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4">
              {wishlistProducts.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          )}
        </TabsContent>
      </Tabs>
    </div>
  );
}
