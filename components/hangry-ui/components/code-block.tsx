"use client";

import { memo, useMemo, useState, type ComponentType, type SVGProps } from "react";
import {
  BashDark,
  Bun,
  CSSNew,
  HTML5,
  JSON as JsonIcon,
  JavaScript,
  NPM,
  PnpmDark,
  Python,
  ReactDark,
  TypeScript,
  Yarn,
} from "@ridemountainpig/svgl-react";
import { Copy, FileCode } from "lucide-react";
import hljs from "highlight.js";
import "highlight.js/styles/atom-one-dark.css";
import { toast } from "@/components/hangry-ui/components/toast-store";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/hangry-ui/components/tabs";
import { GuideCard } from "@/components/hangry-ui/components/guide-card";

const managerIcons = { bun: Bun, npm: NPM, pnpm: PnpmDark, yarn: Yarn };
const languageIcons: Record<string, ComponentType<SVGProps<SVGSVGElement>>> = {
  javascript: JavaScript,
  js: JavaScript,
  typescript: TypeScript,
  ts: TypeScript,
  jsx: ReactDark,
  tsx: ReactDark,
  bash: BashDark,
  sh: BashDark,
  shell: BashDark,
  css: CSSNew,
  html: HTML5,
  xml: HTML5,
  json: JsonIcon,
  python: Python,
  py: Python,
};

interface CodeBlockProps {
  code?: string;
  language?: string;
  filename?: string;
  showLineNumbers?: boolean;
  commands?: Record<"bun" | "npm" | "pnpm" | "yarn", string>;
  packageManager?: "bun" | "npm" | "pnpm" | "yarn";
  onPackageManagerChange?: (manager: "bun" | "npm" | "pnpm" | "yarn") => void;
  className?: string;
}

export function CodeBlock({
  code = 'const greeting = "Hello, world!";\nconsole.log(greeting);',
  language = "javascript",
  filename = "",
  showLineNumbers,
  commands,
  packageManager,
  onPackageManagerChange,
  className = "",
}: CodeBlockProps = {}) {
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
  const header = (
    <CodeBlockHeader
      commands={Boolean(commands)}
      language={displayedLanguage}
      filename={filename}
      onCopy={copyCode}
    />
  );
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
            const next = value as keyof typeof managerIcons;
            setManager(next);
            onPackageManagerChange?.(next);
          }}
        >
          {header}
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
                  <CodeLanguageLabel language={displayedLanguage} filename={filename} />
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

function CodeBlockHeader({
  commands,
  language,
  filename,
  onCopy,
}: {
  commands: boolean;
  language: string;
  filename: string;
  onCopy: () => void;
}) {
  return (
    <div className="flex items-center justify-between gap-3">
      {commands ? (
        <PackageManagerTabs />
      ) : !filename && ["text", "bash"].includes(language.toLowerCase()) ? null : (
        <TabsList variant="line" aria-label="Code file">
          <TabsTrigger value="code">
            <CodeLanguageLabel language={language} filename={filename} />
          </TabsTrigger>
        </TabsList>
      )}
      <button
        type="button"
        aria-label="Copy code"
        title="Copy code"
        onClick={onCopy}
        className="ml-auto inline-flex size-9 shrink-0 items-center justify-center hover:bg-muted focus-visible:outline-2 focus-visible:outline-ring"
      >
        <Copy aria-hidden="true" className="size-4" />
      </button>
    </div>
  );
}

const CodeBlockRenderer = memo(function CodeBlockRenderer({
  code,
  language,
  filename,
  showLineNumbers,
  packageManager,
}: {
  code: string;
  language: string;
  filename: string;
  showLineNumbers: boolean;
  packageManager?: string;
}) {
  const highlightedCode = useMemo(() => {
    const highlighted = hljs.getLanguage(language)
      ? hljs.highlight(code, { language }).value
      : hljs.highlightAuto(code).value;
    return highlighted;
  }, [code, language]);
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
      className="flex max-w-full gap-4 overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden p-4 font-mono text-sm md:text-base leading-7 focus-visible:outline-2 focus-visible:outline-ring"
    >
      {showLineNumbers && (
        <span aria-hidden="true" className="flex shrink-0 select-none flex-col text-right text-muted-foreground">
          {code.split("\n").map((_, index) => (
            <span key={index}>{index + 1}</span>
          ))}
        </span>
      )}
      <code
        className="min-w-max font-mono whitespace-pre"
        dangerouslySetInnerHTML={{ __html: highlightedCode }}
      />
    </pre>
  );
});

const PackageManagerTabs = memo(function PackageManagerTabs() {
  return (
    <TabsList variant="line" aria-label="Package manager">
      {(["bun", "npm", "pnpm", "yarn"] as const).map((option) => {
        const ManagerIcon = managerIcons[option];
        return (
          <TabsTrigger key={option} value={option}>
            <ManagerIcon
              width={16}
              height={16}
              aria-hidden="true"
              focusable="false"
              className="shrink-0"
            />
            {option}
          </TabsTrigger>
        );
      })}
    </TabsList>
  );
});

const CodeLanguageLabel = memo(function CodeLanguageLabel({
  language,
  filename,
}: {
  language: string;
  filename: string;
}) {
  const LanguageIcon = languageIcons[language.toLowerCase()] ?? FileCode;
  return (
    <span className="flex min-w-0 items-center gap-2 font-mono text-xs text-muted-foreground">
      <LanguageIcon
        width={16}
        height={16}
        aria-hidden="true"
        focusable="false"
        className="shrink-0"
      />
      <span className="truncate">{filename || language || "Code"}</span>
    </span>
  );
});
