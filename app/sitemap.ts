import type { MetadataRoute } from "next";
import { siteUrl } from "@/lib/metadata";
import { getBlogPosts } from "@/lib/notion/blog";
import { getProjectData } from "@/lib/projectdata";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [projects, posts] = await Promise.all([getProjectData(), getBlogPosts()]);
  const projectImages = projects
    .filter((project) => project.image)
    .map(({ slug }) => `${siteUrl}/share/${slug}`);

  const entries: MetadataRoute.Sitemap = [
    {
      url: siteUrl,
      images: ["https://avatars.githubusercontent.com/u/154011772?v=4", ...new Set(projectImages)],
    },
    { url: `${siteUrl}/pins` },
    { url: `${siteUrl}/dotfile` },
    { url: `${siteUrl}/blog` },
    ...projects.map(({ slug, image, modifiedTime }) => ({
      url: `${siteUrl}/case-studies/${slug}`,
      images: image ? [`${siteUrl}/share/${slug}`] : undefined,
      lastModified: modifiedTime,
    })),
    ...posts.map(({ slug, image, modifiedTime }) => ({
      url: `${siteUrl}/blog/${slug}`,
      images: image ? [`${siteUrl}/blog/${slug}/cover`] : undefined,
      lastModified: modifiedTime,
    })),
  ];

  return entries;
}
