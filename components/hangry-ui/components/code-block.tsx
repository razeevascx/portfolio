import type { ComponentType, SVGProps } from "react";
import { FileCode } from "lucide-react";
import { CodeBlockClient, type CodeBlockProps } from "./code-block-client";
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

const iconProps = {
  width: 16,
  height: 16,
  "aria-hidden": true,
  focusable: false,
  className: "shrink-0",
} as const;

export function CodeBlock(props: CodeBlockProps) {
  const language = (props.language ?? "javascript").toLowerCase();
  const Icon = Object.hasOwn(languageIcons, language) ? languageIcons[language] : FileCode;
  const showIcon = props.filename && !props.commands && !["text", "bash", "sh", "shell"].includes(language);

  return (
    <CodeBlockClient
      {...props}
      languageIcon={showIcon ? <Icon {...iconProps} /> : null}
      managerIcons={props.commands ? {
        bun: <Bun {...iconProps} />,
        npm: <NPM {...iconProps} />,
        pnpm: <PnpmDark {...iconProps} />,
        yarn: <Yarn {...iconProps} />,
      } : undefined}
    />
  );
}
