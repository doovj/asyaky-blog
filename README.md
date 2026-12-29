This is a [Next.js](https://nextjs.org/) project bootstrapped with [`create-next-app`](https://github.com/vercel/next.js/tree/canary/packages/create-next-app).

## Getting Started

First, run the development server:

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `pages/index.tsx`. The page auto-updates as you edit the file.

## Site URL

Canonical links and social preview images need the absolute site URL. On Vercel the production domain is detected automatically. Elsewhere, set it at build time:

```bash
NEXT_PUBLIC_SITE_URL=https://example.com npm run build
```

## Deploy on GitHub Pages

Every push to `main` builds a static export and deploys it with [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml). Enable it once under **Settings → Pages → Build and deployment → Source: GitHub Actions**. The site URL and base path are detected from the Pages settings, so a custom domain needs no code change.

To build the same output locally into `out`:

```bash
STATIC_EXPORT=true NEXT_PUBLIC_BASE_PATH=/asyaky-blog npm run build
```

When adding an image or file from `public`, wrap its path in `asset()` from `lib/asset.ts` so it works under the base path. `Gambar` already does this.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js/) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/deployment) for more details.
