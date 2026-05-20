import type {
  Product,
  Review,
  ReviewSummary,
} from "@/app/generated/prisma/client";
import { prisma } from "@/lib/prisma";

export const LATEST_REVIEWS_LIMIT = 10;

export class ProductRepository {
  findMany(): Promise<Product[]> {
    return prisma.product.findMany({
      orderBy: { name: "asc" },
    });
  }

  findById(id: string): Promise<Product | null> {
    return prisma.product.findUnique({
      where: { id },
    });
  }

  findReviewsByProductId(productId: string): Promise<Review[]> {
    return prisma.review.findMany({
      where: { productId },
      orderBy: { createdAt: "desc" },
    });
  }

  findLatestReviewsByProductId(
    productId: string,
    limit = LATEST_REVIEWS_LIMIT,
  ): Promise<Review[]> {
    return prisma.review.findMany({
      where: { productId },
      orderBy: { createdAt: "desc" },
      take: limit,
    });
  }

  findValidReviewSummaryByProductId(
    productId: string,
  ): Promise<ReviewSummary | null> {
    return prisma.reviewSummary.findFirst({
      where: {
        productId,
        expiresAt: { gt: new Date() },
      },
    });
  }

  upsertReviewSummary(data: {
    productId: string;
    content: string;
    expiresAt: Date;
  }): Promise<ReviewSummary> {
    const id = `summary-${data.productId}`;

    return prisma.reviewSummary.upsert({
      where: { productId: data.productId },
      create: {
        id,
        productId: data.productId,
        content: data.content,
        expiresAt: data.expiresAt,
      },
      update: {
        content: data.content,
        expiresAt: data.expiresAt,
      },
    });
  }
}

export const productRepository = new ProductRepository();
