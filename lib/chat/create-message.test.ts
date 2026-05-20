import { describe, expect, it, vi } from "vitest";
import { createMessage } from "@/lib/chat/create-message";

describe("createMessage", () => {
  it("creates a message with role, content, and ISO timestamp", () => {
    vi.stubGlobal("crypto", {
      randomUUID: () => "test-uuid",
    });

    const message = createMessage("user", "Hello WonderWorld");

    expect(message).toEqual({
      id: "test-uuid",
      role: "user",
      content: "Hello WonderWorld",
      createdAt: expect.any(String),
    });
    expect(new Date(message.createdAt).toString()).not.toBe("Invalid Date");

    vi.unstubAllGlobals();
  });
});
