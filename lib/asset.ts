const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

/**
 * Prefix a file inside `public` with the base path. Next.js does this for
 * links, but not for image sources or plain tags.
 */
export const asset = (path: string) =>
  path.startsWith("/") ? `${BASE_PATH}${path}` : path;
