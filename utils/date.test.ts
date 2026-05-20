import { describe, expect, it } from "vitest";
import { daysFromNow } from "@/utils/date";

describe("daysFromNow", () => {
  it("returns a date in the future", () => {
    const now = Date.now();
    const result = daysFromNow(7);
    const sevenDaysMs = 7 * 24 * 60 * 60 * 1000;
    expect(result.getTime()).toBeGreaterThanOrEqual(now + sevenDaysMs - 1000);
    expect(result.getTime()).toBeLessThanOrEqual(now + sevenDaysMs + 1000);
  });
});
