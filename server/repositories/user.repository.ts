import type { User } from "@/app/generated/prisma/client";
import { prisma } from "@/lib/prisma";

export type CreateUserData = {
  email: string;
  name: string | null;
};

export class UserRepository {
  findMany(limit = 50): Promise<User[]> {
    return prisma.user.findMany({
      orderBy: { createdAt: "desc" },
      take: limit,
    });
  }

  create(data: CreateUserData): Promise<User> {
    return prisma.user.create({ data });
  }
}

export const userRepository = new UserRepository();
