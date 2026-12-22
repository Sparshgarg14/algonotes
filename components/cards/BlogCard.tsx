import type { BlogPost } from "@/lib/content";
import { Card, CardExcerpt, CardTitle } from "./Card";

export function BlogCard({ post }: { post: BlogPost }) {
  return (
    <Card href={post.href}>
      <p className="text-xs font-mono text-ink-muted mb-3">{post.date} · {post.readingTime}</p>
      <CardTitle>{post.title}</CardTitle>
      <CardExcerpt>{post.excerpt}</CardExcerpt>
    </Card>
  );
}
