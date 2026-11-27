/** @type {import('next').NextConfig} */
const legacyImageRedirects = [
  {
    "source": "/assets/findused-editorial-hero.png",
    "destination": "/assets/findused-editorial-hero.webp",
    "permanent": true
  },
  {
    "source": "/assets/findused-studio-hero.png",
    "destination": "/assets/findused-studio-hero.webp",
    "permanent": true
  },
  {
    "source": "/assets/hulumart-icon.png",
    "destination": "/assets/hulumart-icon.webp",
    "permanent": true
  },
  {
    "source": "/assets/hulumart-logo.png",
    "destination": "/assets/hulumart-logo.webp",
    "permanent": true
  },
  {
    "source": "/assets/sell-methods.png",
    "destination": "/assets/sell-methods.webp",
    "permanent": true
  }
];

const nextConfig = {
  reactStrictMode: true,
  distDir: process.env.NEXT_BUILD_DIR || ".next",
  images: {
    formats: ["image/webp"],
    minimumCacheTTL: 3600,
    remotePatterns: [
      { protocol: "https", hostname: "images.unsplash.com" },
      { protocol: "https", hostname: "upload.wikimedia.org" },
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
    const domainRedirects = ["laptap.in", "www.laptap.in", "hulumart.com", "www.hulumart.com", "www.findused.in"].map(host => ({
        source: "/:path*",
        has: [{ type: "host", value: host }],
        destination: "https://findused.in/:path*",
        permanent: true,
      }));
    return [...domainRedirects, ...legacyImageRedirects];
  },
};

export default nextConfig;
