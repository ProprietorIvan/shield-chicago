import type { NextConfig } from "next";
import { PLACE_REDIRECTS } from "./lib/territory";

const nextConfig: NextConfig = {
  transpilePackages: ["gsap"],
  async redirects() {
    return [
      ...PLACE_REDIRECTS.map((rule) => ({
        source: rule.source,
        destination: rule.destination,
        permanent: true,
      })),
      // Keep-it-dry became the basement protection pages; mold work is not offered.
      { source: "/work/keep-dry", destination: "/basement-protection", permanent: true },
      { source: "/work/mold", destination: "/work/dry-out", permanent: true },
    ];
  },
};

export default nextConfig;
