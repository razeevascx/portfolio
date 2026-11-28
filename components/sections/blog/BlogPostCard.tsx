import Link from "next/link";
import Image from "next/image";
import { ViewTransition } from "react";
import { formatDate } from "@/lib/utils";
import type { BlogPost } from "@/lib/notion/blog";

type BlogPostCardProps = {
  post: BlogPost;
  featured?: boolean;
  priority?: boolean;
};

export function BlogPostCard({ post, priority = false }: Readonly<BlogPostCardProps>) {
  return (
    <ViewTransition name={`blog-post-${post.id}`} default="none" share="blog-card-transition">
      <Link
        href={`/blog/${post.slug}`}
        prefetch={true}
        className="group block h-full rounded-md focus-visible:outline-2 focus-visible:outline-offset-8 focus-visible:outline-primary"
      >
        <article className="flex h-full flex-col">
          <div className="relative mb-6 aspect-video overflow-hidden rounded-md border border-border bg-card">
            <Image
              src={`/blog/${post.slug}/${post.image ? "cover" : "opengraph-image"}`}
              alt=""
              fill
              sizes="(min-width: 1024px) 360px, (min-width: 768px) 50vw, 100vw"
                loading={priority ? "eager" : "lazy"}
                fetchPriority={priority ? "high" : undefined}
                unoptimized={!post.image}
                className="object-cover"
            />
          </div>

          <ViewTransition name={`blog-title-${post.id}`} default="none" share="blog-title-transition">
            <h2 className="text-xl font-medium leading-snug tracking-tight text-foreground transition-colors group-hover:text-primary motion-reduce:transition-none">
              {post.title}
            </h2>
          </ViewTransition>
          <p className="mt-3 line-clamp-2 text-base leading-relaxed text-muted-foreground">
            {post.excerpt}
          </p>

          <div className="mt-auto pt-6">
            <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-sm text-muted-foreground">
              <span>{post.createdby}</span>
              {post.publishedDate && (
                <>
                  <span aria-hidden="true">·</span>
                  <time dateTime={post.publishedDate}>{formatDate(post.publishedDate)}</time>
                </>
              )}
            </div>
          </div>
        </article>
      </Link>
    </ViewTransition>
  );
}
