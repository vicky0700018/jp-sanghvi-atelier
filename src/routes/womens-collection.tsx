import { createFileRoute } from "@tanstack/react-router";

import { CollectionPage } from "@/components/site/CollectionPage";
import { collectionSearch } from "@/lib/collection-search";

const title = "Women's Collection — JP Sanghvi";
const description = "Women's ethnic fabrics, digital prints, premium linen, traditional textiles and fashion collections at JP Sanghvi.";

export const Route = createFileRoute("/womens-collection")({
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
      section="womens"
      eyebrow="For Her"
      title="Women's Collection"
      intro="Ethnic silks, digital prints, premium linen and traditional Indian fabrics, alongside ready kurta sets."
      heroImage="/images/womens-ethnic.jpg"
      typeLabel="Collection"
      search={search}
      setSearch={(patch) => navigate({ to: ".", search: (prev) => ({ ...prev, ...patch }), replace: true, resetScroll: false })}
    />
  );
}
