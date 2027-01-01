"use client";

import { useEffect } from "react";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    // Log the error to an error reporting service
    console.error(error);
  }, [error]);

  return (
    <div className="flex flex-col items-center justify-center min-h-[60vh] px-4 text-center">
      <h2 className="text-3xl font-bold text-foreground mb-4">Something went wrong!</h2>
      <p className="text-muted-foreground mb-8 max-w-md">
        An unexpected error occurred. We&apos;ve been notified and are looking into it.
      </p>
      <button
        type="button"
        onClick={reset}
        className="inline-flex h-10 shrink-0 items-center justify-center rounded-md border border-transparent bg-foreground bg-clip-padding px-8 py-3 text-xs font-bold tracking-widest whitespace-nowrap text-background uppercase transition-all outline-none select-none hover:bg-primary/80 hover:opacity-90 focus-visible:border-ring focus-visible:ring-2 focus-visible:ring-ring/30 active:translate-y-px"
      >
        Try again
      </button>
    </div>
  );
}
