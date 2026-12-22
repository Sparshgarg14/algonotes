import clsx from "clsx";

/** Signed contest rating change; renders nothing when it is not known. */
export function RatingChange({ value, suffix }: { value?: number; suffix?: string }) {
  if (value === undefined) return null;
  return (
    <span className={clsx("text-sm font-mono font-semibold", value >= 0 ? "text-brand" : "text-danger")}>
      {value >= 0 ? "+" : ""}{value}{suffix && ` ${suffix}`}
    </span>
  );
}
