import type { NextConfig } from "next";

const contentSecurityPolicyReportOnly = [
  "default-src 'self'",
  "base-uri 'self'",
  "object-src 'none'",
  "frame-ancestors 'none'",
  "form-action 'self'",
  "script-src 'self' 'unsafe-inline'",
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: blob: https://images.pexels.com https://api.mapbox.com https://*.tiles.mapbox.com https://tiles.openfreemap.org",
  "media-src 'self'",
  "font-src 'self' data:",
  "connect-src 'self' https://*.supabase.co https://api.mapbox.com https://events.mapbox.com https://*.tiles.mapbox.com https://tiles.openfreemap.org",
  "worker-src 'self' blob:",
  "manifest-src 'self'",
].join("; ");

const securityHeaders = [
  { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains; preload" },
  { key: "Content-Security-Policy-Report-Only", value: contentSecurityPolicyReportOnly },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(self), payment=(), usb=()" },
  { key: "Cross-Origin-Opener-Policy", value: "same-origin" },
];

const nextConfig: NextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  compress: true,
  images: {
    formats: ["image/avif", "image/webp"],
    qualities: [75, 76, 78, 82],
    remotePatterns: [
      {
        protocol: "https",
        hostname: "is1-ssl.mzstatic.com",
        pathname: "/image/thumb/PurpleSource211/v4/1c/d4/b1/1cd4b109-bdee-2382-e661-ef03e24e9928/appstore_01_map_1242x2688.png/600x1300bb.webp",
        search: "",
      },
      {
        protocol: "https",
        hostname: "images.pexels.com",
        pathname: "/photos/**",
      },
    ],
  },
  async rewrites() {
    return [
      {
        source: "/api/meets/report",
        destination: "https://qrouwtqsqrfeeeppyeru.supabase.co/functions/v1/meet-public?action=report",
      },
      {
        source: "/api/meets/follow",
        destination: "https://qrouwtqsqrfeeeppyeru.supabase.co/functions/v1/meet-public?action=follow",
      },
    ];
  },
  async redirects() {
    return [
      {
        source: "/radar",
        destination: "/meets",
        permanent: true,
      },
      {
        source: "/radar/submit",
        destination: "/meets/submit",
        permanent: true,
      },
      {
        source: "/:path*",
        has: [
          {
            type: "host",
            value: "www.noxastreetapp.com",
          },
        ],
        destination: "https://noxastreetapp.com/:path*",
        permanent: true,
      },
    ];
  },
  async headers() {
    return [
      {
        source: "/:path*",
        headers: securityHeaders,
      },
      {
        source: "/el",
        headers: [{ key: "Content-Language", value: "el" }],
      },
      {
        source: "/el/:path*",
        headers: [{ key: "Content-Language", value: "el" }],
      },
    ];
  },
};

export default nextConfig;
