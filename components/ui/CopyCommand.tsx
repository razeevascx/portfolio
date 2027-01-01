"use client";

import { useState } from "react";
import { Check, Copy } from "lucide-react";

interface CopyCommandProps {
  command: string;
  label?: string;
  className?: string;
}

export default function CopyCommand({
  command,
  label = "Get Code",
  className = "",
}: Readonly<CopyCommandProps>) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(command);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error("Failed to copy:", err);
    }
  };

  return (
    <button
      onClick={handleCopy}
      className={`group grid w-full grid-cols-[1fr_auto] items-center gap-x-3 gap-y-2 rounded-md border border-foreground/10 bg-foreground/3 p-3 text-left transition-colors hover:bg-foreground/8 cursor-pointer sm:w-fit sm:grid-cols-[auto_minmax(0,1fr)_auto] sm:px-4 sm:py-2.5 ${className}`}
    >
      <span className="text-sm font-bold text-foreground md:text-base">
        {label}
      </span>
      <code className="col-span-2 row-start-2 min-w-0 overflow-x-auto whitespace-nowrap rounded-md border border-foreground/5 bg-background/40 px-2.5 py-1.5 font-(family-name:--font-geist-mono) text-xs text-primary sm:col-span-1 sm:row-start-auto md:text-sm">
        {command}
      </code>
      <span className="col-start-2 row-start-1 flex items-center gap-2 text-muted-foreground group-hover:text-foreground sm:col-start-3 sm:border-l sm:border-foreground/10 sm:py-1 sm:pl-3">
        {copied ? <Check size={16} className="text-green-700 dark:text-green-400" /> : <Copy size={16} />}
        <span className="text-xs font-medium sm:sr-only">{copied ? "Copied" : "Copy"}</span>
      </span>
    </button>
  );
}
