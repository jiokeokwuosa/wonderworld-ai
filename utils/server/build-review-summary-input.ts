import type { ReviewSummaryInputReview } from "@/types/product";

export function buildReviewSummaryInput(
  productName: string,
  reviews: ReviewSummaryInputReview[],
): string {
  const reviewLines = reviews
    .map(
      (review, index) =>
        `${index + 1}. Rating ${review.rating}/5: "${review.comment}"`,
    )
    .join("\n");

  return `Product: ${productName}\n\nRecent guest reviews:\n${reviewLines}`;
}
