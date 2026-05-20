import { Loader2, Sparkles, Ticket } from "lucide-react";
import { ChatMessageMarkdown } from "@/components/chat/chat-message-markdown";
import { Button } from "@/components/ui/button";
import { ReviewCard } from "@/components/products/review-card";
import { formatPrice } from "@/utils/products/format";
import type { Review } from "@/app/generated/prisma/client";
import type { ProductDto } from "@/types/product";
import { cn } from "@/utils";

type ProductDetailViewProps = {
  product: ProductDto;
  reviews: Review[];
  summary: string | null;
  onSummarizeReviews?: () => void;
  isSummarizing?: boolean;
  summarizeError?: string | null;
};

export function ProductDetailView({
  product,
  reviews,
  summary,
  onSummarizeReviews,
  isSummarizing = false,
  summarizeError = null,
}: ProductDetailViewProps) {
  const averageRating =
    reviews.length > 0
      ? reviews.reduce((sum, review) => sum + review.rating, 0) / reviews.length
      : null;

  const showSummary = Boolean(summary);
  const showSummarizeAction =
    reviews.length > 0 && !showSummary && onSummarizeReviews;

  return (
    <div className="space-y-10">
      <section className="overflow-hidden rounded-3xl border border-border bg-card shadow-lg">
        <div className="bg-gradient-to-br from-violet-500/15 via-fuchsia-500/10 to-amber-500/10 px-6 py-8 sm:px-8">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div className="flex items-start gap-4">
              <div className="flex size-14 shrink-0 items-center justify-center rounded-2xl bg-background shadow-sm">
                <Ticket className="size-7 text-violet-600 dark:text-violet-400" />
              </div>
              <div className="space-y-1">
                <h1 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
                  {product.name}
                </h1>
                {averageRating !== null ? (
                  <p className="text-sm text-muted-foreground">
                    {averageRating.toFixed(1)} average from {reviews.length}{" "}
                    {reviews.length === 1 ? "review" : "reviews"}
                  </p>
                ) : (
                  <p className="text-sm text-muted-foreground">
                    No reviews yet
                  </p>
                )}
              </div>
            </div>
            <p className="text-2xl font-bold text-violet-700 dark:text-violet-300">
              {formatPrice(product.price)}
            </p>
          </div>
        </div>
        {product.description ? (
          <p className="border-t border-border px-6 py-6 text-base leading-relaxed text-muted-foreground sm:px-8">
            {product.description}
          </p>
        ) : null}
      </section>

      <section className="space-y-4">
        <h2 className="text-xl font-semibold tracking-tight text-foreground">
          Guest reviews
        </h2>

        {showSummary && summary ? (
          <div
            className={cn(
              "relative overflow-hidden rounded-2xl border border-violet-200/60 bg-gradient-to-br from-violet-500/8 via-card to-fuchsia-500/5 p-6 shadow-sm",
              "dark:border-violet-500/25",
            )}
          >
            <div
              aria-hidden
              className="pointer-events-none absolute -right-8 -top-8 size-32 rounded-full bg-violet-400/15 blur-2xl"
            />
            <div className="relative flex gap-3">
              <div className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-violet-500/15 text-violet-700 dark:bg-violet-400/20 dark:text-violet-200">
                <Sparkles className="size-5" />
              </div>
              <div className="min-w-0 space-y-1">
                <p className="text-xs font-semibold tracking-wide text-violet-700 uppercase dark:text-violet-300">
                  What guests are saying
                </p>
                <div className="text-sm text-foreground/90">
                  <ChatMessageMarkdown content={summary} variant="assistant" />
                </div>
              </div>
            </div>
          </div>
        ) : null}

        {showSummarizeAction ? (
          <div className="rounded-2xl border border-dashed border-violet-300/50 bg-violet-500/5 px-6 py-5 dark:border-violet-500/30">
            <p className="text-sm text-muted-foreground">
              Get a quick AI summary of recent guest reviews.
            </p>
            <Button
              type="button"
              className="mt-3"
              onClick={onSummarizeReviews}
              disabled={isSummarizing}
            >
              {isSummarizing ? (
                <>
                  <Loader2 className="size-4 animate-spin" />
                  Summarizing…
                </>
              ) : (
                <>
                  <Sparkles className="size-4" />
                  Summarize reviews
                </>
              )}
            </Button>
            {summarizeError ? (
              <p className="mt-2 text-sm text-destructive">{summarizeError}</p>
            ) : null}
          </div>
        ) : null}

        {reviews.length === 0 ? (
          <p className="rounded-2xl border border-dashed border-border bg-muted/30 px-6 py-10 text-center text-sm text-muted-foreground">
            No reviews for this product yet.
          </p>
        ) : (
          <ul className="space-y-4">
            {reviews.map((review) => (
              <li key={review.id}>
                <ReviewCard review={review} />
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  );
}
