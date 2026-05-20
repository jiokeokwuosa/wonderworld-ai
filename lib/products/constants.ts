export const PRODUCTS_API_PATH = "/api/products";

export const REVIEW_SUMMARY_TTL_DAYS = 30;

export function productReviewsApiPath(productId: string): string {
  return `/api/products/${productId}/reviews`;
}

export function productReviewSummaryApiPath(productId: string): string {
  return `/api/products/${productId}/reviews/summary`;
}
