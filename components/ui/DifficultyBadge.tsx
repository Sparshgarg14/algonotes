import type { Difficulty } from "@/lib/content";
import { Badge, type BadgeTone } from "./Badge";

const DIFFICULTY_TONES: Record<Difficulty, BadgeTone> = {
  easy:    "brand",
  medium:  "warn",
  hard:    "danger",
  unrated: "neutral",
};

export function DifficultyBadge({ difficulty }: { difficulty: Difficulty }) {
  return (
    <Badge tone={DIFFICULTY_TONES[difficulty]} className="uppercase tracking-wide">
      {difficulty}
    </Badge>
  );
}
