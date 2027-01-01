"use client";

import {
  HoverCard,
  HoverCardTrigger,
  HoverCardContent as Content,
} from "@ui-sdk/react/hover-card";
import { cn } from "@/lib/utils";

function HoverCardContent({ className, ...props }: React.ComponentProps<typeof Content>) {
  return (
    <Content
      className={cn(
        "w-72 rounded-md bg-popover p-4 text-sm text-popover-foreground shadow-md ring-1 ring-foreground/10 outline-hidden motion-safe:transition-opacity data-starting-style:opacity-0 data-ending-style:opacity-0",
        className,
      )}
      {...props}
    />
  );
}

export { HoverCard, HoverCardTrigger, HoverCardContent };
