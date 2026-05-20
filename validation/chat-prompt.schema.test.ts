import { describe, expect, it } from "vitest";
import {
  chatComposerSchema,
  chatPromptSchema,
} from "@/validation/chat-prompt.schema";

describe("chatPromptSchema", () => {
  it("accepts non-empty prompts up to 1000 characters", () => {
    expect(chatPromptSchema.parse("  What are park hours?  ")).toBe(
      "What are park hours?",
    );
  });

  it("rejects empty prompts", () => {
    expect(() => chatPromptSchema.parse("   ")).toThrow();
  });

  it("rejects prompts over 1000 characters", () => {
    expect(() => chatPromptSchema.parse("a".repeat(1001))).toThrow();
  });
});

describe("chatComposerSchema", () => {
  it("wraps prompt in an object", () => {
    expect(chatComposerSchema.parse({ prompt: "Hello" })).toEqual({
      prompt: "Hello",
    });
  });
});
