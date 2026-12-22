import type { ReactNode } from "react";
import Link from "next/link";
import clsx from "clsx";

const VARIANT_STYLES = {
  primary:   "bg-brand text-canvas hover:bg-brand/85",
  secondary: "border border-line hover:border-brand/50 hover:text-brand",
};

interface Props {
  href:      string;
  variant?:  keyof typeof VARIANT_STYLES;
  children:  ReactNode;
}

export function ButtonLink({ href, variant = "primary", children }: Props) {
  return (
    <Link
      href={href}
      className={clsx("px-5 py-2.5 rounded-lg text-sm font-medium transition-colors", VARIANT_STYLES[variant])}
    >
      {children}
    </Link>
  );
}
