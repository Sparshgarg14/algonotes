import type { Metadata } from "next";
import { BlogCard } from "@/components/cards/BlogCard";
import { CardGrid } from "@/components/cards/CardGrid";
import { ListingPage } from "@/components/layout/ListingPage";
import { library } from "@/lib/content";

export const metadata: Metadata = { title: "Blog" };

export default function BlogPage() {
  const posts = library.blogs.getAll();
  return (
    <ListingPage title="Blog" subtitle="Thoughts on CP, career, and code">
      <CardGrid columns={2}>
        {posts.map((post) => <BlogCard key={post.slug} post={post} />)}
      </CardGrid>
      {posts.length === 0 && <p className="text-ink-muted">No posts yet.</p>}
    </ListingPage>
  );
}
