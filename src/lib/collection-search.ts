import { z } from "zod";

// Filters for the four collection pages live in the URL so they survive refresh and sharing.
export const collectionSearch = z.object({
  type: z.string().optional(),
  brand: z.string().optional(),
  price: z.string().optional(),
  stock: z.string().optional(),
  sort: z.string().optional(),
  tag: z.string().optional(),
});
export type CollectionSearch = z.infer<typeof collectionSearch>;
