import type { MetadataRoute } from "next";
import { getBlogPosts } from "@/lib/notion/blog";
import { getProjectData } from "@/lib/projectdata";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = "https://razeev.com";
  const now = new Date();
  const projects = await getProjectData();
  const projectImages = [...new Set(
    projects.slice(0, 15).flatMap((project) => project.image ? [project.image] : []),
  )];
  const profileImage = "https://avatars.githubusercontent.com/u/154011772?v=4";

  const staticEntries: MetadataRoute.Sitemap = [
    {
      url: baseUrl,
      images: [profileImage, ...projectImages.slice(0, 4)],
      lastModified: now,
      changeFrequency: "weekly",
      priority: 1,
    },
    {
      url: `${baseUrl}/about`,
      images: [profileImage],
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${baseUrl}/projects`,
      images: projectImages,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${baseUrl}/contact`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: `${baseUrl}/blog`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.8,
    },
  ];

  try {
    const posts = await getBlogPosts();
    const postEntries = posts.map((p) => {
      let lastMod = now;
      if (p.publishedDate) {
        const d = new Date(p.publishedDate);
        if (!Number.isNaN(d.getTime())) {
          lastMod = d;
        }
      }
      return {
        url: `${baseUrl}/blog/${p.slug}`,
        images: p.image ? [`${baseUrl}/blog/${p.slug}/cover`] : undefined,
        lastModified: lastMod,
        changeFrequency: "monthly",
        priority: 0.7,
      };
    }) as MetadataRoute.Sitemap;

    return [...staticEntries, ...postEntries];
  } catch (error) {
    console.error("Failed to build sitemap:", error);
    return staticEntries;
  }
}
