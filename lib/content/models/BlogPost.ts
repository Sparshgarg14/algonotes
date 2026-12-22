import { Post } from "./Post";
import type { BlogFrontmatter, ParsedFile } from "../types";

export class BlogPost extends Post {
  readonly category?: string;

  constructor(file: ParsedFile<BlogFrontmatter>) {
    super(file);
    this.category = file.frontmatter.category;
  }

  get href(): string {
    return `/blog/${this.slug}`;
  }
}
