import type { NextConfig } from "next";

// const nextConfig: NextConfig = {
//   images: {
//     domains: ['ici les domaines des avatars','limitlesstcg.nyc3.cdn.digitaloceanspaces.com', 'lh3.googleusercontent.com', 'avatars.githubusercontent.com']
//   }
// };
const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'limitlesstcg.nyc3.cdn.digitaloceanspaces.com'
      },
      {
        protocol: 'https',
        hostname: 'lh3.googleusercontent.com'
      },
      {
        protocol: 'https',
        hostname: 'assets.tcgdex.net'
      },
      {
        protocol: 'https',
        hostname: 'avatars.githubusercontent.com'
      }
    ]
  }
};
export default nextConfig;
