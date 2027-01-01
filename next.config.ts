import type { NextConfig } from "next";
import createMDX from "@next/mdx";

const ContentSecurityPolicy = `
  default-src 'self';
  script-src 'self' 'unsafe-eval' 'unsafe-inline' va.vercel-scripts.com cal.com cdn.cal.com app.cal.com;
  style-src 'self' 'unsafe-inline' cal.com cdn.cal.com app.cal.com;
  img-src 'self' blob: data: i.pinimg.com https://raw.githubusercontent.com https://icon.razeev.com https://ui.razeev.com https://starboard.razeev.com https://qwizzed.razeev.com assests.rajeevpuri.com.np avatars.githubusercontent.com storage.efferd.com images.credly.com images.unsplash.com brandfetch.com *.amazonaws.com *.s3.*.amazonaws.com cal.com app.cal.com;
  font-src 'self' cal.com app.cal.com;
  connect-src 'self' cal.com api.cal.com app.cal.com;
  frame-src cal.com https://cal.com app.cal.com https://app.cal.com;
  object-src 'none';
  base-uri 'self';
  form-action 'self' cal.com app.cal.com;
  frame-ancestors 'none';
  block-all-mixed-content;
  upgrade-insecure-requests;
`;

const nextConfig: NextConfig = {
  experimental: {
    requestInsights: true,
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
      },
    },
  },
  cacheComponents: true,
  partialPrefetching: true,
  redirects() {
    return ["rajeevpuri.com.np", "www.rajeevpuri.com.np", "www.razeev.com"].map(
      (host) => ({
        source: "/:path*",
        has: [{ type: "host" as const, value: host.replace(/\./g, "\\.") }],
        destination: "https://razeev.com/:path*",
        permanent: true,
      }),
    );
  },
  pageExtensions: ["js", "jsx", "mdx", "ts", "tsx"],
  images: {
    // Serve originals while Vercel Image Optimization returns HTTP 402.
    unoptimized: true,
    remotePatterns: [
      {
        protocol: "https",
        hostname: "avatars.githubusercontent.com",
      },
      { protocol: "https", hostname: "assests.rajeevpuri.com.np" },
      {
        protocol: "https",
        hostname: "**.amazonaws.com",
      },
      {
        protocol: "https",
        hostname: "storage.efferd.com",
      },
      {
        protocol: "https",
        hostname: "images.credly.com",
      },
      {
        protocol: "https",
        hostname: "images.unsplash.com",
      },
      {
        protocol: "https",
        hostname: "brandfetch.com",
      },
    ],
  },
  headers() {
    return [
      {
        source: "/(.*)",
        headers: [
          {
            key: "Content-Security-Policy",
            value: ContentSecurityPolicy.replace(/\s{2,}/g, " ").trim(),
          },
          {
            key: "Strict-Transport-Security",
            value: "max-age=31536000; includeSubDomains; preload",
          },
          {
            key: "X-Frame-Options",
            value: "DENY",
          },
          {
            key: "X-Content-Type-Options",
            value: "nosniff",
          },
          {
            key: "Referrer-Policy",
            value: "origin-when-cross-origin",
          },
          {
            key: "Cross-Origin-Opener-Policy",
            value: "same-origin",
          },
        ],
      },
    ];
  },
};

const withMDX = createMDX({});

export default withMDX(nextConfig);
