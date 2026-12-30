import { createFileRoute } from "@tanstack/react-router";

import { CollectionPage } from "@/components/site/CollectionPage";
import { collectionSearch } from "@/lib/collection-search";

const title = "Fabrics — JP Sanghvi";
const description = "Premium fabrics by the metre: Giza cotton, pure linen, gabardine, digital prints, ethnic, suiting and shirting fabrics from JP Sanghvi.";

export const Route = createFileRoute("/fabrics")({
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
      section="fabrics"
      eyebrow="Premium Fabrics"
      title="Fabrics"
      intro="Giza cotton, pure linen, gabardine, digital prints, ethnic weaves, suitings and shirtings — sold by the metre and in bulk."
      heroImage="/images/fabric-display.jpg"
      typeLabel="Fabric Type"
      search={search}
      setSearch={(patch) => navigate({ to: ".", search: (prev) => ({ ...prev, ...patch }), replace: true, resetScroll: false })}
    />
  );
}
