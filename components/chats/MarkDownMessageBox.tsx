"use client";
import { memo, useState } from "react";
import ReactMarkdown, { type Components } from "react-markdown";
import remarkGfm from "remark-gfm";
import rehypeHighlight from "rehype-highlight";
import { Check, Copy } from "lucide-react";
import { Button } from "@/components/ui/button";
import "highlight.js/styles/github-dark.css";

const CodeBlock = ({ className, children }: React.ComponentProps<"code">) => {
  const [copied, setCopied] = useState(false);
  const lang = /language-(\w+)/.exec(className ?? "")?.[1];
  const text = String(children).replace(/\n$/, "");

  // inline code
  if (!lang && !text.includes("\n")) {
    return (
      <code className="rounded bg-muted px-1.5 py-0.5 font-mono text-[0.85em] before:content-none after:content-none">
        {children}
      </code>
    );
  }

  return (
    <div className="not-prose my-4 overflow-hidden rounded-lg border bg-zinc-950">
      <div className="flex items-center justify-between border-b border-zinc-800 px-4 py-1.5 text-xs text-zinc-400">
        <span>{lang ?? "text"}</span>
        <Button
          variant="ghost"
          size="sm"
          className="h-6 gap-1 text-zinc-400 hover:text-gray-100 hover:bg-zinc-700 cursor-pointer"
          onClick={async () => {
            await navigator.clipboard.writeText(text);
            setCopied(true);
            setTimeout(() => setCopied(false), 2000);
          }}
        >
          {copied ? <Check className="size-3" /> : <Copy className="size-3" />}
          {copied ? "Copied" : "Copy"}
        </Button>
      </div>
      <pre className="overflow-x-auto p-4 text-sm leading-relaxed">
        <code className={`${className} text-gray-300`}>{children}</code>
      </pre>
    </div>
  );
};

const components: Components = {
  code: CodeBlock,
  pre: ({ children }) => <>{children}</>,
  table: ({ children }) => (
    <div className="my-4 overflow-x-auto">
      <table className="w-full">{children}</table>
    </div>
  ),
  a: ({ href, children }) => (
    <a href={href} target="_blank" rel="noreferrer">
      {children}
    </a>
  ),
};

const MarkDownMessageBox = memo(function Markdown({
  children,
}: {
  children: string;
}) {
  return (
    <div className="prose prose-neutral dark:prose-invert max-w-none wrap-break-word">
      <ReactMarkdown
        remarkPlugins={[remarkGfm]}
        rehypePlugins={[rehypeHighlight]}
        components={components}
      >
        {children}
      </ReactMarkdown>
    </div>
  );
});
export default MarkDownMessageBox;
