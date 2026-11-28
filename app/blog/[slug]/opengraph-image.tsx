import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { formatDate } from "@/lib/utils";
import { getBlogPostBySlug } from "@/lib/notion/blog";

export const alt = "Article by Rajeev Puri";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function Image({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const [post, regularFont, mediumFont] = await Promise.all([
    getBlogPostBySlug(slug),
    readFile(join(process.cwd(), "public/fonts/geist-regular.ttf")),
    readFile(join(process.cwd(), "public/fonts/geist-medium.ttf")),
  ]);
  const title = post?.title ?? "Article";

  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        padding: "52px 64px",
        backgroundColor: "#0a0c10",
        color: "#f3f5f7",
        fontFamily: "Geist",
      }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
        <svg width="40" height="40" viewBox="0 0 32 32" fill="none">
          <rect width="32" height="32" rx="4" fill="#f3f5f7" />
          <path d="M12 26H8V6H20V10H12V14H20V18H12V26ZM24 14H20V10H24V14ZM24 26H20V18H24V26Z" fill="#0a0c10" />
        </svg>
        <span style={{ fontSize: 28, color: "#98a3b3" }}>| Blogs</span>
      </div>

      <div style={{ display: "flex", flexDirection: "column", gap: 20, margin: "32px 0" }}>
        <div style={{ display: "flex", fontSize: 24, color: "#98a3b3" }}>
          {post?.publishedDate ? formatDate(post.publishedDate) : ""}
        </div>
        <div
          style={{
            display: "flex",
            fontSize: title.length > 110 ? 48 : title.length > 80 ? 56 : 64,
            fontWeight: 500,
            lineHeight: 1.14,
            letterSpacing: -2,
            textWrap: "balance",
          }}
        >
          {title}
        </div>
      </div>

      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          borderTop: "1px solid #29313e",
          paddingTop: 24,
          fontSize: 22,
          color: "#98a3b3",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor">
            <path d="M18.901 1.153h3.68l-8.04 9.19L24 22.846h-7.406l-5.8-7.584-6.64 7.584H.47l8.6-9.835L0 1.154h7.594l5.243 6.932 6.064-6.933Zm-1.29 19.49h2.039L6.487 3.24H4.3l13.31 17.403Z" />
          </svg>
          <span>/ @razeevascx</span>
        </div>
        <span>{post?.readingTime ? `${post.readingTime} min read` : ""}</span>
      </div>
    </div>,
    {
      ...size,
      fonts: [
        { name: "Geist", data: new Uint8Array(regularFont).buffer, weight: 400, style: "normal" },
        { name: "Geist", data: new Uint8Array(mediumFont).buffer, weight: 500, style: "normal" },
      ],
    },
  );
}
