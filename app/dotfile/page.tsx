import { readFile } from "node:fs/promises";
import { join } from "node:path";
import BlogArticle from "@/components/sections/blog/BlogArticle";
import BlogLayout from "@/components/sections/blog/BlogLayout";
import { articleJsonLd, pageMetadata } from "@/lib/metadata";

const article = {
  title: "Dotfile",
  path: "/dotfile",
  description: "The tools I use for development, design and writing, with my Starship config and setup examples for Zsh, VS Code and Bun.",
  image: "/opengraph-image.png",
};

export const metadata = pageMetadata(
  "Dotfile | Rajeev Puri",
  article.description,
  article.path,
  article.image,
  {},
);

export default async function DotfilePage() {
  "use cache";

  const markdown = await readFile(join(process.cwd(), "app/dotfile/article.md"), "utf8");

  return (
    <BlogLayout>
      <main className="mx-auto max-w-6xl overflow-x-hidden">
        <BlogArticle
          id="dotfile"
          showToc={false}
          title={article.title}
          markdown={markdown}
          jsonLd={articleJsonLd(article)}
        />
      </main>
    </BlogLayout>
  );
}
