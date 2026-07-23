import { describe, expect, it } from "vitest";

import { b16aSourceInventory, sourceInventorySchema } from "../src/research/sources/registry.js";

describe("B16A source inventory", () => {
  it("keeps seed sources and bounded candidates in one registered inventory", () => {
    expect(b16aSourceInventory.entries).toHaveLength(14);
    expect(b16aSourceInventory.entries.filter((entry) => entry.status === "approved-seed")).toHaveLength(7);
    expect(b16aSourceInventory.entries.every((entry) => entry.record.source.id.length > 0)).toBe(true);
  });

  it("does not let duplicate source IDs enter the inventory", () => {
    const duplicateInventory = {
      ...b16aSourceInventory,
      entries: [...b16aSourceInventory.entries, b16aSourceInventory.entries[0]!],
    };

    expect(sourceInventorySchema.safeParse(duplicateInventory).success).toBe(false);
  });

  it("keeps rights-sensitive technical and media leads visibly gated", () => {
    const jstage = b16aSourceInventory.entries.find(
      (entry) => entry.record.source.id === "source-jstage-vtec-mechanism-1989",
    );
    const brochure = b16aSourceInventory.entries.find(
      (entry) => entry.record.source.id === "source-honda-del-sol-brochure-1994-importarchive",
    );

    expect(jstage?.status).toBe("rights-review-required");
    expect(brochure?.record.rightsAssessment.mediaUse).toBe("permission-required");
  });
});
