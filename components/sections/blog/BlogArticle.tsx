import BlogToc from "@/components/sections/blog/BlogToc";
import { evaluate } from "next-mdx-remote-client/rsc";
import { collectBlogHeadings, type BlogTocItem } from "@/lib/blog-headings";
import { components } from "@/mdx-components";
import Image from "next/image";
import { Lightbox } from "@/components/hangry-ui/components/lightbox";
import { ViewTransition, type ReactNode } from "react";

interface BlogArticleProps {
  id: string;
  title: string;
  footer?: ReactNode;
  showToc?: boolean;
  markdown: string;
  cover?: string;
  jsonLd: string;
}

export default async function BlogArticle({
  id, title, footer, markdown, cover, jsonLd, showToc = true,
}: BlogArticleProps) {
  const tocItems: BlogTocItem[] = [];
  const { content, error } = await evaluate({
    source: markdown,
    components,
    options: {
      mdxOptions: {
        remarkPlugins: showToc ? [() => (tree) => { tocItems.push(...collectBlogHeadings(tree)); }] : [],
      },
    },
  });
  if (error) throw error;

  return (
    <article className="mx-auto pt-8 md:pt-12 px-5 flex flex-col lg:flex-row gap-12 relative items-start">
      <div
        id={`blog-content-${id}`}
        className="blog-content min-w-0 w-full"
      >
        <ViewTransition name={`blog-post-${id}`} default="none" share="blog-card-transition">
          <header className="mb-6">
            <ViewTransition name={`blog-title-${id}`} default="none" share="blog-title-transition">
              <h1
                className="text-foreground text-4xl md:text-5xl lg:text-6xl mb-4 font-geist font-extrabold tracking-tight "
              >
                {title}
              </h1>
            </ViewTransition>

            {cover && (
              <div
                className="relative w-full h-[50dvh] rounded-md overflow-hidden"
              >
                <Lightbox
                  src={cover}
                  alt={title}
                  caption={title}
                  className="relative block size-full cursor-zoom-in rounded-md border-0 bg-transparent p-0 hover:bg-transparent focus-visible:outline-2 focus-visible:outline-ring"
                >
                  <Image
                    src={cover}
                    alt={title}
                    fill
                    sizes="(min-width: 1024px) 100vw, 100vw"
                    className="object-center object-cover rounded-md"
                    loading="eager"
                    fetchPriority="high"
                  />
                </Lightbox>
              </div>
            )}
          </header>
        </ViewTransition>

        {content}

        {footer}
      </div>

      {showToc && <BlogToc key={id} items={tocItems} />}

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: jsonLd }}
      />
    </article>
  );
}
