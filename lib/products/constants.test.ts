import { describe, expect, it } from "vitest";
import {
  PRODUCTS_API_PATH,
  productReviewSummaryApiPath,
  productReviewsApiPath,
} from "@/lib/products/constants";

describe("product API paths", () => {
  it("exposes list and nested review routes", () => {
    expect(PRODUCTS_API_PATH).toBe("/api/products");
    expect(productReviewsApiPath("general-admission")).toBe(
      "/api/products/general-admission/reviews",
    );
    expect(productReviewSummaryApiPath("general-admission")).toBe(
      "/api/products/general-admission/reviews/summary",
    );
  });
});
