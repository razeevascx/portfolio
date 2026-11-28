"use client";

import { CodeBlock } from "@/components/hangry-ui/components/code-block";

interface BlogCodeProps {
  children: string;
  language?: string;
  title?: string;
  showLineNumbers?: boolean;
}

export function BlogCode({
  children,
  language = "plaintext",
  title,
  showLineNumbers = true,
}: Readonly<BlogCodeProps>) {
  return (
    <CodeBlock
      code={children}
      language={language}
      filename={title || language}
      showLineNumbers={showLineNumbers}
      className="my-6 md:my-8 [color-scheme:dark]"
    />
  );
}
