import type { ReactNode } from "react";
import clsx from "clsx";

export type BadgeTone = "brand" | "warn" | "danger" | "neutral";

const TONE_STYLES: Record<BadgeTone, string> = {
  brand:   "bg-brand/10 text-brand",
  warn:    "bg-warn/10 text-warn",
  danger:  "bg-danger/10 text-danger",
  neutral: "bg-raised text-ink-secondary",
};

interface Props {
  tone?:      BadgeTone;
  className?: string;
  children:   ReactNode;
}

/** Small label. The base for tags and the difficulty and platform badges. */
export function Badge({ tone = "neutral", className, children }: Props) {
  return (
    <span className={clsx("text-xs px-2 py-0.5 rounded font-mono", TONE_STYLES[tone], className)}>
      {children}
    </span>
  );
}
