import {
  PRODUCTS_API_PATH,
  productReviewSummaryApiPath,
  productReviewsApiPath,
} from "@/lib/products/constants";
import { parseApiResponse } from "@/lib/api/parse-response";
import type {
  ProductDto,
  ProductReviewSummaryResponse,
  ProductReviewsPayload,
} from "@/types/product";

export async function getProducts(): Promise<ProductDto[]> {
  const response = await fetch(PRODUCTS_API_PATH);
  return parseApiResponse<ProductDto[]>(response);
}

export async function getProductById(productId: string): Promise<ProductDto> {
  const products = await getProducts();
  const product = products.find((item) => item.id === productId);
  if (!product) {
    throw new Error("Product not found");
  }
  return product;
}

export async function getProductReviews(
  productId: string,
): Promise<ProductReviewsPayload> {
  const response = await fetch(productReviewsApiPath(productId));
  return parseApiResponse<ProductReviewsPayload>(response);
}

export async function postProductReviewSummary(
  productId: string,
): Promise<ProductReviewSummaryResponse> {
  const response = await fetch(productReviewSummaryApiPath(productId), {
    method: "POST",
  });
  return parseApiResponse<ProductReviewSummaryResponse>(response);
}
