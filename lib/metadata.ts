import type { Metadata } from "next";

export const siteDescription =
  "Rajeev Puri is a software engineer and student based in the UK. Explore his web apps, design tools, MCP servers and engineering articles.";

export function pageMetadata(title: string, description: string, path: string, image: string, article = false): Metadata {
  const canonical = new URL(path, "https://razeev.com").href;
  const images = [{ url: image, alt: title }];
  return {
    title,
    description,
    alternates: { canonical },
    openGraph: {
      type: article ? "article" : "website",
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
