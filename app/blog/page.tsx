import { getBlogPosts } from "@/lib/notion/blog";
import { Suspense } from "react";
import { DotmSquare11 } from "@/components/ui/dotm-square-11";
import { BlogPostCard } from "@/components/sections/blog/BlogPostCard";

import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata(
  "Engineering Blog | Rajeev Puri",
  "Technical articles by Rajeev Puri on web development, automation, testing and mainframe engineering.",
  "/blog",
  "/opengraph-image.png",
);

export default function BlogPage() {
  return (
    <main id="blog" className="w-full px-5 pt-8 md:pt-12">
      <h1 className="mb-6 text-4xl font-bold text-foreground md:mb-8 md:text-5xl">Blog</h1>
      <Suspense
        fallback={
          <div className="size-60 mx-auto">
            <DotmSquare11 size={100} />
          </div>
        }
      >
        <BlogPosts />
      </Suspense>
    </main>
  );
}

async function BlogPosts() {
  const posts = await getBlogPosts();

  return posts.length === 0 ? (
    <div
      className="text-center py-20 border border-dashed border-border rounded-base"
    >
      <p className="text-foreground-muted text-lg tracking-widest font-bold">
        No blog posts yet. Check back soon!
      </p>
    </div>
  ) : (
    <div className="blog-card-grid grid grid-cols-1 gap-x-8 gap-y-8 md:gap-y-10 md:grid-cols-2 lg:grid-cols-3">
      {posts.map((post, index) => (
        <div key={post.id} className="relative">
          <BlogPostCard post={post} priority={index === 0} />
        </div>
      ))}
    </div>
  );
}
