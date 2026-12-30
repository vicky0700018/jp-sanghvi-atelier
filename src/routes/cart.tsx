import { createFileRoute, Link } from "@tanstack/react-router";
import { Trash2 } from "lucide-react";

import { QtyInput } from "@/components/site/QtyInput";
import { SmartImage } from "@/components/site/SmartImage";
import { Button } from "@/components/ui/button";
import { cartTotals, formatINR } from "@/lib/rules";
import { stepFor, useStore } from "@/lib/store";

export const Route = createFileRoute("/cart")({
  head: () => ({
    meta: [
      { title: "Shopping Cart — JP Sanghvi" },
      { name: "description", content: "Review the fabrics and products in your JP Sanghvi shopping cart." },
      { property: "og:title", content: "Shopping Cart — JP Sanghvi" },
      { property: "og:description", content: "Review the fabrics and products in your JP Sanghvi shopping cart." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Page,
});

function Page() {
  const { cart, getProduct, setCartQty, removeFromCart } = useStore();
  const lines = cart.flatMap((c) => {
    const p = getProduct(c.productId);
    return p ? [{ p, qty: c.qty }] : [];
  });
  const { subtotal, total } = cartTotals(lines.map((l) => ({ price: l.p.price, qty: l.qty })));

  return (
    <div className="container-x py-10 pb-28 md:py-14">
      <p className="eyebrow">Your Selection</p>
      <h1 className="mt-2 text-5xl font-medium text-primary">Shopping Cart</h1>
      {lines.length === 0 ? (
        <div className="mt-10 rounded-lg border border-dashed bg-card py-20 text-center">
          <h2 className="text-3xl text-primary">Your cart is empty</h2>
          <Button asChild className="mt-6"><Link to="/fabrics">Continue Shopping</Link></Button>
        </div>
      ) : (
        <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-[minmax(0,1fr)_360px]">
          <ul className="min-w-0 divide-y rounded-lg border bg-card">
            {lines.map(({ p, qty }) => (
              <li key={p.id} className="grid grid-cols-[88px_minmax(0,1fr)] gap-4 p-4 sm:grid-cols-[110px_minmax(0,1fr)_auto] sm:items-center">
                <Link to="/product/$id" params={{ id: p.id }} className="aspect-[4/5] overflow-hidden rounded-md bg-muted">
                  <SmartImage src={p.images[0]} alt={p.name} className="size-full" />
                </Link>
                <div className="min-w-0">
                  <p className="text-[11px] uppercase tracking-wider text-gold-deep">{p.brand}</p>
                  <Link to="/product/$id" params={{ id: p.id }} className="font-display text-xl leading-tight hover:text-secondary">{p.name}</Link>
                  <p className="mt-1 text-sm text-muted-foreground">{formatINR(p.price)} / {p.unit}</p>
                  <div className="mt-3 flex flex-wrap items-center gap-3">
                    <QtyInput size="sm" value={qty} onChange={(n) => setCartQty(p.id, n)} step={stepFor(p)} max={p.stock} unit={p.unit} />
                    <button type="button" onClick={() => removeFromCart(p.id)} className="inline-flex items-center gap-1 text-xs text-destructive hover:underline">
                      <Trash2 className="size-3.5" /> Remove
                    </button>
                  </div>
                </div>
                <p className="col-span-2 text-right text-lg font-semibold text-primary sm:col-span-1">{formatINR(p.price * qty)}</p>
              </li>
            ))}
          </ul>
          <aside className="h-fit min-w-0 rounded-lg border bg-card p-6">
            <h2 className="text-2xl text-primary">Order Summary</h2>
            <dl className="mt-4 space-y-2 text-sm">
              <div className="flex justify-between"><dt>Subtotal ({lines.length} items)</dt><dd>{formatINR(subtotal)}</dd></div>
              <div className="flex justify-between text-muted-foreground"><dt>Delivery</dt><dd>Confirmed on call</dd></div>
              <div className="flex justify-between border-t pt-3 text-lg font-semibold text-primary"><dt>Total</dt><dd>{formatINR(total)}</dd></div>
            </dl>
            <Button asChild size="xl" className="mt-6 w-full"><Link to="/checkout">Proceed to Checkout</Link></Button>
            <Button asChild variant="outline" className="mt-3 h-11 w-full"><Link to="/fabrics">Continue Shopping</Link></Button>
          </aside>
        </div>
      )}
    </div>
  );
}
