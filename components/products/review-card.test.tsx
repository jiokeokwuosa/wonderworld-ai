import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { ReviewCard } from "@/components/products/review-card";

const review = {
  id: "rev_01",
  productId: "general-admission",
  userId: "user_maya_chen",
  rating: 5,
  comment: "Fireworks were the highlight.",
  createdAt: "2024-06-15T12:00:00.000Z",
  updatedAt: "2024-06-15T12:00:00.000Z",
};

describe("ReviewCard", () => {
  it("renders formatted user label, comment, and rating", () => {
    render(<ReviewCard review={review} />);

    expect(screen.getByText("Maya Chen")).toBeInTheDocument();
    expect(
      screen.getByText("Fireworks were the highlight."),
    ).toBeInTheDocument();
    expect(screen.getByLabelText("5 out of 5 stars")).toBeInTheDocument();
  });
});
