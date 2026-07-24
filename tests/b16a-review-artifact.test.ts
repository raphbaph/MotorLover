import { describe, expect, it } from "vitest";

import { b16aAdversarialReview } from "../src/research/reviews/b16a-adversarial.js";

describe("B16A adversarial review artifact", () => {
  it("records corrected qualifiers while retaining unresolved release blockers", () => {
    expect(b16aAdversarialReview.state).toBe("complete");
    expect(b16aAdversarialReview.verdict).toBe("return-for-research");
    expect(b16aAdversarialReview.diffs).toHaveLength(2);
    expect(b16aAdversarialReview.findings.find((finding) => finding.id === "finding-b16a-vtec-switch-conditions")?.status).toBe("corrected");
    expect(b16aAdversarialReview.blockers).toEqual([
      "finding-b16a-compression-family-scope",
      "finding-b16a-us-b16a3-evidence",
      "finding-b16a-documentary-media-rights",
    ]);
  });
});
