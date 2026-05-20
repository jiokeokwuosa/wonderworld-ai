import { healthRepository } from "@/server/repositories/health.repository";

export type HealthStatus = {
  ok: boolean;
  database: "connected" | "error";
  message?: string;
};

export class HealthService {
  async check(): Promise<HealthStatus> {
    try {
      await healthRepository.ping();
      return { ok: true, database: "connected" };
    } catch (error) {
      const message = error instanceof Error ? error.message : "Unknown error";
      return { ok: false, database: "error", message };
    }
  }
}

export const healthService = new HealthService();
