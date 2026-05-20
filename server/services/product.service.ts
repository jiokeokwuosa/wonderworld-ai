import { HttpError } from "@/lib/errors";
import {
  completeText,
  summarizeProductReviews,
  summarizeProductReviewsWithOllama,
} from "@/server/llm/client";
import { REVIEW_SUMMARY_TTL_DAYS } from "@/lib/products/constants";
import { daysFromNow } from "@/utils/date";
import { buildReviewSummaryInput } from "@/utils/server/build-review-summary-input";
import { reviewSummaryInstructions } from "@/server/llm/prompts/generate-prompt";
import {
  LATEST_REVIEWS_LIMIT,
  productRepository,
} from "@/server/repositories/product.repository";
import type {
  ProductDto,
  ProductReviewSummaryResponse,
  ProductReviewsPayload,
} from "@/types/product";

const MAX_OUTPUT_TOKENS = 250;

export class ProductService {
  async listProducts(): Promise<ProductDto[]> {
    const products = await productRepository.findMany();
    return products.map(({ price, createdAt, updatedAt, ...product }) => ({
      ...product,
      price: price.toString(),
      createdAt: createdAt.toISOString(),
      updatedAt: updatedAt.toISOString(),
    }));
  }

  async listReviewsByProductId(
    productId: string,
  ): Promise<ProductReviewsPayload> {
    const product = await productRepository.findById(productId);
    if (!product) {
      throw new HttpError(404, `Product not found: ${productId}`);
    }

    const reviews = await productRepository.findReviewsByProductId(productId);

    const cached =
      await productRepository.findValidReviewSummaryByProductId(productId);

    return {
      reviews,
      summary: cached?.content ?? null,
    };
  }

  async summarizeProductReviews(
    productId: string,
  ): Promise<ProductReviewSummaryResponse> {
    const product = await productRepository.findById(productId);
    if (!product) {
      throw new HttpError(404, `Product not found: ${productId}`);
    }

    const cached =
      await productRepository.findValidReviewSummaryByProductId(productId);
    if (cached) {
      return { summary: cached.content };
    }

    const reviews = await productRepository.findLatestReviewsByProductId(
      productId,
      LATEST_REVIEWS_LIMIT,
    );

    if (reviews.length === 0) {
      return { summary: "" };
    }

    try {
      // using openai

      // const { text: summary } = await completeText({
      //   instructions: reviewSummaryInstructions,
      //   input: buildReviewSummaryInput(product.name, reviews),
      //   maxOutputTokens: MAX_OUTPUT_TOKENS,
      //   emptyOutputMessage: "OpenAI returned an empty summary.",
      // });

      //  using huggingface
      const summary = await summarizeProductReviewsWithOllama(
        buildReviewSummaryInput(product.name, reviews),
      );

      await productRepository.upsertReviewSummary({
        productId,
        content: summary,
        expiresAt: daysFromNow(REVIEW_SUMMARY_TTL_DAYS),
      });

      return { summary };
    } catch (error) {
      if (error instanceof HttpError) {
        throw error;
      }
      throw new HttpError(
        500,
        error instanceof Error
          ? error.message
          : "Failed to summarize product reviews.",
      );
    }
  }
}

export const productService = new ProductService();
