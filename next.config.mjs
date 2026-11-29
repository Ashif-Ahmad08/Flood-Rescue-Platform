// Keep Next.js output tracing scoped to this project despite a parent lockfile.
import path from "node:path";
import { fileURLToPath } from "node:url";

const projectRoot = path.dirname(fileURLToPath(import.meta.url));

const nextConfig = {
  devIndicators: false,
  outputFileTracingRoot: projectRoot,
};

export default nextConfig;
