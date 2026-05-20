import type { User } from "@/app/generated/prisma/client";
import { HttpError } from "@/lib/errors";
import { userRepository } from "@/server/repositories/user.repository";

export type CreateUserInput = {
  email?: string;
  name?: string;
};

export class UserService {
  list(limit = 50): Promise<User[]> {
    return userRepository.findMany(limit);
  }

  async create(input: CreateUserInput): Promise<User> {
    const email = input.email?.trim();
    if (!email) {
      throw new HttpError(400, "email is required");
    }

    return userRepository.create({
      email,
      name: input.name?.trim() || null,
    });
  }
}

export const userService = new UserService();
