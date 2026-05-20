import { describe, expect, it } from "vitest";
import { parseApiResponse } from "@/lib/api/parse-response";

function mockResponse(
  ok: boolean,
  body: unknown,
  status = ok ? 200 : 400,
): Response {
  return {
    ok,
    status,
    json: async () => body,
  } as Response;
}

describe("parseApiResponse", () => {
  it("returns parsed JSON when response is ok", async () => {
    const data = await parseApiResponse<{ id: string }>(
      mockResponse(true, { id: "general-admission" }),
    );
    expect(data).toEqual({ id: "general-admission" });
  });

  it("throws API error message from body", async () => {
    await expect(
      parseApiResponse(
        mockResponse(false, { error: "Product not found" }, 404),
      ),
    ).rejects.toThrow("Product not found");
  });

  it("throws status fallback when body has no error field", async () => {
    await expect(
      parseApiResponse(mockResponse(false, null, 502)),
    ).rejects.toThrow("Request failed with status 502");
  });
});
