import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  // The story now lives on the home page, so the old /story link lands there.
  async redirects() {
    return [{ source: "/story", destination: "/#story", permanent: false }];
  },
};

export default nextConfig;
