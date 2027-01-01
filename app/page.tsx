import Contact from "@/components/sections/Contact";
import Projects from "@/components/sections/Project";
import FAQ from "@/components/sections/FAQ";
import Hero from "@/components/sections/Hero";
import { BlogPostCard } from "@/components/sections/blog/BlogPostCard";
import { getBlogPosts } from "@/lib/notion/blog";
import { pageMetadata, siteDescription } from "@/lib/metadata";
import { Suspense } from "react";

export const metadata = pageMetadata(
  "Rajeev Puri | Software Engineer",
  siteDescription,
  "/",
  "/opengraph-image.png",
);

export default function Home() {
  return (
    <main className="space-y-10 pt-8 md:space-y-12 md:pt-12">
      <Hero />
      <Suspense fallback={<ProjectsSkeleton />}>
        <Projects />
      </Suspense>
      <section id="blog" aria-labelledby="blog-title" className="mx-auto max-w-6xl scroll-mt-20 px-5">
        <h2 id="blog-title" className="mb-4 text-3xl font-bold tracking-tight md:mb-6 md:text-5xl">Blog</h2>
        <Suspense fallback={<div role="status" className="aspect-video rounded-md bg-muted motion-safe:animate-pulse md:w-1/3"><span className="sr-only">Loading posts…</span></div>}>
          <RecentPosts />
        </Suspense>
      </section>
      <FAQ />
      <section id="contact" aria-label="Contact information" className="mx-auto max-w-6xl scroll-mt-20 px-5">
        <Contact />
      </section>
    </main>
  );
}

function ProjectsSkeleton() {
  return (
    <div
      role="status"
      className="mx-auto max-w-6xl space-y-4 px-5 motion-safe:animate-pulse"
    >
      <span className="sr-only">Loading projects…</span>
      <div className="flex gap-5 overflow-hidden">
        {[0, 1].map((index) => (
          <div key={index} className="shrink-0 basis-full md:basis-[72%]">
            <div className="aspect-[16/10] rounded-lg bg-muted" />
            <div className="mt-3 h-6 w-2/5 rounded-md bg-muted md:h-7" />
          </div>
        ))}
      </div>
      <div className="ml-auto h-10 w-22 rounded-full bg-muted md:h-11 md:w-24" />
    </div>
  );
}

async function RecentPosts() {
  const posts = await getBlogPosts();
  if (!posts.length) return <p className="text-muted-foreground">No blog posts yet.</p>;

  return (
    <div className="blog-card-grid grid gap-x-8 gap-y-8 md:gap-y-10 md:grid-cols-2 lg:grid-cols-3">
      {posts.slice(0, 3).map((post) => (
        <div key={post.id} className="relative">
          <BlogPostCard post={post} />
        </div>
      ))}
    </div>
  );
}
