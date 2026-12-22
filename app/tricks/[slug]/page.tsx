import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PostArticle } from "@/components/post/PostArticle";
import { Badge } from "@/components/ui/Badge";
import { library } from "@/lib/content";

interface Props { params: Promise<{ slug: string }> }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const trick = library.tricks.findBySlug((await params).slug);
  return { title: trick?.title ?? "Trick" };
}

export function generateStaticParams() {
  return library.tricks.getStaticParams();
}

export default async function TrickPage({ params }: Props) {
  const trick = library.tricks.findBySlug((await params).slug);
  if (!trick) notFound();

  return (
    <PostArticle
      post={trick}
      badges={<Badge tone="brand" className="capitalize">{trick.category} · {trick.level}</Badge>}
    >
      <p className="text-ink-secondary">{trick.excerpt}</p>
      <p className="text-xs font-mono text-ink-muted">{trick.date} · {trick.readingTime}</p>
    </PostArticle>
  );
}
