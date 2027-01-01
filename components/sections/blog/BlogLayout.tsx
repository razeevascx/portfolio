import type { ReactNode } from "react";

export default function BlogLayout({ children }: { children: ReactNode }) {
  return (
    <div className="mx-auto max-w-6xl overflow-x-hidden">
      <div className="prose dark:prose-invert max-w-none">
        <div className="text-foreground leading-relaxed font-light">{children}</div>
      </div>
    </div>
  );
}
