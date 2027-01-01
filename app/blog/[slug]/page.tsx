import BlogToc from "@/components/sections/blog/BlogToc";
import { getBlogPostBySlug, getBlogPosts } from "@/lib/notion/blog";
import { normalizeNotionDividers } from "@/lib/notion/markdown";
import { notFound } from "next/navigation";
import { evaluate } from "next-mdx-remote-client/rsc";
import { collectBlogHeadings, type BlogTocItem } from "@/lib/blog-headings";
import { useMDXComponents } from "@/mdx-components";
import Image from "next/image";
import Link from "next/link";
import { BlogShare } from "@/components/sections/blog/BlogShare";
import { Lightbox } from "@/components/hangry-ui/components/lightbox";
import { Suspense, ViewTransition } from "react";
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

export async function generateMetadata(props: BlogPostPageProps) {
  const params = await props.params;
  const post = await getBlogPostBySlug(params.slug);

  if (!post) {
    return {};
  }

  const description = post.excerpt || post.content.substring(0, 160);
  const canonical = `https://razeev.com/blog/${post.slug}`;
  const imageUrl = `${canonical}/opengraph-image`;

  return {
    title: post.title,
    description,
    alternates: { canonical },
    openGraph: {
      title: post.title,
      description,
      url: canonical,
      type: "article",
      siteName: "Rajeev Puri",
      locale: "en_GB",
      publishedTime: post.publishedDate,
      authors: ["Rajeev Puri"],
      tags: post.tags,
      images: [
        {
          url: imageUrl,
          width: 1200,
          height: 630,
          alt: post.title,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      creator: "@razeevascx",
      title: post.title,
      description,
      images: [imageUrl],
    },
  } as any;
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
    <section className="mx-auto max-w-6xl overflow-x-hidden">
      <Suspense
        fallback={
          <div className="size-60 mx-auto">
            <DotmSquare11 size={100} />
          </div>
        }
      >
        <BlogPostContent params={props.params} />
      </Suspense>
    </section>
  );
}

async function BlogPostContent(props: Readonly<BlogPostPageProps>) {
  const params = await props.params;
  const post = await getBlogPostBySlug(params.slug);

  if (!post) {
    notFound();
  }

  const markdown = normalizeRawTables(normalizeNotionDividers(post.content));
  // eslint-disable-next-line react-hooks/rules-of-hooks
  const components = useMDXComponents();
  const tocItems: BlogTocItem[] = [];
  const { content, error } = await evaluate({
    source: markdown,
    components,
    options: {
      mdxOptions: {
        remarkPlugins: [() => (tree) => { tocItems.push(...collectBlogHeadings(tree)); }],
      },
    },
  });
  if (error) throw error;

  const canonicalUrl = `https://razeev.com/blog/${post.slug}`;
  const imageUrl = `${canonicalUrl}/opengraph-image`;

  const ld = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Article",
        headline: post.title,
        description: post.excerpt || post.content.substring(0, 160),
        datePublished: post.publishedDate,
        dateModified: post.publishedDate,
        author: {
          "@type": "Person",
          name: "Rajeev Puri",
          url: "https://razeev.com",
        },
        mainEntityOfPage: canonicalUrl,
        image: {
          "@type": "ImageObject",
          url: imageUrl,
          width: 1200,
          height: 630,
        },
        keywords: post.tags.join(", ") || undefined,
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "Home",
            item: "https://razeev.com",
          },
          {
            "@type": "ListItem",
            position: 2,
            name: "Blog",
            item: "https://razeev.com/blog",
          },
          {
            "@type": "ListItem",
            position: 3,
            name: post.title,
            item: canonicalUrl,
          },
        ],
      },
    ],
  };

  return (
    <article className="mx-auto pt-8 md:pt-12 px-5 flex flex-col lg:flex-row gap-12 relative items-start">
      <div
        id={`blog-content-${post.id}`}
        className="blog-content min-w-0 w-full"
      >
        <ViewTransition name={`blog-post-${post.id}`} default="none" share="blog-card-transition">
          <header className="mb-6">
            <ViewTransition name={`blog-title-${post.id}`} default="none" share="blog-title-transition">
              <h1
                className="text-foreground text-4xl md:text-5xl lg:text-6xl mb-4 font-geist font-extrabold tracking-tight "
              >
                {post.title}
              </h1>
            </ViewTransition>

            {post.image && (
              <div
                className="relative w-full h-[50dvh] rounded-lg overflow-hidden"
              >
                <Lightbox
                  src={`/blog/${post.slug}/cover`}
                  alt={post.title}
                  caption={post.title}
                  className="relative block size-full cursor-zoom-in rounded-lg border-0 bg-transparent p-0 hover:bg-transparent focus-visible:outline-2 focus-visible:outline-ring"
                >
                  <Image
                    src={`/blog/${post.slug}/cover`}
                    alt={post.title}
                    fill
                    sizes="(min-width: 1024px) 100vw, 100vw"
                    className="object-center object-cover rounded-lg"
                    loading="eager"
                    fetchPriority="high"
                  />
                </Lightbox>
              </div>
            )}
          </header>
        </ViewTransition>

        {content}

        <hr className="my-8 border-border" />
        <footer className="not-prose flex flex-wrap items-center justify-between gap-4">
          <Link
            href="/blog"
            className="inline-flex items-center gap-2 text-sm text-foreground-secondary underline underline-offset-4 hover:text-foreground"
          >
            Blog
          </Link>
          <BlogShare title={post.title} slug={post.slug} />
        </footer>
      </div>

      <BlogToc key={post.id} items={tocItems} />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }}
      />
    </article>
  );
}
