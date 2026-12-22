import clsx from "clsx";
import type { ContestProblem } from "@/lib/content";

interface Props {
  problem:    ContestProblem;
  showTime?:  boolean;
  className?: string;
}

/** Solved or unsolved tile for one contest problem. */
export function ProblemResult({ problem, showTime = false, className }: Props) {
  return (
    <div
      title={problem.title}
      className={clsx(
        "flex flex-col items-center rounded-lg px-3 py-2 border text-xs font-mono",
        problem.solved ? "border-brand/30 bg-brand/5 text-brand" : "border-line text-ink-muted",
        className,
      )}
    >
      <span className="font-semibold">{problem.id}</span>
      <span className="mt-1 text-base leading-none">{problem.solved ? "✓" : "–"}</span>
      {showTime && problem.time && <span className="text-[10px] mt-1">{problem.time}</span>}
    </div>
  );
}
