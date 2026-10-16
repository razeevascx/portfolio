import { getBlogPosts } from "@/lib/notion/blog";

// Keep a stable public URL while Notion's signed cover URL refreshes.
export async function GET(
  _request: Request,
  { params }: { params: Promise<{ slug: string }> },
) {
  const { slug } = await params;
  const post = (await getBlogPosts()).find((post) => post.slug === slug);
  if (!post?.image) return new Response(null, { status: 404 });

  const response = await fetch(post.image, { cache: "no-store" });
  const contentType = response.headers.get("content-type");
  if (!response.ok || !contentType?.startsWith("image/")) {
    return new Response(null, { status: 502 });
  }

  return new Response(response.body, {
    headers: {
      "Content-Type": contentType,
      "Cache-Control": "public, max-age=300",
    },
  });
}
