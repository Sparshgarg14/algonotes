import { Post } from "./Post";
import type { Level, ParsedFile, TrickFrontmatter } from "../types";

export class TrickArticle extends Post {
  readonly category: string;
  readonly level: Level;

  constructor(file: ParsedFile<TrickFrontmatter>) {
    super(file);
    this.category = file.frontmatter.category;
    this.level = file.frontmatter.level;
  }

  get href(): string {
    return `/tricks/${this.slug}`;
  }
}
