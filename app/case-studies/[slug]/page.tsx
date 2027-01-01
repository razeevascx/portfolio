import { articleJsonLd, pageMetadata } from "@/lib/metadata";
import { Suspense } from "react";
import ProjectImage from "@/components/cards/ProjectImage";
import { components } from "../../mdx-components";
import { Lightbox } from "@/components/hangry-ui/components/lightbox";
import BlogToc from "@/components/sections/blog/BlogToc";
import { collectBlogHeadings, type BlogTocItem } from "@/lib/blog-headings";
import { cacheLife } from "next/cache";
import { notFound } from "next/navigation";
import { evaluate } from "next-mdx-remote-client/rsc";
import { getProjectData } from "@/lib/projectdata";
import { Notionclient } from "@/lib/notion/client";
import { normalizeNotionDividers } from "@/lib/notion/markdown";

type Props = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  return (await getProjectData()).map(({ slug }) => ({ slug }));
}

async function findProject(slug: string) {
  const project = (await getProjectData()).find((item) => item.slug === slug);
  if (!project) notFound();
  return project;
}

async function getStudy(pageId: string) {
  "use cache";
  cacheLife({ stale: 60, revalidate: 300, expire: 1800 });
  const { markdown } = await Notionclient.pages.retrieveMarkdown({ page_id: pageId });
  // Notion emits project facts as HTML rows with Markdown links inside cells.
  const article = markdown.replace(/<table\b[^>]*>([\s\S]*?)<\/table>/gi, (_, table: string) => {
    const rows = Array.from(table.matchAll(/<tr>([\s\S]*?)<\/tr>/gi), ([, row]) => {
      const [key, ...values] = Array.from(
        row.matchAll(/<td\b[^>]*>([\s\S]*?)<\/td>/gi),
        ([, cell]) => cell.trim(),
      );
      return key ? `- **${key}** · ${values.join(" · ")}` : "";
    });
    return `\n\n${rows.join("\n")}\n\n`;
  });
  return normalizeNotionDividers(article.replaceAll("<empty-block/>", ""));
}

function studyDetails(project: Awaited<ReturnType<typeof findProject>>) {
  return {
    title: `${project.title} case study`,
    description: project.description.trim() || `Explore how Rajeev Puri built ${project.title}.`,
    path: `/case-studies/${project.slug}`,
    image: project.image ? `/share/${project.slug}` : "/opengraph-image.png",
    modifiedTime: project.modifiedTime,
  };
}

export async function generateMetadata({ params }: Props) {
  const project = await findProject((await params).slug);
  const { title, description, path, image, modifiedTime } = studyDetails(project);
  return pageMetadata(`${title} | Rajeev Puri`, description, path, image, { modifiedTime });
}

export default function CaseStudy({ params }: Props) {
  return (
    <main className="relative w-full px-5 pt-8 md:pt-12">
      <Suspense fallback={<CaseStudySkeleton />}>
        <CaseStudyContent params={params} />
      </Suspense>
    </main>
  );
}

function CaseStudySkeleton() {
  return (
    <div role="status" className="aspect-video w-full bg-foreground/10 motion-safe:animate-pulse rounded-md">
      <span className="sr-only">Loading case study…</span>
    </div>
  );
}

async function CaseStudyContent({ params }: Props) {
  const { slug } = await params;
  const project = await findProject(slug);
  const details = studyDetails(project);
  return (
    <article>
      <h1 className="sr-only">{details.title}</h1>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: articleJsonLd(details) }}
      />
      {project.image && (
        <Lightbox
          src={project.image}
          alt={project.title}
          caption={project.title}
          className="mb-6 block w-full cursor-zoom-in overflow-hidden p-0 rounded-md"
        >
          <ProjectImage
            slug={slug}
            src={project.image}
            alt={project.title}
            loading="eager"
            className="block h-auto w-full"
          />
        </Lightbox>
      )}
      <Suspense fallback={<p role="status" className="text-muted-foreground">Loading case study…</p>}>
        <CaseStudyBody id={project.id} />
      </Suspense>
    </article>
  );
}

async function CaseStudyBody({ id }: { id: string }) {
  const content = await getStudy(id);
  const tocItems: BlogTocItem[] = [];
  const { content: body, error } = await evaluate({
    source: content.replace(/^\s*##\s+Introduction\s*\r?\n/i, "") || "This case study is coming soon.",
    components,
    options: {
      mdxOptions: {
        format: "md",
        remarkPlugins: [() => (tree) => { tocItems.push(...collectBlogHeadings(tree)); }],
      },
    },
  });
  if (error) throw error;

  return (
    <>
      <div className="blog-content">
        {body}
      </div>
      <BlogToc key={id} items={tocItems} />
    </>
  );
}
