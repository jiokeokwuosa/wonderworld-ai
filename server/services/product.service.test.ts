import { beforeEach, describe, expect, it, vi } from "vitest";
import { HttpError } from "@/lib/errors";

const repositoryMocks = vi.hoisted(() => ({
  findMany: vi.fn(),
  findById: vi.fn(),
  findReviewsByProductId: vi.fn(),
  findValidReviewSummaryByProductId: vi.fn(),
  findLatestReviewsByProductId: vi.fn(),
  upsertReviewSummary: vi.fn(),
}));

const llmMocks = vi.hoisted(() => ({
  summarizeProductReviewsWithOllama: vi.fn(),
}));

vi.mock("@/server/repositories/product.repository", () => ({
  productRepository: repositoryMocks,
  LATEST_REVIEWS_LIMIT: 10,
}));

vi.mock("@/server/llm/client", () => ({
  completeText: vi.fn(),
  summarizeProductReviews: vi.fn(),
  summarizeProductReviewsWithOllama: llmMocks.summarizeProductReviewsWithOllama,
}));

import { ProductService } from "@/server/services/product.service";

function mockProduct(
  overrides: Partial<{
    id: string;
    name: string;
    price: string;
  }> = {},
) {
  const price = overrides.price ?? "129";
  return {
    id: overrides.id ?? "general-admission",
    name: overrides.name ?? "General Admission",
    description: "Day pass",
    price: { toString: () => price },
    createdAt: new Date("2024-01-01T00:00:00.000Z"),
    updatedAt: new Date("2024-01-01T00:00:00.000Z"),
  };
}

function mockReview() {
  return {
    id: "rev_01",
    productId: "general-admission",
    userId: "user_maya_chen",
    rating: 5,
    comment: "Great day!",
    createdAt: new Date("2024-06-01T00:00:00.000Z"),
    updatedAt: new Date("2024-06-01T00:00:00.000Z"),
  };
}

describe("ProductService", () => {
  const service = new ProductService();

  beforeEach(() => {
    vi.clearAllMocks();
  });

  describe("listProducts", () => {
    it("maps products to DTOs with string price and dates", async () => {
      repositoryMocks.findMany.mockResolvedValue([
        mockProduct({ price: "99" }),
      ]);

      const products = await service.listProducts();

      expect(products).toEqual([
        expect.objectContaining({
          id: "general-admission",
          price: "99",
          createdAt: "2024-01-01T00:00:00.000Z",
        }),
      ]);
    });
  });

  describe("listReviewsByProductId", () => {
    it("returns reviews and cached summary without calling the LLM", async () => {
      repositoryMocks.findById.mockResolvedValue(mockProduct());
      repositoryMocks.findReviewsByProductId.mockResolvedValue([mockReview()]);
      repositoryMocks.findValidReviewSummaryByProductId.mockResolvedValue({
        content: "Guests love the fireworks.",
      });

      const result = await service.listReviewsByProductId("general-admission");

      expect(result.reviews).toHaveLength(1);
      expect(result.summary).toBe("Guests love the fireworks.");
      expect(llmMocks.summarizeProductReviewsWithOllama).not.toHaveBeenCalled();
    });

    it("returns null summary when no valid cache exists", async () => {
      repositoryMocks.findById.mockResolvedValue(mockProduct());
      repositoryMocks.findReviewsByProductId.mockResolvedValue([mockReview()]);
      repositoryMocks.findValidReviewSummaryByProductId.mockResolvedValue(null);

      const result = await service.listReviewsByProductId("general-admission");

      expect(result.summary).toBeNull();
    });

    it("throws 404 when product is missing", async () => {
      repositoryMocks.findById.mockResolvedValue(null);

      await expect(
        service.listReviewsByProductId("missing"),
      ).rejects.toMatchObject({ status: 404 });
    });
  });

  describe("summarizeProductReviews", () => {
    it("returns cached summary without calling Ollama", async () => {
      repositoryMocks.findById.mockResolvedValue(mockProduct());
      repositoryMocks.findValidReviewSummaryByProductId.mockResolvedValue({
        content: "Cached summary",
      });

      const result = await service.summarizeProductReviews("general-admission");

      expect(result).toEqual({ summary: "Cached summary" });
      expect(llmMocks.summarizeProductReviewsWithOllama).not.toHaveBeenCalled();
    });

    it("generates and stores summary when cache is missing", async () => {
      repositoryMocks.findById.mockResolvedValue(mockProduct());
      repositoryMocks.findValidReviewSummaryByProductId.mockResolvedValue(null);
      repositoryMocks.findLatestReviewsByProductId.mockResolvedValue([
        mockReview(),
      ]);
      llmMocks.summarizeProductReviewsWithOllama.mockResolvedValue(
        "Fresh AI summary",
      );
      repositoryMocks.upsertReviewSummary.mockResolvedValue({});

      const result = await service.summarizeProductReviews("general-admission");

      expect(result).toEqual({ summary: "Fresh AI summary" });
      expect(llmMocks.summarizeProductReviewsWithOllama).toHaveBeenCalledOnce();
      expect(repositoryMocks.upsertReviewSummary).toHaveBeenCalledWith(
        expect.objectContaining({
          productId: "general-admission",
          content: "Fresh AI summary",
        }),
      );
    });

    it("returns empty summary when there are no reviews", async () => {
      repositoryMocks.findById.mockResolvedValue(mockProduct());
      repositoryMocks.findValidReviewSummaryByProductId.mockResolvedValue(null);
      repositoryMocks.findLatestReviewsByProductId.mockResolvedValue([]);

      const result = await service.summarizeProductReviews("general-admission");

      expect(result).toEqual({ summary: "" });
      expect(llmMocks.summarizeProductReviewsWithOllama).not.toHaveBeenCalled();
    });

    it("wraps unexpected errors as HttpError 500", async () => {
      repositoryMocks.findById.mockResolvedValue(mockProduct());
      repositoryMocks.findValidReviewSummaryByProductId.mockResolvedValue(null);
      repositoryMocks.findLatestReviewsByProductId.mockResolvedValue([
        mockReview(),
      ]);
      llmMocks.summarizeProductReviewsWithOllama.mockRejectedValue(
        new Error("Ollama offline"),
      );

      await expect(
        service.summarizeProductReviews("general-admission"),
      ).rejects.toMatchObject({ status: 500, message: "Ollama offline" });
    });

    it("re-throws HttpError unchanged", async () => {
      repositoryMocks.findById.mockRejectedValue(
        new HttpError(404, "Product not found: x"),
      );

      await expect(service.summarizeProductReviews("x")).rejects.toBeInstanceOf(
        HttpError,
      );
    });
  });
});
