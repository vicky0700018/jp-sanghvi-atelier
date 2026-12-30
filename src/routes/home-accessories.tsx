import { createFileRoute } from "@tanstack/react-router";

import { CollectionPage } from "@/components/site/CollectionPage";
import { collectionSearch } from "@/lib/collection-search";

const title = "Home Linen & Accessories — JP Sanghvi";
const description = "Pure cotton bedsheets, Birla Century and Asian Paints home linen, and Park Avenue, Killer and Fanatic perfumes.";

export const Route = createFileRoute("/home-accessories")({
  validateSearch: collectionSearch,
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Page,
});

function Page() {
  const search = Route.useSearch();
  const navigate = Route.useNavigate();
  return (
    <CollectionPage
      section="home"
      eyebrow="For Your Home"
      title="Home Linen & Accessories"
      intro="Pure cotton bedsheets and home linen, with perfumes and gift sets from popular brands."
      heroImage="/images/bedsheet.jpg"
      typeLabel="Category"
      search={search}
      setSearch={(patch) => navigate({ to: ".", search: (prev) => ({ ...prev, ...patch }), replace: true, resetScroll: false })}
    />
  );
}
