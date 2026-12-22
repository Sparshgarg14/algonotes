import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PostArticle } from "@/components/post/PostArticle";
import { library } from "@/lib/content";

interface Props { params: Promise<{ slug: string }> }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const post = library.blogs.findBySlug((await params).slug);
  return post ? { title: post.title, description: post.excerpt } : { title: "Post Not Found" };
}

export function generateStaticParams() {
  return library.blogs.getStaticParams();
}

export default async function BlogPostPage({ params }: Props) {
  const post = library.blogs.findBySlug((await params).slug);
  if (!post) notFound();

  return (
    <PostArticle post={post}>
      <p className="text-ink-secondary">{post.excerpt}</p>
      <p className="text-xs font-mono text-ink-muted">{post.date} · {post.readingTime}</p>
    </PostArticle>
  );
}
