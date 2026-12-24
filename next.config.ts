import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    return ["agentix", "cartsync-ai"].map((id) => ({
      source: `/projects/${id}`,
      destination: "/#projects",
      permanent: false,
    }));
  },
};

export default nextConfig;
