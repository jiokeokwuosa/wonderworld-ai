import { describe, expect, it } from "vitest";
import { HttpError } from "@/lib/errors";
import { parseProductIdParams } from "@/server/validation/product.validation";

describe("parseProductIdParams", () => {
  it("parses a valid productId", () => {
    expect(parseProductIdParams({ productId: "general-admission" })).toEqual({
      productId: "general-admission",
    });
  });

  it("trims whitespace from productId", () => {
    expect(parseProductIdParams({ productId: "  fastlane-pass  " })).toEqual({
      productId: "fastlane-pass",
    });
  });

  it("throws when productId is missing", () => {
    expect(() => parseProductIdParams({})).toThrow(HttpError);
  });

  it("throws when productId is an array", () => {
    expect(() =>
      parseProductIdParams({ productId: ["general-admission"] }),
    ).toThrow("productId must be a single value");
  });
});
