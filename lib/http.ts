import OpenAI from "openai";
import { NextResponse } from "next/server";
import { HttpError } from "@/lib/errors";

export function handleControllerError(error: unknown): NextResponse {
  if (error instanceof HttpError) {
    return NextResponse.json(
      { error: error.message },
      { status: error.status },
    );
  }

  if (error instanceof OpenAI.APIError) {
    return NextResponse.json(
      { error: error.message },
      { status: error.status ?? 502 },
    );
  }

  const message = error instanceof Error ? error.message : "Unknown error";
  return NextResponse.json({ error: message }, { status: 500 });
}
