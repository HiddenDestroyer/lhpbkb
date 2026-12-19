// free signals: https://194-242-56-10.sslip.io/m/gh
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: false,
  devIndicators: false,
  images: {
    remotePatterns: [
      {
        hostname: 'https://drive.google.com',
      },
      {
        hostname: "hclqaacbuwpekuiruzzl.supabase.co"
      },
      {
        hostname: "cryptoicons.org"
      }
    ],
  },
};

export default nextConfig;
