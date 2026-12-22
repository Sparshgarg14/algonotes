import type { TrickArticle } from "@/lib/content";
import { Badge } from "@/components/ui/Badge";
import { Card, CardExcerpt, CardTitle } from "./Card";

export function TrickCard({ trick }: { trick: TrickArticle }) {
  return (
    <Card href={trick.href}>
      <div className="mb-3">
        <Badge tone="brand">{trick.category}</Badge>
      </div>
      <CardTitle>{trick.title}</CardTitle>
      <CardExcerpt>{trick.excerpt}</CardExcerpt>
      <p className="text-xs font-mono text-ink-muted">{trick.readingTime}</p>
    </Card>
  );
}
