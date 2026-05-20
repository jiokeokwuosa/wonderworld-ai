import { describe, expect, it } from "vitest";
import { buildReviewSummaryInput } from "@/utils/server/build-review-summary-input";

describe("buildReviewSummaryInput", () => {
  it("builds numbered review lines for the LLM", () => {
    const input = buildReviewSummaryInput("General Admission", [
      { rating: 5, comment: "Amazing day!" },
      { rating: 4, comment: "Crowded at lunch." },
    ]);

    expect(input).toContain("Product: General Admission");
    expect(input).toContain('1. Rating 5/5: "Amazing day!"');
    expect(input).toContain('2. Rating 4/5: "Crowded at lunch."');
  });
});
