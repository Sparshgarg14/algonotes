import { BlogCard } from "@/components/cards/BlogCard";
import { CardGrid } from "@/components/cards/CardGrid";
import { ContestCard } from "@/components/cards/ContestCard";
import { SolutionCard } from "@/components/cards/SolutionCard";
import { TrickCard } from "@/components/cards/TrickCard";
import { Container } from "@/components/layout/Container";
import { HeroStats } from "@/components/layout/HeroStats";
import { HomeSection } from "@/components/layout/HomeSection";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { library } from "@/lib/content";

export default function HomePage() {
  const blogs = library.blogs.getRecent(2);

  return (
    <>
      <Container className="py-16 md:py-24">
        <h1 className="font-mono text-4xl md:text-6xl leading-tight font-semibold tracking-tight mb-5">
          Where I dump every<br />
          <span className="text-brand">algorithm brain cell.</span>
        </h1>
        <p className="text-ink-secondary md:text-lg max-w-xl leading-relaxed mb-8">
          Solutions to LeetCode &amp; Codeforces problems, in-depth trick writeups,
          contest post-mortems, and CP thoughts — all searchable, all free.
        </p>
        <div className="flex gap-3 flex-wrap">
          <ButtonLink href="/solutions">Browse Solutions</ButtonLink>
          <ButtonLink href="/tricks" variant="secondary">Read Articles</ButtonLink>
        </div>
      </Container>

      <HeroStats stats={library.getStats()} />

      <HomeSection title="Recent Solutions" href="/solutions">
        <CardGrid columns={3}>
          {library.solutions.getRecent(3).map((solution) => (
            <SolutionCard key={solution.slug} solution={solution} />
          ))}
        </CardGrid>
      </HomeSection>

      <HomeSection title="Trick Articles" href="/tricks">
        <CardGrid columns={3}>
          {library.tricks.getRecent(3).map((trick) => <TrickCard key={trick.slug} trick={trick} />)}
        </CardGrid>
      </HomeSection>

      <HomeSection title="Contest Logs" href="/contests">
        <CardGrid columns={2}>
          {library.contests.getRecent(2).map((contest) => (
            <ContestCard key={contest.slug} contest={contest} />
          ))}
        </CardGrid>
      </HomeSection>

      {blogs.length > 0 && (
        <HomeSection title="From the Blog" href="/blog">
          <CardGrid columns={2}>
            {blogs.map((post) => <BlogCard key={post.slug} post={post} />)}
          </CardGrid>
        </HomeSection>
      )}
    </>
  );
}
