import { z } from "zod";
import { HttpError } from "@/lib/errors";
import { parseSchema } from "@/validation/parse-schema";

export const productIdParamsSchema = z.strictObject({
  productId: z.string().trim().min(1, { message: "productId is required" }),
});

export type ProductIdParams = z.infer<typeof productIdParamsSchema>;

export function parseProductIdParams(
  params: Record<string, string | string[] | undefined>,
): ProductIdParams {
  const productId = params.productId;
  if (Array.isArray(productId)) {
    throw new HttpError(400, "productId must be a single value");
  }

  return parseSchema(productIdParamsSchema, { productId });
}
