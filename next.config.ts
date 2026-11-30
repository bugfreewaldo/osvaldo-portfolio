import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Spanish pages share the root layout (lang="en" in the static HTML), so the
  // response header states their language for crawlers that read it.
  async headers() {
    const es = [{ key: "Content-Language", value: "es" }];
    return [
      { source: "/es", headers: es },
      { source: "/es/:path*", headers: es },
    ];
  },
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "cdn.jsdelivr.net",
        pathname: "/npm/simple-icons@latest/**",
      },
    ],
  },
};

export default nextConfig;
