import type { Solution } from "@/lib/content";
import { DifficultyBadge } from "@/components/ui/DifficultyBadge";
import { PlatformBadge } from "@/components/ui/PlatformBadge";
import { TagList } from "@/components/ui/Tag";
import { Card, CardExcerpt, CardTitle } from "./Card";

export function SolutionCard({ solution }: { solution: Solution }) {
  return (
    <Card href={solution.href}>
      <div className="flex gap-2 mb-3">
        <PlatformBadge platform={solution.platform} />
        <DifficultyBadge difficulty={solution.difficulty} />
      </div>
      <CardTitle>{solution.title}</CardTitle>
      <CardExcerpt>{solution.excerpt}</CardExcerpt>
      <TagList tags={solution.tags.slice(0, 3)} />
    </Card>
  );
}
