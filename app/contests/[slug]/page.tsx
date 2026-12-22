import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PostArticle } from "@/components/post/PostArticle";
import { PlatformBadge } from "@/components/ui/PlatformBadge";
import { ProblemResult } from "@/components/ui/ProblemResult";
import { RatingChange } from "@/components/ui/RatingChange";
import { library } from "@/lib/content";

export const dynamic = "force-dynamic";

interface Props { params: Promise<{ slug: string }> }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const contest = library.contests.findBySlug((await params).slug);
  return { title: contest?.title ?? "Contest Not Found" };
}

export function generateStaticParams() {
  return library.contests.getStaticParams();
}

export default async function ContestPage({ params }: Props) {
  const contest = library.contests.findBySlug((await params).slug);
  if (!contest) notFound();

  return (
    <PostArticle
      post={contest}
      heading={contest.round}
      badges={
        <>
          <PlatformBadge platform={contest.platform} />
          <RatingChange value={contest.ratingChange} suffix="rating" />
        </>
      }
    >
      {contest.rankLabel && <p className="text-ink-secondary">Rank {contest.rankLabel}</p>}
      <div className="flex flex-wrap gap-2">
        {contest.problems.map((problem) => (
          <ProblemResult key={problem.id} problem={problem} showTime />
        ))}
      </div>
    </PostArticle>
  );
}
