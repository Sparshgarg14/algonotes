import type { ReactNode } from "react";
import clsx from "clsx";

const WIDTH_STYLES = {
  page:    "max-w-6xl",
  article: "max-w-3xl",
};

interface Props {
  width?:     keyof typeof WIDTH_STYLES;
  className?: string;
  children:   ReactNode;
}

/** Centred column that sets the horizontal alignment of the whole site. */
export function Container({ width = "page", className, children }: Props) {
  return (
    <div className={clsx("w-full mx-auto px-5 md:px-8", WIDTH_STYLES[width], className)}>
      {children}
    </div>
  );
}
