"use client";

import { notFound } from "next/navigation";
import { ProductDetailView } from "@/components/products/product-detail-view";
import { SiteHeader } from "@/components/layout/site-header";
import {
  useProductQuery,
  useProductReviewsQuery,
  useSummarizeProductReviewsMutation,
} from "@/hooks/queries/use-products";

type ProductDetailPageContentProps = {
  productId: string;
};

export function ProductDetailPageContent({
  productId,
}: ProductDetailPageContentProps) {
  const {
    data: product,
    isPending: isProductPending,
    isError: isProductError,
    error: productError,
  } = useProductQuery(productId);

  const {
    data: reviewsPayload,
    isPending: isReviewsPending,
    isError: isReviewsError,
    error: reviewsError,
  } = useProductReviewsQuery(productId);

  const {
    mutate: summarizeReviews,
    isPending: isSummarizing,
    isError: isSummarizeError,
    error: summarizeError,
    reset: resetSummarize,
  } = useSummarizeProductReviewsMutation(productId);

  if (isProductPending || isReviewsPending) {
    return (
      <main className="min-h-dvh bg-background px-4 py-8">
        <div className="mx-auto max-w-3xl space-y-8">
          <SiteHeader
            title="Product details"
            backHref="/products"
            backLabel="All products"
          />
          <p className="text-center text-sm text-muted-foreground">
            Loading product…
          </p>
        </div>
      </main>
    );
  }

  if (
    isProductError &&
    productError instanceof Error &&
    productError.message === "Product not found"
  ) {
    notFound();
  }

  if (isProductError || !product) {
    return (
      <main className="min-h-dvh bg-background px-4 py-8">
        <div className="mx-auto max-w-3xl space-y-8">
          <SiteHeader
            title="Product details"
            backHref="/products"
            backLabel="All products"
          />
          <p className="rounded-2xl border border-destructive/30 bg-destructive/10 px-4 py-3 text-sm text-destructive">
            {productError instanceof Error
              ? productError.message
              : "Could not load this product."}
          </p>
        </div>
      </main>
    );
  }

  if (isReviewsError) {
    return (
      <main className="min-h-dvh bg-background px-4 py-8">
        <div className="mx-auto max-w-3xl space-y-8">
          <SiteHeader
            title="Product details"
            backHref="/products"
            backLabel="All products"
          />
          <p className="rounded-2xl border border-destructive/30 bg-destructive/10 px-4 py-3 text-sm text-destructive">
            {reviewsError instanceof Error
              ? reviewsError.message
              : "Could not load reviews for this product."}
          </p>
        </div>
      </main>
    );
  }

  const reviews = reviewsPayload?.reviews ?? [];
  const summary = reviewsPayload?.summary ?? null;

  const summarizeErrorMessage =
    isSummarizeError && summarizeError instanceof Error
      ? summarizeError.message
      : null;

  return (
    <main className="min-h-dvh bg-background px-4 py-8">
      <div className="mx-auto max-w-3xl space-y-8">
        <SiteHeader
          title="Product details"
          backHref="/products"
          backLabel="All products"
        />
        <ProductDetailView
          product={product}
          reviews={reviews}
          summary={summary}
          onSummarizeReviews={() => {
            resetSummarize();
            summarizeReviews();
          }}
          isSummarizing={isSummarizing}
          summarizeError={summarizeErrorMessage}
        />
      </div>
    </main>
  );
}
