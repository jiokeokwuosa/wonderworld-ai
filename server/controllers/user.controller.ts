import { NextResponse } from "next/server";
import { handleControllerError } from "@/lib/http";
import { userService } from "@/server/services/user.service";
import type { CreateUserInput } from "@/server/services/user.service";

export async function GET() {
  try {
    const users = await userService.list();
    return NextResponse.json(users);
  } catch (error) {
    return handleControllerError(error);
  }
}

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as CreateUserInput;
    const user = await userService.create(body);
    return NextResponse.json(user, { status: 201 });
  } catch (error) {
    return handleControllerError(error);
  }
}
