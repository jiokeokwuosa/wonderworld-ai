import type { Review } from "@/app/generated/prisma/client";
import { formatReviewDate } from "@/utils/products/format";
import { StarRating } from "@/components/products/star-rating";

type ReviewCardProps = {
  review: Review;
};

function formatUserLabel(userId: string): string {
  return userId
    .replace(/^user_/, "")
    .split("_")
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join(" ");
}

export function ReviewCard({ review }: ReviewCardProps) {
  return (
    <article className="rounded-2xl border border-border bg-card p-5 shadow-sm">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="text-sm font-medium text-foreground">
          {formatUserLabel(review.userId)}
        </p>
        <StarRating rating={review.rating} />
      </div>
      <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
        {review.comment}
      </p>
      <p className="mt-3 text-xs text-muted-foreground/80">
        {formatReviewDate(review.createdAt)}
      </p>
    </article>
  );
}
