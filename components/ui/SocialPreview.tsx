"use client";

import { Popover, PopoverTrigger, PopoverContent } from "@ui-sdk/react/popover";
import { HoverCard, HoverCardTrigger, HoverCardContent } from "@ui-sdk/react/hover-card";
import styles from "./SocialPreview.module.css";

export default function SocialPreview({ children }: { children: React.ReactNode }) {
  return (
    <Popover openOnHover delay={200} closeDelay={250}>
      <PopoverTrigger className="inline-block cursor-pointer rounded-md bg-foreground/10 px-3 transition-colors hover:bg-foreground/15 hover:text-foreground">
        @razeev
      </PopoverTrigger>
      <PopoverContent side="top" sideOffset={8} aria-label="Pinterest and email" className={styles.popup}>
        {children}
      </PopoverContent>
    </Popover>
  );
}

type PreviewContent = { label: string; children: React.ReactNode };

export function SocialLinkPreview({ trigger, ...content }: PreviewContent & {
  trigger: React.ReactElement;
}) {
  return <HoverCardTrigger render={trigger} payload={content} />;
}

export function SocialPreviewGroup({ children }: { children: React.ReactNode }) {
  return (
    <HoverCard delay={120} closeDelay={140}>
      {children}
      <HoverCardContent<PreviewContent>
        keepMounted
        aria-label="Social profiles"
        side="bottom"
        sideOffset={6}
        className={styles.popup}
        data-single=""
      >
        {({ payload }) => payload && (
          <div key={payload.label} className={styles.preview}>{payload.children}</div>
        )}
      </HoverCardContent>
    </HoverCard>
  );
}
