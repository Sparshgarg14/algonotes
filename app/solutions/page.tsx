import type { Metadata } from "next";
import { CardGrid } from "@/components/cards/CardGrid";
import { SolutionCard } from "@/components/cards/SolutionCard";
import { SolutionFilterBar } from "@/components/filters/SolutionFilterBar";
import { ListingPage } from "@/components/layout/ListingPage";
import { library, type SolutionFilter } from "@/lib/content";

export const metadata: Metadata = { title: "Solutions" };

interface Props {
  searchParams: Promise<SolutionFilter>;
}

export default async function SolutionsPage({ searchParams }: Props) {
  const { tag, platform, difficulty } = await searchParams;
  const filter: SolutionFilter = { tag, platform, difficulty };
  const solutions = library.solutions.search(filter);

  return (
    <ListingPage
      title="Solutions"
      subtitle={`${solutions.length} solution${solutions.length === 1 ? "" : "s"} · LeetCode & Codeforces`}
    >
      <SolutionFilterBar
        tags={library.solutions.getTags()}
        platforms={["leetcode", "codeforces", "atcoder"]}
        difficulties={["easy", "medium", "hard"]}
        active={filter}
      />

      <CardGrid columns={3}>
        {solutions.map((solution) => <SolutionCard key={solution.slug} solution={solution} />)}
      </CardGrid>

      {solutions.length === 0 && (
        <p className="text-ink-muted mt-12 text-center">No solutions found for these filters.</p>
      )}
    </ListingPage>
  );
}
