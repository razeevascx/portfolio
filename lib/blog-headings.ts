export type BlogTocItem = { id: string; label: string; level: 1 | 2 };

type MarkdownNode = {
  type: string;
  depth?: number;
  value?: string;
  children?: MarkdownNode[];
};

export function getHeadingId(text: string): string {
  return text.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
}

function headingText(node: MarkdownNode): string {
  return node.value ?? node.children?.map(headingText).join("") ?? "";
}

export function collectBlogHeadings(node: MarkdownNode): BlogTocItem[] {
  if (node.type === "heading" && (node.depth === 2 || node.depth === 3)) {
    const label = headingText(node);
    return [{ id: getHeadingId(label), label, level: node.depth === 3 ? 2 : 1 }];
  }
  return node.children?.flatMap(collectBlogHeadings) ?? [];
}
