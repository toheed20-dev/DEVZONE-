import type { Language } from "./lessons";

const words = "def|return|for|in|if|else|elif|while|static|int|const|std|void|static_cast|and|not|bool|boolean|char|true|false|new";

// Small read-only highlighter for our own snippets; no dependency needed.
export function CodeBlock({ code, language }: { code: string; language: Language }) {
  const comment = language === "Python" ? "#.*" : "//.*";
  const token = new RegExp(`(${comment}|"[^"]*"|\\b(?:${words})\\b|\\b\\d+\\b)`, "g");
  return (
    <pre className="overflow-x-auto rounded-lg border border-line bg-surface p-4 font-mono text-[13px] leading-6">
      <code>
        {code.split(token).map((part, i) => {
          if (i % 2 === 0) return part;
          const color = /^(#|\/\/|")/.test(part) ? "text-muted" : /^\d/.test(part) ? "text-fix" : "text-accent";
          return <span key={i} className={color}>{part}</span>;
        })}
      </code>
    </pre>
  );
}
