import { NextResponse } from "next/server";
import { handleControllerError } from "@/lib/http";
import { productService } from "@/server/services/product.service";
import { parseProductIdParams } from "@/server/validation/product.validation";
import type { ProductReviewsRouteContext } from "@/types/product";

export async function listProducts() {
  try {
    const products = await productService.listProducts();
    return NextResponse.json(products);
  } catch (error) {
    return handleControllerError(error);
  }
}

export async function listProductReviews(
  _request: Request,
  context: ProductReviewsRouteContext,
) {
  try {
    const { productId } = parseProductIdParams(await context.params);
    const payload = await productService.listReviewsByProductId(productId);
    return NextResponse.json(payload);
  } catch (error) {
    return handleControllerError(error);
  }
}

export async function summarizeProductReviews(
  _request: Request,
  context: ProductReviewsRouteContext,
) {
  try {
    const { productId } = parseProductIdParams(await context.params);
    const summary = await productService.summarizeProductReviews(productId);
    return NextResponse.json(summary);
  } catch (error) {
    return handleControllerError(error);
  }
}
