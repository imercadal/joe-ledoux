import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    return [
      {
        source: "/The-Four-Realms-of-Existence.html",
        destination: "/author/the-four-realms-of-existence",
        permanent: true,
      },
    ];
  },
  /* config options here */
  /* In order to disable type check when building:
    Dangerously allow production builds to successfully complete even if
    your project has type errors.

    eslint: {
      ignoreDuringBuilds: true,
    }
    */
};

export default nextConfig;
