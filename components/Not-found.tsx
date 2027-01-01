
import Link from "next/link";

import { cn } from "@/lib/utils";
import Container from "./Container";

export function NotFound({ className }: Readonly<{ className?: string }>) {

  return (
    <Container
      className={cn(
        "min-h-screen px-6 py-24 sm:px-10 lg:px-12 flex items-center justify-center mx-auto ",
        className,
      )}
    >
      <div className="text-center flex flex-col items-center">
        <h1
          className="motion-safe:animate-[error-title_800ms_cubic-bezier(0.22,1,0.36,1)_both] text-7xl md:text-[12rem] font-black tracking-tighter leading-[0.8] mb-4 text-foreground"
        >
          404 <span className="text-primary">ERROR</span>
        </h1>
        <div className="motion-safe:animate-[error-message_600ms_ease-out_200ms_both]">
          <p className="max-w-2xl text-muted-foreground text-lg md:text-xl font-medium tracking-tight border-l-2 border-border pl-6 leading-relaxed mt-10">
            Oops... this page seems to have wandered off. It might have been
            moved, renamed, or decided to take a vacation in a different subnet.
          </p>
        </div>
        <div
          className="motion-safe:animate-[error-links_600ms_ease-out_600ms_both] flex flex-col sm:flex-row gap-4 md:gap-6 mb-8 md:mb-12 mt-12"
        >
          <Link
            href="/"
            className="group flex items-center justify-center gap-3 text-xs px-10 py-5 border-2 border-border bg-transparent text-foreground font-black uppercase tracking-[0.2em] hover:border-primary hover:text-primary transition-all transform hover:-translate-y-1 active:scale-95"
          >
            Back to Home
          </Link>
          <Link
            href="mailto:contact@razeev.com"
            className="px-10 py-5 bg-foreground text-background font-black text-xs uppercase tracking-[0.2em] transition-all transform hover:-translate-y-1 active:scale-95 border-2 border-foreground flex items-center justify-center gap-3 hover:bg-primary hover:border-primary hover:text-white"
          >
            Contact now
          </Link>
        </div>

      </div>
    </Container>
  );
}
