// Absolute site URL, needed for canonical links and social preview images.
// Set NEXT_PUBLIC_SITE_URL to override; on Vercel the production domain is
// used automatically.
const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ||
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : "");

// GitHub Pages only serves static files, so the site is exported to `out`
// without the image optimizer. Project sites also live under /<repo-name>.
const isStaticExport = process.env.STATIC_EXPORT === "true";
const basePath = (process.env.NEXT_PUBLIC_BASE_PATH || "").replace(/\/+$/, "");

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  basePath,
  env: {
    NEXT_PUBLIC_SITE_URL: siteUrl.replace(/\/+$/, ""),
    NEXT_PUBLIC_BASE_PATH: basePath,
    NEXT_PUBLIC_STATIC_EXPORT: String(isStaticExport),
  },
  ...(isStaticExport && {
    output: "export",
    trailingSlash: true,
    images: { unoptimized: true },
  }),
};

module.exports = nextConfig;
