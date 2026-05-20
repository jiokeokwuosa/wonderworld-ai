import { NextResponse } from "next/server";
import { healthService } from "@/server/services/health.service";

export async function GET() {
  const result = await healthService.check();

  if (!result.ok) {
    return NextResponse.json(result, { status: 503 });
  }

  return NextResponse.json(result);
}
