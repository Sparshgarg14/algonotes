import type { SiteStats } from "@/lib/content";
import { Container } from "./Container";

export function HeroStats({ stats }: { stats: SiteStats }) {
  const items = [
    { label: "Solutions", value: stats.solutions },
    { label: "Tricks",    value: stats.tricks    },
    { label: "Contests",  value: stats.contests  },
    { label: "Blogs",     value: stats.blogs     },
  ];

  return (
    <div className="border-y border-line bg-surface">
      <Container className="grid grid-cols-4">
        {items.map(({ label, value }) => (
          <div key={label} className="py-5">
            <div className="font-mono text-2xl font-semibold text-brand">{value}</div>
            <div className="text-xs text-ink-muted mt-0.5">{label}</div>
          </div>
        ))}
      </Container>
    </div>
  );
}
