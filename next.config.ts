import type { NextConfig } from "next";
import path from "node:path";
import { fileURLToPath } from "node:url";

const projectRoot = path.dirname(fileURLToPath(import.meta.url));

const nextConfig: NextConfig = {
  serverExternalPackages: ["pg", "prisma", "@prisma/client", "openai"],
  turbopack: {
    root: projectRoot,
  },
};

export default nextConfig;
