import { cn } from "@/lib/utils";
import type { ReactNode } from "react";

interface ContainerProps {
  id?: string;
  children: ReactNode;
  className?: string;
}

export default function Container({ id, children, className }: Readonly<ContainerProps>) {
  return (
    <section id={id} className={cn("max-w-6xl mx-auto overflow-x-hidden", className)}>
      {children}
    </section>
  );
}
