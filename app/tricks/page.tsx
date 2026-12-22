import type { Metadata } from "next";
import { CardGrid } from "@/components/cards/CardGrid";
import { TrickCard } from "@/components/cards/TrickCard";
import { ListingPage } from "@/components/layout/ListingPage";
import { library } from "@/lib/content";

export const metadata: Metadata = { title: "Trick Articles" };

export default function TricksPage() {
  const tricks = library.tricks.getAll();
  return (
    <ListingPage title="Trick Articles" subtitle={`${tricks.length} in-depth technique writeups`}>
      <CardGrid columns={3}>
        {tricks.map((trick) => <TrickCard key={trick.slug} trick={trick} />)}
      </CardGrid>
    </ListingPage>
  );
}
