import Head from "next/head";

const SITE_NAME = "Muhammad Sidik Asyaky";
// Includes the base path, if any.
const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL;
const IS_STATIC_EXPORT = process.env.NEXT_PUBLIC_STATIC_EXPORT === "true";

type SeoProps = {
  /** Page title. Omit on the home page to use the site name. */
  title?: string;
  description: string;
  /** Path of the page, e.g. "/blog". */
  path: string;
  /** Cover image path inside `public`. Falls back to the avatar. */
  image?: string;
  /** Set for blog posts and projects. */
  article?: { publishedAt: string; lastUpdated?: string };
};

const Seo = ({ title, description, path, image, article }: SeoProps) => {
  const fullTitle = title
    ? `${title} | ${SITE_NAME}`
    : `${SITE_NAME} | Software Engineer`;
  // The static export serves every page from a URL with a trailing slash.
  const pagePath = path === "/" ? "" : path;
  const url =
    SITE_URL && `${SITE_URL}${pagePath}${IS_STATIC_EXPORT ? "/" : ""}`;
  // Covers can be several MB, so serve crawlers a resized version where the
  // image optimizer is available.
  const imageUrl =
    SITE_URL &&
    (image
      ? IS_STATIC_EXPORT
        ? `${SITE_URL}${image}`
        : `${SITE_URL}/_next/image?url=${encodeURIComponent(image)}&w=1200&q=75`
      : `${SITE_URL}/avatar.png`);

  return (
    <Head>
      <title>{fullTitle}</title>
      <meta name="description" content={description} />
      {url && <link rel="canonical" href={url} />}

      <meta property="og:site_name" content={SITE_NAME} />
      <meta property="og:type" content={article ? "article" : "website"} />
      <meta property="og:title" content={title ?? fullTitle} />
      <meta property="og:description" content={description} />
      {url && <meta property="og:url" content={url} />}
      {imageUrl && <meta property="og:image" content={imageUrl} />}
      {imageUrl && (
        <meta property="og:image:alt" content={title ?? SITE_NAME} />
      )}
      {article && (
        <meta property="article:published_time" content={article.publishedAt} />
      )}
      {article?.lastUpdated && (
        <meta property="article:modified_time" content={article.lastUpdated} />
      )}

      <meta
        name="twitter:card"
        content={image ? "summary_large_image" : "summary"}
      />
      <meta name="twitter:site" content="@widy_code" />
      <meta name="twitter:creator" content="@widy_code" />
    </Head>
  );
};

export default Seo;
