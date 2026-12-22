import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  experimental: { globalNotFound: true },
  outputFileTracingIncludes: { "/api/chat": ["./knowledge-base.md"] },
  images: { formats: ["image/avif", "image/webp"], qualities: [75, 90] },
  async redirects() {
    const www = [{ type: "host" as const, value: "www.avenza.io" }];
    return [
      { source: "/", has: www, destination: "https://avenza.io/", permanent: true },
      // Only page slugs. Keep API calls, static files and framework URLs on their original host.
      {
        source: "/:path((?!api/)[a-z0-9-]+(?:/[a-z0-9-]+)*)",
        has: www,
        destination: "https://avenza.io/:path",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
