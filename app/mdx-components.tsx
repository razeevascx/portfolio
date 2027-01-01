import type { MDXComponents } from "mdx/types";
import { Children, isValidElement, ReactNode } from "react";
import {
  BlogHeading,
  BlogBody,
  BlogPicture,
  BlogCode,
} from "@/components/sections/blog";
import Link from "next/link";

interface MDXHeadingProps {
  children: ReactNode;
  id?: string;
}

function containsImage(children: ReactNode): boolean {
  return Children.toArray(children).some((child) => {
    if (!isValidElement<{ children?: ReactNode }>(child)) return false;
    return (
      child.type === "img" ||
      child.type === components.img ||
      containsImage(child.props.children)
    );
  });
}

// This file allows you to provide custom React components
// to be used in MDX files. You can import and use any
// React component you want, including inline styles,
// components from other libraries, and more.

export const components = {
  // Headings
  h1: ({ children }: any) => <BlogHeading level="h1">{children}</BlogHeading>,
  h2: ({ children }: any) => <BlogHeading level="h2">{children}</BlogHeading>,
  h3: ({ children }: any) => <BlogHeading level="h3">{children}</BlogHeading>,
  h4: ({ children }: any) => <BlogHeading level="h4">{children}</BlogHeading>,
  h5: ({ children }: any) => <BlogHeading level="h5">{children}</BlogHeading>,
  h6: ({ children }: any) => <BlogHeading level="h6">{children}</BlogHeading>,

  // Paragraphs
  p: ({ children }: any) =>
    containsImage(children) ? (
      <div className="my-5">{children}</div>
    ) : (
      <BlogBody>{children}</BlogBody>
    ),
  ul: ({ children }: any) => (
    <ul className="my-4 list-disc pl-6 marker:text-muted-foreground [&>li+li]:mt-1 [&_p]:my-2 [&_ul]:my-2 [&_ol]:my-2">
      {children}
    </ul>
  ),
  ol: ({ children }: any) => (
    <ol className="my-4 list-decimal pl-6 marker:text-muted-foreground [&>li+li]:mt-1 [&_p]:my-2 [&_ul]:my-2 [&_ol]:my-2">
      {children}
    </ol>
  ),
  blockquote: ({ children }: any) => (
    <blockquote className="my-6 border-l-2 border-primary/50 pl-5">{children}</blockquote>
  ),
  code: ({ children }: any) => (
    <code className="rounded-md bg-muted px-[0.3em] py-[0.15em] font-mono text-[0.9em] text-foreground wrap-anywhere">
      {children}
    </code>
  ),

  // Images
  img: (props: any) => (
    <BlogPicture
      src={props.src}
      alt={props.alt || "Blog image"}
      caption={props.title}
      width={800}
      height={400}
    />
  ),

  // Code blocks - handle MDX code structure
  pre: (props: any) => {
    // Get the code element from children
    const children = props.children;

    let code = "";
    let language = "plaintext";

    // MDX structure: children can be a React element or the code element itself
    if (children?.props) {
      // It's a React element (code tag)
      code = children.props.children || "";
      language =
        (children.props.className || "").replace("language-", "") ||
        "plaintext";
    } else if (typeof children === "string") {
      // Direct string
      code = children;
    } else if (Array.isArray(children)) {
      // Array of children
      code = children
        .map((child) => {
          if (typeof child === "string") return child;
          if (child?.props?.children) return child.props.children;
          return "";
        })
        .join("");

      // Extract language from className if present
      const codeElement = children.find((c) => c?.props?.className);
      if (codeElement?.props?.className) {
        language =
          codeElement.props.className.replace("language-", "") || "plaintext";
      }
    }

    return (
      <BlogCode language={language} showLineNumbers={true}>
        {String(code).trim()}
      </BlogCode>
    );
  },

  // Links
  a: ({ children, href }: any) => (
    <Link
      href={href}
      className="text-primary hover:text-primary-hover underline decoration-primary/30 underline-offset-4 transition-colors font-medium"
    >
      {children}
    </Link>
  ),

  // Tables
  table: ({ children }: any) => (
    <div className="table-wrapper my-6 overflow-x-auto">
      <table className="w-full min-w-160">
        {Children.toArray(children).some((child) => {
          if (!isValidElement(child)) {
            return false;
          }

          return (
            child.type === "thead" ||
            child.type === "tbody" ||
            child.type === "tfoot"
          );
        }) ? (
          children
        ) : (
          <tbody>{children}</tbody>
        )}
      </table>
    </div>
  ),
  th: ({ children }: any) => (
    <th>
      {children}
    </th>
  ),
  td: ({ children }: any) => (
    <td>
      {children}
    </td>
  ),
} satisfies MDXComponents;

export function useMDXComponents(): MDXComponents {
  return components;
}
