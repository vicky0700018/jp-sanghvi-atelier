import { createFileRoute, Link } from "@tanstack/react-router";

import { ProductCard } from "@/components/site/ProductCard";
import { Button } from "@/components/ui/button";
import { useStore } from "@/lib/store";

export const Route = createFileRoute("/wishlist")({
  head: () => ({
    meta: [
      { title: "Wishlist — JP Sanghvi" },
      { name: "description", content: "Fabrics and products you have saved at JP Sanghvi." },
      { property: "og:title", content: "Wishlist — JP Sanghvi" },
      { property: "og:description", content: "Fabrics and products you have saved at JP Sanghvi." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Page,
});

function Page() {
  const { wishlist, products } = useStore();
  const items = products.filter((p) => wishlist.includes(p.id));
  return (
    <div className="container-x py-10 pb-24 md:py-14">
      <p className="eyebrow">Saved for Later</p>
      <h1 className="mt-2 text-5xl font-medium text-primary">Wishlist</h1>
      {items.length === 0 ? (
        <div className="mt-10 rounded-lg border border-dashed bg-card py-20 text-center">
          <h2 className="text-3xl text-primary">Nothing saved yet</h2>
          <p className="mt-2 text-sm text-muted-foreground">Tap the heart on any product to save it here.</p>
          <Button asChild className="mt-6"><Link to="/fabrics">Explore Fabrics</Link></Button>
        </div>
      ) : (
        <div className="mt-8 grid grid-cols-1 gap-5 min-[480px]:grid-cols-2 lg:grid-cols-4">
          {items.map((p) => (<ProductCard key={p.id} product={p} />))}
        </div>
      )}
    </div>
  );
}
