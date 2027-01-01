import Link from "next/link";
import { BlogShare } from "@/components/sections/blog/BlogShare";
import BlogArticle from "@/components/sections/blog/BlogArticle";
import { articleJsonLd, pageMetadata } from "@/lib/metadata";
import { getBlogPostBySlug, getBlogPosts, type BlogPost } from "@/lib/notion/blog";
import { normalizeNotionDividers } from "@/lib/notion/markdown";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { DotmSquare11 } from "@/components/ui/dotm-square-11";

interface BlogPostPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  const posts = await getBlogPosts();
  return posts.map((post) => ({
    slug: post.slug,
  }));
}

function articleDetails(post: BlogPost) {
  const path = `/blog/${post.slug}`;
  return {
    title: post.title,
    description: post.excerpt.trim() || `${post.title} — an engineering article by Rajeev Puri.`,
    path,
    image: `${path}/opengraph-image`,
    publishedTime: post.publishedDate || undefined,
    modifiedTime: post.modifiedTime,
    tags: post.tags,
  };
}

export async function generateMetadata({ params }: BlogPostPageProps) {
  const post = await getBlogPostBySlug((await params).slug);
  if (!post) notFound();
  const { title, description, path, image, ...article } = articleDetails(post);
  return pageMetadata(title, description, path, image, article);
}

function normalizeRawTables(markdown: string): string {
  return markdown.replace(
    /<table([^>]*)>([\s\S]*?)<\/table>/g,
    (fullMatch, tableAttributes, tableContent) => {
      if (/<tbody|<thead|<tfoot/i.test(tableContent)) {
        return fullMatch;
      }

      return `<table${tableAttributes}><tbody>${tableContent}</tbody></table>`;
    },
  );
}

export default function BlogPostPage(props: Readonly<BlogPostPageProps>) {
  return (
    <main className="mx-auto max-w-6xl overflow-x-hidden">
      <Suspense
        fallback={
          <div className="size-60 mx-auto">
            <DotmSquare11 size={100} />
          </div>
        }
      >
        <BlogPostContent params={props.params} />
      </Suspense>
    </main>
  );
}

async function BlogPostContent(props: Readonly<BlogPostPageProps>) {
  const params = await props.params;
  const post = await getBlogPostBySlug(params.slug);

  if (!post) {
    notFound();
  }

  const markdown = normalizeRawTables(normalizeNotionDividers(post.content));
  const details = articleDetails(post);
  return (
    <BlogArticle
      id={post.id}
      title={post.title}
      footer={
        <>
          <hr className="my-8 border-border" />
          <footer className="not-prose flex flex-wrap items-center justify-between gap-4">
            <Link
              href="/blog"
              className="inline-flex items-center gap-2 text-sm text-foreground-secondary underline underline-offset-4 hover:text-foreground"
            >
              Blog
            </Link>
            <BlogShare title={post.title} path={details.path} />
          </footer>
        </>
      }
      markdown={markdown}
      cover={post.image ? `${details.path}/cover` : undefined}
      jsonLd={articleJsonLd({ ...details, blog: true })}
    />
  );
}
