import type { ComponentProps, ReactElement, ReactNode } from "react";
import { MDXRemote } from "next-mdx-remote/rsc";
import clsx from "clsx";

const CALLOUTS = {
  tip:  { label: "Tip",     box: "border-brand/30 bg-brand/5",   text: "text-brand" },
  warn: { label: "Warning", box: "border-warn/30 bg-warn/5",     text: "text-warn" },
  info: { label: "Note",    box: "border-line bg-surface",       text: "text-ink-primary" },
};

function Callout({ type = "tip", children }: { type?: keyof typeof CALLOUTS; children: ReactNode }) {
  const { label, box, text } = CALLOUTS[type] ?? CALLOUTS.tip;
  return (
    <div className={clsx("border rounded-lg px-4 py-3 my-5 text-sm", box)}>
      <div className={clsx("font-mono text-xs font-semibold mb-1", text)}>{label}</div>
      <div className="text-ink-secondary [&>p]:my-0">{children}</div>
    </div>
  );
}

function Complexity({ time, space }: { time: string; space: string }) {
  return (
    <div className="flex flex-wrap gap-x-6 gap-y-1 my-4 text-sm font-mono">
      <span>Time: <span className="text-brand">{time}</span></span>
      <span>Space: <span className="text-brand">{space}</span></span>
    </div>
  );
}

function CodeBlock({ children }: { children?: ReactNode }) {
  const code = (children as ReactElement<{ children?: ReactNode }> | undefined)?.props?.children ?? "";
  return (
    <pre className="my-5 bg-surface border border-line rounded-lg p-4 overflow-x-auto text-sm font-mono text-ink-secondary">
      <code>{code}</code>
    </pre>
  );
}

/** Components available inside every `.mdx` file. Add new ones here. */
const mdxComponents = { Callout, Complexity, pre: CodeBlock } as ComponentProps<typeof MDXRemote>["components"];

export function MDXContent({ source }: { source: string }) {
  return (
    <div className="prose max-w-none">
      <MDXRemote source={source} components={mdxComponents} />
    </div>
  );
}
