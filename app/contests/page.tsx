import type { Metadata } from "next";
import { CardGrid } from "@/components/cards/CardGrid";
import { ContestCard } from "@/components/cards/ContestCard";
import { ListingPage } from "@/components/layout/ListingPage";
import { library } from "@/lib/content";

export const metadata: Metadata = { title: "Contest Logs" };

export default function ContestsPage() {
  const contests = library.contests.getAll();
  return (
    <ListingPage title="Contest Logs" subtitle={`${contests.length} post-mortems`}>
      <CardGrid columns={2}>
        {contests.map((contest) => <ContestCard key={contest.slug} contest={contest} />)}
      </CardGrid>
    </ListingPage>
  );
}
