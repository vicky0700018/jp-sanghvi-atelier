import { createFileRoute, Link } from "@tanstack/react-router";
import { CheckCircle2, Info, UserCheck } from "lucide-react";
import { useEffect, useState, type FormEvent } from "react";

import { Field } from "@/components/site/Field";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import type { Customer, Order } from "@/lib/data";
import { cartTotals, formatINR, isValidEmail, isValidMobile, isValidPincode, normaliseMobile } from "@/lib/rules";
import { useStore } from "@/lib/store";

export const Route = createFileRoute("/checkout")({
  head: () => ({
    meta: [
      { title: "Checkout Demo — JP Sanghvi" },
      { name: "description", content: "Demo checkout for JP Sanghvi. No real payment is processed." },
      { property: "og:title", content: "Checkout Demo — JP Sanghvi" },
      { property: "og:description", content: "Demo checkout for JP Sanghvi. No real payment is processed." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Page,
});

const blank: Customer = { name: "", mobile: "", email: "", address: "", city: "", state: "Maharashtra", pincode: "" };

function Page() {
  const { cart, getProduct, placeOrder, currentCustomer } = useStore();
  const [form, setForm] = useState<Customer>(blank);
  const [prefilled, setPrefilled] = useState(false);
  const [errors, setErrors] = useState<Partial<Record<keyof Customer, string>>>({});
  const [order, setOrder] = useState<Order | null>(null);

  useEffect(() => {
    if (!currentCustomer || prefilled) return;
    setForm((prev) => ({
      name: prev.name || currentCustomer.name,
      mobile: prev.mobile || currentCustomer.mobile,
      email: prev.email || currentCustomer.email,
      address: prev.address || currentCustomer.address,
      city: prev.city || currentCustomer.city,
      state: currentCustomer.state || prev.state,
      pincode: prev.pincode || currentCustomer.pincode,
    }));
    setPrefilled(true);
  }, [currentCustomer, prefilled]);
  const lines = cart.flatMap((c) => {
    const p = getProduct(c.productId);
    return p ? [{ p, qty: c.qty }] : [];
  });
  const { subtotal, total } = cartTotals(lines.map((l) => ({ price: l.p.price, qty: l.qty })));
  const update = (k: keyof Customer) => (e: { target: { value: string } }) => setForm((f) => ({ ...f, [k]: e.target.value }));

  const submit = (e: FormEvent) => {
    e.preventDefault();
    const next: Partial<Record<keyof Customer, string>> = {};
    if (form.name.trim().length < 2) next.name = "Please enter your full name.";
    if (!isValidMobile(form.mobile)) next.mobile = "Enter a valid 10-digit mobile number.";
    if (!isValidEmail(form.email)) next.email = "Enter a valid email address.";
    if (form.address.trim().length < 5) next.address = "Please enter your delivery address.";
    if (!form.city.trim()) next.city = "Please enter your city.";
    if (!form.state.trim()) next.state = "Please enter your state.";
    if (!isValidPincode(form.pincode)) next.pincode = "Enter a valid 6-digit pincode.";
    setErrors(next);
    if (Object.keys(next).length > 0) return;
    const placed = placeOrder({ ...form, mobile: normaliseMobile(form.mobile) ?? form.mobile });
    if (placed) setOrder(placed);
  };

  if (order) {
    return (
      <div className="container-x py-20 text-center" role="status">
        <CheckCircle2 className="mx-auto size-14 text-success" />
        <h1 className="mt-5 text-5xl font-medium text-primary">Demo Order Placed</h1>
        <p className="mt-3 text-muted-foreground">Thank you, {order.customer.name}. Your demo order number is</p>
        <p className="mt-2 font-display text-4xl text-gold-deep">{order.number}</p>
        <p className="mt-3 text-sm text-muted-foreground">Total {formatINR(order.total)} · No payment has been taken.</p>
        <Button asChild size="xl" className="mt-8"><Link to="/">Continue Shopping</Link></Button>
      </div>
    );
  }

  if (lines.length === 0) {
    return (
      <div className="container-x py-24 text-center">
        <h1 className="text-4xl text-primary">Your cart is empty</h1>
        <Button asChild className="mt-6"><Link to="/fabrics">Continue Shopping</Link></Button>
      </div>
    );
  }

  return (
    <div className="container-x py-10 pb-28 md:py-14">
      <p className="eyebrow">Secure Demo</p>
      <h1 className="mt-2 text-5xl font-medium text-primary">Checkout</h1>
      <p className="mt-4 flex items-start gap-2 rounded-md border border-gold/50 bg-card p-3 text-sm">
        <Info className="mt-0.5 size-4 shrink-0 text-gold-deep" /> This is a demo checkout. No actual payment is processed and no goods are dispatched.
      </p>
      {currentCustomer ? (
        <p className="mt-3 flex items-center justify-between gap-3 rounded-md border bg-card px-4 py-2.5 text-xs text-muted-foreground">
          <span className="inline-flex items-center gap-2 text-foreground">
            <UserCheck className="size-4 text-success" /> Signed in as <strong>{currentCustomer.name}</strong> — address details pre-filled.
          </span>
          <Link to="/account" className="shrink-0 font-medium text-secondary hover:underline">My Account</Link>
        </p>
      ) : (
        <p className="mt-3 flex flex-wrap items-center justify-between gap-2 rounded-md border bg-card px-4 py-2.5 text-xs text-muted-foreground">
          <span>Have a demo customer account? Sign in to auto-fill your address &amp; track this order.</span>
          <Link to="/login" search={{ redirect: "/checkout" }} className="font-medium text-secondary hover:underline">Sign In →</Link>
        </p>
      )}
      <form onSubmit={submit} noValidate className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-[minmax(0,1fr)_380px]">
        <div className="grid min-w-0 grid-cols-1 gap-4 rounded-lg border bg-card p-5 sm:grid-cols-2 sm:p-8">
          <h2 className="text-2xl text-primary sm:col-span-2">Customer Details</h2>
          <Field label="Full Name" htmlFor="co-name" error={errors.name} required><Input id="co-name" value={form.name} onChange={update("name")} autoComplete="name" /></Field>
          <Field label="Mobile Number" htmlFor="co-mobile" error={errors.mobile} required><Input id="co-mobile" value={form.mobile} onChange={update("mobile")} inputMode="tel" autoComplete="tel" /></Field>
          <Field label="Email" htmlFor="co-email" error={errors.email} required className="sm:col-span-2"><Input id="co-email" type="email" value={form.email} onChange={update("email")} autoComplete="email" /></Field>
          <Field label="Delivery Address" htmlFor="co-address" error={errors.address} required className="sm:col-span-2"><Textarea id="co-address" rows={3} value={form.address} onChange={update("address")} /></Field>
          <Field label="City" htmlFor="co-city" error={errors.city} required><Input id="co-city" value={form.city} onChange={update("city")} /></Field>
          <Field label="State" htmlFor="co-state" error={errors.state} required><Input id="co-state" value={form.state} onChange={update("state")} /></Field>
          <Field label="Pincode" htmlFor="co-pin" error={errors.pincode} required><Input id="co-pin" value={form.pincode} onChange={update("pincode")} inputMode="numeric" /></Field>
        </div>
        <aside className="h-fit min-w-0 rounded-lg border bg-card p-6">
          <h2 className="text-2xl text-primary">Order Summary</h2>
          <ul className="mt-4 divide-y text-sm">
            {lines.map(({ p, qty }) => (
              <li key={p.id} className="flex justify-between gap-3 py-3">
                <span className="min-w-0"><span className="block truncate font-medium">{p.name}</span><span className="text-muted-foreground">{qty} {p.unit === "metre" ? "m" : "pc"} × {formatINR(p.price)}</span></span>
                <span className="shrink-0 font-medium">{formatINR(p.price * qty)}</span>
              </li>
            ))}
          </ul>
          <dl className="mt-2 space-y-2 border-t pt-4 text-sm">
            <div className="flex justify-between"><dt>Subtotal</dt><dd>{formatINR(subtotal)}</dd></div>
            <div className="flex justify-between text-lg font-semibold text-primary"><dt>Total Amount</dt><dd>{formatINR(total)}</dd></div>
          </dl>
          <Button type="submit" size="xl" className="mt-6 w-full">Place Demo Order</Button>
        </aside>
      </form>
    </div>
  );
}
