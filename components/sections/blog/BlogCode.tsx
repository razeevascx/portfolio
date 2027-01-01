import hljs from "highlight.js";
import "highlight.js/styles/atom-one-dark.css";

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
  const highlighted = hljs.getLanguage(language)
    ? hljs.highlight(children, { language }).value
    : hljs.highlightAuto(children).value;

  return (
    <CodeBlock
      code={children}
      highlightedCode={<span dangerouslySetInnerHTML={{ __html: highlighted }} />}
      language={language}
      filename={title || language}
      showLineNumbers={showLineNumbers}
      className="my-6 md:my-8"
    />
  );
}
