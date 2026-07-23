import { describe, expect, it } from "vitest";

import {
  b16aSourceRegistry,
  registeredSourceSchema,
  sourceCitationSchema,
  sourceRegistrySchema,
} from "../src/research/sources/registry.js";

describe("B16A source registry", () => {
  it("contains only the approved seed sources from the execution plan", () => {
    expect(b16aSourceRegistry.records).toHaveLength(7);
    expect(b16aSourceRegistry.records.map((record) => record.source.canonicalUrl)).toEqual([
      "https://global.honda/en/tech/engine/car/B16A_integra_vtec/",
      "https://global.honda/jp/tech/engine/car/B16A_integra_vtec/",
      "https://global.honda/en/heritage/episodes/1989vtecengine.html",
      "https://global.honda/en/about/history-digest/75years-history/chapter3/section2_8/",
      "https://www.epa.gov/compliance-and-fuel-economy-data",
      "https://vpic.nhtsa.dot.gov/api/",
      "https://commons.wikimedia.org/wiki/Commons:API",
    ]);
  });

  it("requires a discovery locator for registered records", () => {
    const record = structuredClone(b16aSourceRegistry.records[0]!);
    record.discoveryLocators = [];

    expect(registeredSourceSchema.safeParse(record).success).toBe(false);
  });

  it("requires explicit rights assessment fields", () => {
    const record = structuredClone(b16aSourceRegistry.records[0]!);
    delete (record.rightsAssessment as { notes?: string }).notes;

    expect(registeredSourceSchema.safeParse(record).success).toBe(false);
  });

  it("allows unknown rights only when the limitation is explained", () => {
    const record = structuredClone(b16aSourceRegistry.records[6]!);
    record.rightsAssessment.notes = "unknown";

    expect(sourceRegistrySchema.safeParse({ ...b16aSourceRegistry, records: [record] }).success).toBe(false);
  });

  it("rejects a claim citation without a locator", () => {
    expect(
      sourceCitationSchema.safeParse({
        sourceId: "source-honda-b16a-en",
        locators: [],
        purpose: "B16A identity",
      }).success,
    ).toBe(false);
  });

  it("marks Wikimedia at repository level as per-file rights review", () => {
    const wikimedia = b16aSourceRegistry.records.find((record) => record.source.id === "source-wikimedia-commons-api");

    expect(wikimedia?.rightsAssessment.status).toBe("unknown");
    expect(wikimedia?.rightsAssessment.mediaUse).toBe("verify-per-asset");
  });
});
