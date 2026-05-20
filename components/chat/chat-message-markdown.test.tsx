import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { ChatMessageMarkdown } from "@/components/chat/chat-message-markdown";

describe("ChatMessageMarkdown", () => {
  it("renders markdown paragraphs for assistant messages", () => {
    render(
      <ChatMessageMarkdown
        variant="assistant"
        content={"Hello **WonderWorld**!\n\n- Tickets\n- Rides"}
      />,
    );

    expect(screen.getByText(/Hello/)).toBeInTheDocument();
    expect(screen.getByText("WonderWorld")).toBeInTheDocument();
    expect(screen.getByText("Tickets")).toBeInTheDocument();
    expect(screen.getByText("Rides")).toBeInTheDocument();
  });

  it("renders inline code for user messages", () => {
    render(
      <ChatMessageMarkdown variant="user" content="Try `FastLane` pass" />,
    );

    expect(screen.getByText("FastLane")).toBeInTheDocument();
  });
});
