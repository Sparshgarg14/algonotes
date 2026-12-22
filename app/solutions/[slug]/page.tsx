import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PostArticle } from "@/components/post/PostArticle";
import { ViewCount } from "@/components/post/ViewCount";
import { Badge } from "@/components/ui/Badge";
import { DifficultyBadge } from "@/components/ui/DifficultyBadge";
import { PlatformBadge } from "@/components/ui/PlatformBadge";
import { library } from "@/lib/content";

export const dynamic = "force-dynamic";

interface Props { params: Promise<{ slug: string }> }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const solution = library.solutions.findBySlug((await params).slug);
  return solution
    ? { title: solution.title, description: solution.excerpt }
    : { title: "Solution Not Found" };
}

export function generateStaticParams() {
  return library.solutions.getStaticParams();
}

export default async function SolutionPage({ params }: Props) {
  const solution = library.solutions.findBySlug((await params).slug);
  if (!solution) notFound();

  return (
    <PostArticle
      post={solution}
      badges={
        <>
          <PlatformBadge platform={solution.platform} />
          <DifficultyBadge difficulty={solution.difficulty} />
          {solution.contestRound && <Badge>{solution.contestRound}</Badge>}
        </>
      }
    >
      <p className="text-ink-secondary">{solution.excerpt}</p>
      <div className="flex flex-wrap gap-x-6 gap-y-2 text-xs font-mono text-ink-muted">
        <span>Time: <span className="text-brand">{solution.timeComplexity}</span></span>
        <span>Space: <span className="text-brand">{solution.spaceComplexity}</span></span>
        <span>{solution.date}</span>
        <span>{solution.readingTime}</span>
        <ViewCount slug={solution.slug} />
      </div>
    </PostArticle>
  );
}
