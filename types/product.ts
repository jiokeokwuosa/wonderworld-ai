import type { Review } from "@/app/generated/prisma/client";

export type { Review };

export type ProductDto = {
  id: string;
  name: string;
  description: string | null;
  price: string;
  createdAt: string;
  updatedAt: string;
};

export type ProductReviewsRouteContext = {
  params: Promise<{ productId: string }>;
};

export type ProductReviewsPayload = {
  reviews: Review[];
  /** Cached AI summary only; null when none or expired */
  summary: string | null;
};

export type ProductReviewSummaryResponse = {
  summary: string;
};

export type ReviewSummaryInputReview = {
  rating: number;
  comment: string;
};
