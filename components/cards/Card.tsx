import type { ReactNode } from "react";
import Link from "next/link";

/** Clickable surface shared by every post card. */
export function Card({ href, children }: { href: string; children: ReactNode }) {
  return (
    <Link
      href={href}
      className="group block bg-surface border border-line rounded-xl p-5 hover:border-brand/50 hover:bg-raised/60 transition-colors"
    >
      {children}
    </Link>
  );
}

export function CardTitle({ children }: { children: ReactNode }) {
  return (
    <h3 className="font-medium text-[15px] mb-2 leading-snug group-hover:text-brand transition-colors">
      {children}
    </h3>
  );
}

export function CardExcerpt({ children }: { children: ReactNode }) {
  return <p className="text-xs leading-relaxed text-ink-muted line-clamp-3 mb-3">{children}</p>;
}
