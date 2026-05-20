import { describe, expect, it } from "vitest";
import { z } from "zod";
import { HttpError } from "@/lib/errors";
import { parseSchema } from "@/validation/parse-schema";

describe("parseSchema", () => {
  const schema = z.object({
    name: z.string().min(1),
  });

  it("returns parsed data when valid", () => {
    expect(parseSchema(schema, { name: "WonderWorld" })).toEqual({
      name: "WonderWorld",
    });
  });

  it("throws HttpError 400 with formatted message when invalid", () => {
    try {
      parseSchema(schema, { name: "" });
      expect.fail("expected HttpError");
    } catch (error) {
      expect(error).toBeInstanceOf(HttpError);
      expect((error as HttpError).status).toBe(400);
      expect((error as HttpError).message.length).toBeGreaterThan(0);
    }
  });
});
