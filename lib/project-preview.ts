import { createHash } from "node:crypto";

export function projectPreviewUrl(slug: string, src: string) {
  if (!URL.canParse(src)) return src;
  const url = new URL(src);
  if (!url.hostname.endsWith(".amazonaws.com") || !url.searchParams.has("X-Amz-Signature")) {
    return src;
  }

  // Notion renews the signature without changing the uploaded file path.
  const version = createHash("sha256").update(url.origin + url.pathname).digest("hex").slice(0, 16);
  return `/share/${slug}.${version}`;
}
