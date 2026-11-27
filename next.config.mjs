/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  distDir: process.env.NEXT_BUILD_DIR || ".next",
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "jwjditjqyojeyjntsvyh.supabase.co",
      },
      {
        protocol: "https",
        hostname: "findused.in",
      },
    ],
  },
  async redirects() {
    return ["laptap.in", "www.laptap.in", "hulumart.com", "www.hulumart.com", "www.findused.in"].map(host => ({
        source: "/:path*",
        has: [{ type: "host", value: host }],
        destination: "https://findused.in/:path*",
        permanent: true,
      }));
  },
};

export default nextConfig;
