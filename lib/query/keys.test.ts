import { describe, expect, it } from "vitest";
import { productKeys } from "@/lib/query/keys";

describe("productKeys", () => {
  it("builds stable hierarchical query keys", () => {
    expect(productKeys.all).toEqual(["products"]);
    expect(productKeys.list()).toEqual(["products", "list"]);
    expect(productKeys.detail("fastlane-pass")).toEqual([
      "products",
      "detail",
      "fastlane-pass",
    ]);
    expect(productKeys.reviews("fastlane-pass")).toEqual([
      "products",
      "detail",
      "fastlane-pass",
      "reviews",
    ]);
  });
});
