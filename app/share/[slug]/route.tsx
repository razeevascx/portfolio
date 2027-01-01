import { projectPreviewUrl } from "@/lib/project-preview";
import { NextResponse } from "next/server";
import { getProjectData } from "@/lib/projectdata";

export async function GET(request: Request, { params }: { params: Promise<{ slug: string }> }) {
  const { slug: key } = await params;
  const slug = key.replace(/\.[a-f0-9]{16}$/, "");
  const original = () => NextResponse.redirect(new URL("/opengraph-image.png", request.url));
  if (["home", "blog", "pins"].includes(key)) return original();

  const project = (await getProjectData()).find((item) => item.slug === slug);
  if (!project) return new Response(null, { status: 404 });

  const versioned = key !== slug;
  if (versioned && (!project.image || projectPreviewUrl(slug, project.image) !== `/share/${key}`)) {
    return new Response(null, { status: 404 });
  }

  const headers = {
    "Cache-Control": versioned ? "public, max-age=31536000, immutable" : "public, max-age=300, s-maxage=3600",
  };
  const cover = project?.image && URL.canParse(project.image) ? new URL(project.image) : null;
  if (
    cover?.protocol === "https:" &&
    (cover.hostname.endsWith(".amazonaws.com") || cover.hostname === "assests.rajeevpuri.com.np")
  ) {
    const response = await fetch(cover, { redirect: "error", signal: AbortSignal.timeout(8000) }).catch(() => null);
    const type = response?.headers.get("content-type");
    if (response?.ok && type && /^image\/(png|jpeg|webp)$/.test(type)) {
      return new Response(response.body, { headers: { ...headers, "Content-Type": type } });
    }
  }

  if (versioned) {
    return new Response(null, { status: 502, headers: { "Cache-Control": "no-store" } });
  }
  return original();
}
