"use client";

import {
  useMutation,
  useQuery,
  useQueryClient,
  type UseMutationResult,
  type UseQueryResult,
} from "@tanstack/react-query";
import {
  getProductById,
  getProductReviews,
  getProducts,
  postProductReviewSummary,
} from "@/lib/api/products";
import { productKeys } from "@/lib/query/keys";
import type {
  ProductDto,
  ProductReviewSummaryResponse,
  ProductReviewsPayload,
} from "@/types/product";

export function useProductsQuery(): UseQueryResult<ProductDto[], Error> {
  return useQuery<ProductDto[], Error>({
    queryKey: productKeys.list(),
    queryFn: getProducts,
  });
}

export function useProductQuery(
  productId: string,
): UseQueryResult<ProductDto, Error> {
  return useQuery<ProductDto, Error>({
    queryKey: productKeys.detail(productId),
    queryFn: () => getProductById(productId),
  });
}

export function useProductReviewsQuery(
  productId: string,
): UseQueryResult<ProductReviewsPayload, Error> {
  return useQuery<ProductReviewsPayload, Error>({
    queryKey: productKeys.reviews(productId),
    queryFn: () => getProductReviews(productId),
  });
}

export function useSummarizeProductReviewsMutation(
  productId: string,
): UseMutationResult<ProductReviewSummaryResponse, Error, void> {
  const queryClient = useQueryClient();

  return useMutation<ProductReviewSummaryResponse, Error, void>({
    mutationFn: () => postProductReviewSummary(productId),
    onSuccess: () => {
      void queryClient.invalidateQueries({
        queryKey: productKeys.reviews(productId),
      });
    },
  });
}
