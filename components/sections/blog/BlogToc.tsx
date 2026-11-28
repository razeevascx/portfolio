import { Toc, type TocItem } from "@/components/hangry-ui/components/toc";

export default function BlogToc({ items }: Readonly<{ items: TocItem[] }>) {
  if (!items.length) return null;

  return (
    <div className="fixed right-4 top-1/2 z-40 hidden -translate-y-1/2 xl:block">
      <Toc items={items} title="On this page" />
    </div>
  );
}
