// Filters for the four collection pages live in the URL so they survive refresh and sharing.
export type CollectionSearch = {
  type?: string | undefined;
  brand?: string | undefined;
  price?: string | undefined;
  stock?: string | undefined;
  sort?: string | undefined;
  tag?: string | undefined;
};

const readString = (value: unknown): string | undefined =>
  typeof value === "string" && value.length > 0 ? value : undefined;

export function collectionSearch(search: Record<string, unknown>): CollectionSearch {
  return {
    type: readString(search["type"]),
    brand: readString(search["brand"]),
    price: readString(search["price"]),
    stock: readString(search["stock"]),
    sort: readString(search["sort"]),
    tag: readString(search["tag"]),
  };
}
