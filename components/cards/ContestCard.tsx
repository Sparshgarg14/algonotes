import type { ContestLog } from "@/lib/content";
import { PlatformBadge } from "@/components/ui/PlatformBadge";
import { ProblemResult } from "@/components/ui/ProblemResult";
import { RatingChange } from "@/components/ui/RatingChange";
import { Card, CardTitle } from "./Card";

export function ContestCard({ contest }: { contest: ContestLog }) {
  return (
    <Card href={contest.href}>
      <div className="flex items-center justify-between mb-3">
        <PlatformBadge platform={contest.platform} />
        <RatingChange value={contest.ratingChange} />
      </div>
      <CardTitle>{contest.round}</CardTitle>
      {contest.rankLabel && <p className="text-xs text-ink-muted">Rank {contest.rankLabel}</p>}
      <div className="flex gap-1.5 mt-4">
        {contest.problems.map((problem) => (
          <ProblemResult key={problem.id} problem={problem} className="flex-1" />
        ))}
      </div>
    </Card>
  );
}
