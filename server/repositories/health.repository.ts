import { prisma } from "@/lib/prisma";

export class HealthRepository {
  async ping(): Promise<void> {
    await prisma.$queryRaw`SELECT 1`;
  }
}

export const healthRepository = new HealthRepository();
