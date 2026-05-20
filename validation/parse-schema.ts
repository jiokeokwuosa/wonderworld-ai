import { z } from "zod";
import { HttpError } from "@/lib/errors";

function fieldLabel(path: PropertyKey[]): string {
  if (path.length === 0) {
    return "body";
  }
  return path.map(String).join(".");
}

function formatIssue(issue: z.core.$ZodIssue): string {
  const field = fieldLabel(issue.path);

  if (issue.code === "invalid_type") {
    const input = "input" in issue ? issue.input : undefined;
    if (input === undefined) {
      return `${field} is required`;
    }
    return `${field} must be a ${issue.expected}`;
  }

  if (issue.code === "unrecognized_keys") {
    return `Unrecognized field(s): ${issue.keys.join(", ")}`;
  }

  if (issue.message) {
    return issue.message;
  }

  return `Invalid ${field}`;
}

function formatZodError(error: z.ZodError): string {
  return error.issues.map(formatIssue).join("; ");
}

export function parseSchema<T extends z.ZodType>(
  schema: T,
  body: unknown,
): z.infer<T> {
  const result = schema.safeParse(body);
  if (!result.success) {
    throw new HttpError(400, formatZodError(result.error));
  }
  return result.data;
}

export async function parseRequestBody<T extends z.ZodType>(
  schema: T,
  request: Request,
): Promise<z.infer<T>> {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    throw new HttpError(400, "Invalid JSON body");
  }
  return parseSchema(schema, body);
}
