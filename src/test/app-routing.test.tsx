import { QueryClient } from "@tanstack/react-query";
import { createRouter, rootRouteId } from "@tanstack/react-router";
import { describe, expect, it } from "vitest";

import { routeTree } from "@/routeTree.gen";

const REQUIRED_PATHS = [
  "/",
  "/fabrics",
  "/mens-collection",
  "/home-accessories",
  "/contact",
  "/about",
  "/product/p1",
  "/cart",
  "/wishlist",
  "/checkout",
  "/login",
  "/account",
  "/admin/login",
  "/admin/dashboard",
];

// Match routes without running loaders or rendering: loaders may need a server or
// network the test run lacks, and jsdom never loads the stylesheets React waits on.
describe("App routing", () => {
  it.each(REQUIRED_PATHS)("matches a dedicated route for %s instead of falling back to not found", (path) => {
    const router = createRouter({ routeTree, context: { queryClient: new QueryClient() } });
    const matches = router.matchRoutes(path);
    expect(matches.at(-1)?.routeId).not.toBe(rootRouteId);
  });

  it("does not expose /womens-collection after removing Women's Collection", () => {
    const router = createRouter({ routeTree, context: { queryClient: new QueryClient() } });
    const matches = router.matchRoutes("/womens-collection");
    expect(matches.at(-1)?.routeId).toBe(rootRouteId);
  });
});
