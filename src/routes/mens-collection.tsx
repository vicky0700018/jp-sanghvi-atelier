import { createFileRoute } from "@tanstack/react-router";

import { CollectionPage } from "@/components/site/CollectionPage";
import { collectionSearch } from "@/lib/collection-search";

const title = "Men's Collection — JP Sanghvi";
const description = "Men's kurtas, formal and casual shirts, suit lengths and branded suiting and shirting at JP Sanghvi.";

export const Route = createFileRoute("/mens-collection")({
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
      section="mens"
      eyebrow="For Him"
      title="Men's Collection"
      intro="Ready-made kurtas, formal and casual shirts, and premium suiting and shirting from India's finest mills."
      heroImage="/images/mens-fabric.jpg"
      typeLabel="Collection"
      search={search}
      setSearch={(patch) => navigate({ to: ".", search: (prev) => ({ ...prev, ...patch }), replace: true, resetScroll: false })}
    />
  );
}
