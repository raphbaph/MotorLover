import { describe, expect, it } from "vitest";

import robots from "../src/app/robots.js";
import sitemap from "../src/app/sitemap.js";
import { catalogEntries } from "../src/read-model/catalog.js";

describe("launch hardening surfaces", () => {
  it("keeps browse entries searchable across the four pilot architectures", () => {
    expect(catalogEntries).toHaveLength(4);
    expect(new Set(catalogEntries.map((entry) => entry.architecture))).toEqual(
      new Set(["inline-four", "inline-six", "pushrod-v8", "rotary"]),
    );
    expect(catalogEntries.every((entry) => entry.searchText.toLowerCase().includes(entry.label.toLowerCase().split(" ")[0] ?? ""))).toBe(true);
  });

  it("exposes crawl policy and both public routes", () => {
    const robotPolicy = robots();
    const routes = sitemap();
    expect(robotPolicy.rules).toBeDefined();
    expect(robotPolicy.sitemap).toContain("/sitemap.xml");
    expect(routes.map((route) => new URL(route.url).pathname)).toEqual(["/", "/browse"]);
  });
});
