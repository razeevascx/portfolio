import BlogToc from "@/components/sections/blog/BlogToc";
import { getBlogPostBySlug, getBlogPosts } from "@/lib/notion/blog";
import { normalizeNotionDividers } from "@/lib/notion/markdown";
import { notFound } from "next/navigation";
import Container from "@/components/Container";
import { evaluate } from "next-mdx-remote-client/rsc";
import { collectBlogHeadings, type BlogTocItem } from "@/lib/blog-headings";
import { useMDXComponents } from "@/mdx-components";
import Image from "next/image";
import { Lightbox } from "@/components/hangry-ui/components/lightbox";
import * as motion from "motion/react-client";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
import ShareButton from "@/components/ui/ShareButton";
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
  const imageUrl = post.image
    ? `${canonical}/cover`
    : "https://razeev.com/opengraph-image.png";

  return {
    title: post.title,
    description,
    alternates: { canonical },
    openGraph: {
      title: post.title,
      description,
      url: canonical,
      type: "article",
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
      title: post.title,
      description,
      images: [imageUrl],
    },
  } as any;
}

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.2,
    },
  },
};

const itemVariants: any = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      ease: "easeOut",
    },
  },
};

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
    <Container
      className="pt-6 px-5 md:px-8 mx-auto max-w-4xl"
      initial={false}
      animate="visible"
      variants={containerVariants}
    >
      <Suspense
        fallback={
          <>
            <Breadcrumb className="text-lg mb-6">
              <BreadcrumbList>
                <BreadcrumbItem>
                  <BreadcrumbLink href="/blog">Blog</BreadcrumbLink>
                </BreadcrumbItem>
              </BreadcrumbList>
            </Breadcrumb>
            <div className="size-60 mx-auto">
              <DotmSquare11 size={100} />
            </div>
          </>
        }
      >
        <BlogPostContent params={props.params} />
      </Suspense>
    </Container>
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
  const imageUrl = post.image
    ? `${canonicalUrl}/cover`
    : "https://razeev.com/opengraph-image.png";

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
    <article className="flex flex-col lg:flex-row gap-12 relative items-start">
      <motion.div
        initial={false}
        variants={itemVariants}
        id={`blog-content-${post.id}`}
        className="blog-content min-w-0 w-full"
      >
        <motion.div
          variants={itemVariants}
          className="mb-6 flex items-center justify-between flex-wrap gap-4"
        >
          <Breadcrumb className="text-lg">
            <BreadcrumbList>
              <BreadcrumbItem>
                <BreadcrumbLink href="/blog">Blog</BreadcrumbLink>
              </BreadcrumbItem>
              <BreadcrumbSeparator />
              <BreadcrumbItem>
                <BreadcrumbPage>{post.title}</BreadcrumbPage>
              </BreadcrumbItem>
            </BreadcrumbList>
          </Breadcrumb>

          <ShareButton
            pageContent={post.excerpt || post.title}
            pageUrl={canonicalUrl}
          />
        </motion.div>

        <ViewTransition name={`blog-post-${post.id}`} default="none" share="blog-card-transition">
          <header className="mb-5">
            <ViewTransition name={`blog-title-${post.id}`} default="none" share="blog-title-transition">
              <motion.h1
                variants={itemVariants}
                className="text-foreground text-4xl md:text-5xl lg:text-6xl  font-geist font-extrabold tracking-tight "
              >
                {post.title}
              </motion.h1>
            </ViewTransition>
            <motion.div variants={itemVariants} className="flex flex-wrap ">
              <div className=" mt-4 mb-4 items-center gap-2 group transition-colors hover:text-foreground font-medium flex  text-lg text-zinc-400">
                Written by{" "}
                {post.createdByAvatar ? (
                  <Image
                    src={post.createdByAvatar}
                    alt={post.createdby}
                    width={24}
                    height={24}
                    className="rounded-full object-cover size-6"
                    unoptimized
                  />
                ) : (
                  <span className="size-6 rounded-full ">
                    {post.createdby.charAt(0)}
                  </span>
                )}
                {post.createdby}
              </div>
            </motion.div>

            {post.image && (
              <motion.div
                variants={itemVariants}
                className="relative w-full h-[50dvh] mb-8 rounded-lg overflow-hidden"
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
              </motion.div>
            )}
          </header>
        </ViewTransition>

        {content}
      </motion.div>

      <BlogToc key={post.id} items={tocItems} />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }}
      />
    </article>
  );
}
