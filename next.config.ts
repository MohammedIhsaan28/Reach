import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  images: {
    remotePatterns: [ {
      protocol: 'https',
      hostname: '4sjp6izciu.ufs.sh' // APP ID
    } ]
  }
};

export default nextConfig;
