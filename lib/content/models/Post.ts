import type { ParsedFile, PostFrontmatter } from "../types";

/** Base class with everything the content types have in common. */
export abstract class Post {
  readonly slug: string;
  readonly title: string;
  readonly date: string;
  readonly tags: string[];
  readonly excerpt: string;
  readonly published: boolean;
  readonly readingTime: string;
  /** Raw MDX, without the frontmatter. */
  readonly body: string;

  constructor({ slug, frontmatter, body, readingTime }: ParsedFile) {
    this.slug = slug;
    this.title = frontmatter.title;
    this.date = frontmatter.date;
    this.tags = frontmatter.tags ?? [];
    this.excerpt = frontmatter.excerpt;
    this.published = frontmatter.published;
    this.readingTime = readingTime;
    this.body = body;
  }

  /** URL of the post's own page. */
  abstract get href(): string;
}
