import type { Metadata } from "next";

export const siteUrl = "https://razeev.com";
export const siteDescription =
  "Rajeev Puri is a software engineer and student based in the UK. Explore his web apps, design tools, MCP servers and engineering articles.";

export function serializeJsonLd(data: unknown) {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}

type Article = {
  publishedTime?: string;
  modifiedTime?: string;
  tags?: string[];
};

export function pageMetadata(
  title: string,
  description: string,
  path: string,
  image: string,
  article?: Article,
): Metadata {
  const canonical = new URL(path, siteUrl).href;
  const dimensions = image.startsWith("/share/") ? {} : { width: 1200, height: 630 };
  const images = [{ url: new URL(image, siteUrl).href, alt: title, ...dimensions }];
  return {
    title,
    description,
    alternates: { canonical },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        "max-video-preview": -1,
        "max-image-preview": "large",
        "max-snippet": -1,
      },
    },
    openGraph: {
      ...(article
        ? { type: "article" as const, authors: [siteUrl], ...article }
        : { type: "website" as const }),
      locale: "en_GB",
      siteName: "Rajeev Puri",
      url: canonical,
      title,
      description,
      images,
    },
    twitter: { card: "summary_large_image", creator: "@razeevascx", title, description, images },
  };
}

export function articleJsonLd({
  title, description, path, image, publishedTime, modifiedTime, tags, blog,
}: Article & {
  title: string;
  description: string;
  path: string;
  image: string;
  blog?: boolean;
}) {
  const url = new URL(path, siteUrl).href;
  const crumbs = [
    { name: "Home", item: siteUrl },
    ...(blog ? [{ name: "Blog", item: `${siteUrl}/blog` }] : []),
    { name: title, item: url },
  ];

  return serializeJsonLd({
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": blog ? "BlogPosting" : "Article",
        "@id": `${url}#article`,
        headline: title,
        description,
        datePublished: publishedTime,
        dateModified: modifiedTime,
        author: { "@type": "Person", "@id": `${siteUrl}/#person`, name: "Rajeev Puri", url: siteUrl },
        isPartOf: { "@id": `${siteUrl}/#website` },
        mainEntityOfPage: url,
        image: new URL(image, siteUrl).href,
        keywords: tags?.join(", ") || undefined,
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: crumbs.map((crumb, index) => ({
          "@type": "ListItem",
          position: index + 1,
          ...crumb,
        })),
      },
    ],
  });
}
