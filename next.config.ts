import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // The repository also contains Cloudflare-only helpers used by ChatGPT
  // Sites. Vercel type-checks only the Next.js application surface.
  typescript: process.env.VERCEL
    ? { tsconfigPath: "./tsconfig.vercel.json" }
    : undefined,
};

export default nextConfig;
