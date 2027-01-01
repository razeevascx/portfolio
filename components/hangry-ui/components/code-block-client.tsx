"use client";

import { memo, type ReactNode, useState } from "react";
import { Copy } from "lucide-react";
import { toast } from "@/components/hangry-ui/components/toast-store";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/hangry-ui/components/tabs";
import { GuideCard } from "@/components/hangry-ui/components/guide-card";

export interface CodeBlockProps {
  code?: string;
  highlightedCode?: ReactNode;
  language?: string;
  filename?: string;
  showLineNumbers?: boolean;
  commands?: Record<"bun" | "npm" | "pnpm" | "yarn", string>;
  packageManager?: "bun" | "npm" | "pnpm" | "yarn";
  onPackageManagerChange?: (manager: "bun" | "npm" | "pnpm" | "yarn") => void;
  className?: string;
}

type Manager = keyof NonNullable<CodeBlockProps["commands"]>;
type IconSlots = { languageIcon?: ReactNode; managerIcons?: Record<Manager, ReactNode> };

export function CodeBlockClient({
  languageIcon,
  managerIcons,
  code = 'const greeting = "Hello, world!";\nconsole.log(greeting);',
  highlightedCode,
  language = "javascript",
  filename = "",
  showLineNumbers,
  commands,
  packageManager,
  onPackageManagerChange,
  className = "",
}: CodeBlockProps & IconSlots) {
  const [manager, setManager] = useState<"bun" | "npm" | "pnpm" | "yarn">("bun");
  const selectedManager = packageManager ?? manager;
  const displayedCode = commands ? commands[selectedManager] : code;
  const displayedLanguage = commands ? "bash" : language;

  async function copyCode() {
    try {
      await navigator.clipboard.writeText(displayedCode);
      toast.success(
        commands
          ? "Install command copied"
          : displayedLanguage === "text"
            ? "Prompt copied"
            : "Code copied",
      );
    } catch {
      toast.error("Could not copy. Select the text and copy it manually.");
    }
  }

  const hideHeader = !commands && !filename;
  const useGuideBorder =
    !commands && !["text", "bash", "sh", "shell"].includes(displayedLanguage.toLowerCase());
  const content = (
    <div className={!commands ? "relative pr-12" : undefined}>
      {!commands && (
        <button
          type="button"
          aria-label="Copy code"
          title="Copy code"
          onClick={copyCode}
          className="absolute right-2 top-2 inline-flex size-9 items-center justify-center hover:bg-muted focus-visible:outline-2 focus-visible:outline-ring"
        >
          <Copy aria-hidden="true" className="size-4" />
        </button>
      )}
      <CodeBlockRenderer
        code={displayedCode}
        highlightedCode={commands ? undefined : highlightedCode}
        language={displayedLanguage}
        filename={filename}
        showLineNumbers={
          showLineNumbers ??
          (!commands && !["text", "bash", "sh", "shell"].includes(language.toLowerCase()))
        }
        packageManager={commands ? selectedManager : undefined}
      />
    </div>
  );

  return (
    <div className={`lazy-code-block relative w-full min-w-0 text-card-foreground ${className}`}>
      {commands ? (
        <Tabs
          value={selectedManager}
          onValueChange={(value) => {
            const next = value as Manager;
            setManager(next);
            onPackageManagerChange?.(next);
          }}
        >
          <div className="flex items-center justify-between gap-3">
            <TabsList variant="line" aria-label="Package manager">
              {(["bun", "npm", "pnpm", "yarn"] as const).map((option) => (
                <TabsTrigger key={option} value={option}>
                  {managerIcons?.[option]}
                  {option}
                </TabsTrigger>
              ))}
            </TabsList>
            <button
              type="button"
              aria-label="Copy code"
              title="Copy code"
              onClick={copyCode}
              className="ml-auto inline-flex size-9 shrink-0 items-center justify-center hover:bg-muted focus-visible:outline-2 focus-visible:outline-ring"
            >
              <Copy aria-hidden="true" className="size-4" />
            </button>
          </div>
          {(["bun", "npm", "pnpm", "yarn"] as const).map((option) => (
            <TabsContent
              key={option}
              value={option}
              className="overflow-hidden rounded-md surface-raised"
            >
              {selectedManager === option ? content : null}
            </TabsContent>
          ))}
        </Tabs>
      ) : useGuideBorder ? (
        <GuideCard className="[clip-path:inset(12px)]">
          {hideHeader ? (
            content
          ) : (
            <Tabs value="code" className="gap-0">
              <TabsList
                variant="line"
                aria-label="Code file"
                className="absolute left-[calc(var(--guide-inset)+8px)] top-[calc(var(--guide-inset)-1.5rem-6px)] z-10 p-0"
              >
                <TabsTrigger value="code" className="min-h-5 py-0">
                  <span className="flex min-w-0 items-center gap-2 font-mono text-xs text-muted-foreground">
                    {languageIcon}
                    <span className="truncate">{filename}</span>
                  </span>
                </TabsTrigger>
              </TabsList>
              <TabsContent value="code">{content}</TabsContent>
            </Tabs>
          )}
        </GuideCard>
      ) : (
        <div className="overflow-hidden rounded-md surface-raised">{content}</div>
      )}
    </div>
  );
}

const CodeBlockRenderer = memo(function CodeBlockRenderer({
  code,
  highlightedCode,
  language,
  filename,
  showLineNumbers,
  packageManager,
}: {
  code: string;
  highlightedCode?: ReactNode;
  language: string;
  filename: string;
  showLineNumbers: boolean;
  packageManager?: string;
}) {
  return (
    <pre
      tabIndex={0}
      aria-label={
        filename
          ? `Code from ${filename}`
          : packageManager
            ? `${packageManager} installation command`
            : `${language || "Plain text"} code`
      }
      className="flex max-w-full gap-4 overflow-x-auto scrollbar-none [&::-webkit-scrollbar]:hidden p-4 font-mono text-sm md:text-base leading-7 focus-visible:outline-2 focus-visible:outline-ring"
    >
      {showLineNumbers && (
        <span aria-hidden="true" className="flex shrink-0 select-none flex-col text-right text-muted-foreground">
          {code.split("\n").map((_, index) => (
            <span key={index}>{index + 1}</span>
          ))}
        </span>
      )}
      <code className="min-w-max font-mono whitespace-pre">
        {highlightedCode ?? code}
      </code>
    </pre>
  );
});
