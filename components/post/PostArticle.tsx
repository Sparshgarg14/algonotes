import type { ReactNode } from "react";
import type { Post } from "@/lib/content";
import { Container } from "@/components/layout/Container";
import { TagList } from "@/components/ui/Tag";
import { MDXContent } from "./MDXContent";

interface Props {
  post:      Post;
  /** Heading, when it should differ from the post title. */
  heading?:  string;
  /** Badges shown above the heading. */
  badges?:   ReactNode;
  /** Details specific to the content type, shown between the heading and the tags. */
  children?: ReactNode;
}

/** Layout of every single-post page: header, tags, then the MDX body. */
export function PostArticle({ post, heading = post.title, badges, children }: Props) {
  return (
    <Container width="article" className="py-12">
      <article>
        <header className="border-b border-line pb-8 mb-8 space-y-4">
          {badges && <div className="flex flex-wrap items-center gap-2">{badges}</div>}
          <h1 className="font-mono text-2xl md:text-3xl font-semibold tracking-tight leading-tight">
            {heading}
          </h1>
          {children}
          <TagList tags={post.tags} />
        </header>
        <MDXContent source={post.body} />
      </article>
    </Container>
  );
}
