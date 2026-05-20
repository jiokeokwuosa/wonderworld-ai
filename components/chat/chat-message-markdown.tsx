"use client";

import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { cn } from "@/utils";

type ChatMessageMarkdownProps = {
  content: string;
  variant: "user" | "assistant";
};

export function ChatMessageMarkdown({
  content,
  variant,
}: ChatMessageMarkdownProps) {
  const isUser = variant === "user";

  return (
    <ReactMarkdown
      remarkPlugins={[remarkGfm]}
      components={{
        p: ({ children }) => (
          <p className="mb-2 last:mb-0 leading-relaxed">{children}</p>
        ),
        ul: ({ children }) => (
          <ul
            className={cn(
              "mb-2 list-disc space-y-1 pl-5 last:mb-0",
              isUser && "marker:text-primary-foreground/80",
            )}
          >
            {children}
          </ul>
        ),
        ol: ({ children }) => (
          <ol
            className={cn(
              "mb-2 list-decimal space-y-1 pl-5 last:mb-0",
              isUser && "marker:text-primary-foreground/80",
            )}
          >
            {children}
          </ol>
        ),
        li: ({ children }) => <li className="leading-relaxed">{children}</li>,
        a: ({ href, children }) => (
          <a
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            className={cn(
              "font-medium underline underline-offset-2",
              isUser
                ? "text-primary-foreground"
                : "text-primary hover:text-primary/80",
            )}
          >
            {children}
          </a>
        ),
        code: ({ className, children }) => {
          const isBlock = className?.includes("language-");
          if (isBlock) {
            return (
              <code className={cn("font-mono text-[0.85em]", className)}>
                {children}
              </code>
            );
          }
          return (
            <code
              className={cn(
                "rounded px-1 py-0.5 font-mono text-[0.85em]",
                isUser
                  ? "bg-primary-foreground/15"
                  : "bg-muted text-foreground",
              )}
            >
              {children}
            </code>
          );
        },
        pre: ({ children }) => (
          <pre
            className={cn(
              "mb-2 overflow-x-auto rounded-lg p-3 font-mono text-xs leading-relaxed last:mb-0",
              isUser
                ? "bg-primary-foreground/10"
                : "border border-border bg-muted/60",
            )}
          >
            {children}
          </pre>
        ),
        blockquote: ({ children }) => (
          <blockquote
            className={cn(
              "mb-2 border-l-2 pl-3 italic last:mb-0",
              isUser ? "border-primary-foreground/40" : "border-border",
            )}
          >
            {children}
          </blockquote>
        ),
        h1: ({ children }) => (
          <h1 className="mb-2 text-base font-semibold last:mb-0">{children}</h1>
        ),
        h2: ({ children }) => (
          <h2 className="mb-2 text-sm font-semibold last:mb-0">{children}</h2>
        ),
        h3: ({ children }) => (
          <h3 className="mb-1 text-sm font-medium last:mb-0">{children}</h3>
        ),
        hr: () => (
          <hr
            className={cn(
              "my-3 border-0 border-t",
              isUser ? "border-primary-foreground/25" : "border-border",
            )}
          />
        ),
        table: ({ children }) => (
          <div className="mb-2 overflow-x-auto last:mb-0">
            <table className="w-full border-collapse text-left text-xs">
              {children}
            </table>
          </div>
        ),
        th: ({ children }) => (
          <th
            className={cn(
              "border px-2 py-1 font-semibold",
              isUser ? "border-primary-foreground/25" : "border-border",
            )}
          >
            {children}
          </th>
        ),
        td: ({ children }) => (
          <td
            className={cn(
              "border px-2 py-1",
              isUser ? "border-primary-foreground/25" : "border-border",
            )}
          >
            {children}
          </td>
        ),
      }}
    >
      {content}
    </ReactMarkdown>
  );
}
