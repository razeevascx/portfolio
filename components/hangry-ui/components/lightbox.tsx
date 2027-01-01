"use client";

import { memo, useEffect, useRef, useState, type ComponentProps, type ReactNode } from "react";
import * as motion from "motion/react-client";
import { useReducedMotion } from "motion/react";
import { X } from "lucide-react";

/* eslint-disable @next/next/no-img-element */

interface LightboxProps extends Omit<ComponentProps<"button">, "children" | "onClick" | "type"> {
  src: string;
  alt: string;
  caption?: string;
  triggerLabel?: string;
  children?: ReactNode;
}

export const Lightbox = memo(function Lightbox({
  src,
  alt,
  caption,
  triggerLabel = "View image",
  children,
  className = "",
  ...props
}: LightboxProps) {
  const [open, setOpen] = useState(false);
  const [zoom, setZoom] = useState(1);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (open && !dialog.open) dialog.showModal();
    if (!open && dialog.open) dialog.close();
  }, [open]);

  return (
    <>
      <button
        {...props}
        type="button"
        aria-label={`Open image: ${alt}`}
        onClick={() => {
          setZoom(1);
          setOpen(true);
        }}
        onContextMenu={(event) => event.preventDefault()}
        className={
          children
            ? className
            : `mx-auto flex w-fit items-center gap-3 border border-border bg-background py-1.5 pl-1.5 pr-4 text-sm font-medium text-foreground hover:bg-muted focus-visible:outline-2 focus-visible:outline-ring ${className}`
        }
      >
        {children ?? (
          <>
            <img src={src} alt="" loading="lazy" className="size-12 object-cover" />
            {triggerLabel}
          </>
        )}
      </button>

      <dialog
        ref={dialogRef}
        aria-label={caption ?? alt}
        onContextMenu={(event) => event.preventDefault()}
        onClose={() => setOpen(false)}
        className="m-auto max-h-[96dvh] max-w-[96vw] overflow-visible border-0 bg-transparent p-0 text-foreground backdrop:bg-background/90 backdrop:backdrop-blur-sm"
      >
        <button
          type="button"
          aria-label="Close image overlay"
          onClick={() => dialogRef.current?.close()}
          className="fixed inset-0 z-0 size-full border-0 bg-transparent p-0"
        />
        <button
          type="button"
          aria-label="Close image"
          onClick={() => dialogRef.current?.close()}
          className="fixed right-4 top-4 z-20 inline-flex size-10 items-center justify-center border border-border bg-background text-foreground focus-visible:outline-2 focus-visible:outline-ring"
        >
          <X aria-hidden="true" className="size-5" />
        </button>
        <motion.div
          initial={reducedMotion ? false : { opacity: 0, y: 12, scale: 0.98 }}
          animate={
            open || reducedMotion
              ? { opacity: 1, y: 0, scale: 1 }
              : { opacity: 0, y: 12, scale: 0.98 }
          }
          transition={{ duration: reducedMotion ? 0 : 0.22, ease: "easeOut" }}
          className="relative z-10 flex max-h-[96dvh] max-w-[96vw] flex-col items-center gap-3 pt-12"
        >
          <div className="max-h-[90dvh] max-w-[96vw] overflow-hidden">
            <button
              type="button"
              aria-label={zoom > 1 ? "Reset image zoom" : "Zoom image"}
              title="Double-click to zoom or reset"
              onDoubleClick={() => setZoom((value) => (value > 1 ? 1 : 2))}
              onKeyDown={(event) => {
                if (event.key !== "Enter" && event.key !== " ") return;
                event.preventDefault();
                setZoom((value) => (value > 1 ? 1 : 2));
              }}
              data-zoomed={zoom > 1}
              className="block cursor-zoom-in border-0 bg-transparent p-0 focus-visible:outline-2 focus-visible:outline-ring data-[zoomed=true]:cursor-zoom-out"
            >
              {open && (
                <img
                  src={src}
                  alt={alt}
                  className="max-h-[90dvh] max-w-[96vw] origin-center object-contain"
                  style={{
                    transform: `scale(${zoom})`,
                    transition: reducedMotion ? "none" : "transform 180ms ease-out",
                  }}
                />
              )}
            </button>
          </div>
          {caption && <p className={`typography-caption text-center text-foreground`}>{caption}</p>}
        </motion.div>
      </dialog>
    </>
  );
});
