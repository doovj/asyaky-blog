// Absolute site URL, needed for canonical links and social preview images.
// Set NEXT_PUBLIC_SITE_URL to override; on Vercel the production domain is
// used automatically.
const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ||
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : "");

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  env: {
    NEXT_PUBLIC_SITE_URL: siteUrl.replace(/\/+$/, ""),
  },
};

module.exports = nextConfig;
