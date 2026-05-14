import { prisma } from "@/lib/prisma";
import { NextResponse } from "next/server";

export async function GET() {
  const users = await prisma.user.findMany({
    orderBy: { createdAt: "desc" },
    take: 50,
  });
  return NextResponse.json(users);
}

export async function POST(request: Request) {
  const body = (await request.json()) as { email?: string; name?: string };
  if (!body.email?.trim()) {
    return NextResponse.json({ error: "email is required" }, { status: 400 });
  }

  const user = await prisma.user.create({
    data: {
      email: body.email.trim(),
      name: body.name?.trim() || null,
    },
  });

  return NextResponse.json(user, { status: 201 });
}
