import { QueryClient } from "@tanstack/react-query";
import { createRouter, rootRouteId } from "@tanstack/react-router";
import { describe, expect, it } from "vitest";

import { routeTree } from "@/routeTree.gen";
import { services } from "@/data/site";

// Match routes without running loaders or rendering: loaders may need a server or
// network the test run lacks, and jsdom never loads the stylesheets React waits on.
const makeRouter = () => createRouter({ routeTree, context: { queryClient: new QueryClient() } });

describe("App routing", () => {
  it.each(["/", "/about", "/services", "/conditions", "/patient-guide", "/contact"])(
    "matches a page for %s instead of falling back to not found",
    (path) => {
      const matches = makeRouter().matchRoutes(path);
      expect(matches.at(-1)?.routeId).not.toBe(rootRouteId);
    },
  );

  it("has a detail page for every service", () => {
    const router = makeRouter();
    for (const { slug } of services) {
      const matches = router.matchRoutes(`/services/${slug}`);
      expect(matches.at(-1)?.routeId).toBe("/services/$slug");
    }
  });
});
