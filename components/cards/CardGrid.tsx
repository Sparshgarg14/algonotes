import type { ReactNode } from "react";
import clsx from "clsx";

const COLUMN_STYLES = {
  2: "md:grid-cols-2",
  3: "md:grid-cols-2 lg:grid-cols-3",
};

export function CardGrid({ columns, children }: { columns: 2 | 3; children: ReactNode }) {
  return <div className={clsx("grid grid-cols-1 gap-4", COLUMN_STYLES[columns])}>{children}</div>;
}
