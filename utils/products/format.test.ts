import { describe, expect, it } from "vitest";
import { formatPrice, formatReviewDate } from "@/utils/products/format";

describe("formatPrice", () => {
  it("formats numeric strings as USD currency", () => {
    expect(formatPrice("129")).toBe("$129.00");
  });

  it("returns original string when not a number", () => {
    expect(formatPrice("N/A")).toBe("N/A");
  });
});

describe("formatReviewDate", () => {
  it("formats ISO date strings", () => {
    expect(formatReviewDate("2024-06-15T12:00:00.000Z")).toMatch(/Jun/);
    expect(formatReviewDate("2024-06-15T12:00:00.000Z")).toMatch(/2024/);
  });

  it("formats Date objects", () => {
    expect(formatReviewDate(new Date("2024-12-01T00:00:00.000Z"))).toMatch(
      /Dec/,
    );
  });
});
