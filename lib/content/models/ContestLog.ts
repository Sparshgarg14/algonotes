import { Post } from "./Post";
import type { ContestFrontmatter, ContestProblem, ParsedFile, Platform } from "../types";

export class ContestLog extends Post {
  readonly platform: Platform;
  readonly round: string;
  readonly rank?: number;
  readonly totalRank?: number;
  readonly ratingChange?: number;
  readonly problems: ContestProblem[];

  constructor(file: ParsedFile<ContestFrontmatter>) {
    super(file);
    const { frontmatter } = file;
    this.platform = frontmatter.platform;
    this.round = frontmatter.round;
    this.rank = frontmatter.rank;
    this.totalRank = frontmatter.totalRank;
    this.ratingChange = frontmatter.ratingChange;
    this.problems = frontmatter.problems ?? [];
  }

  get href(): string {
    return `/contests/${this.slug}`;
  }

  /** "432 / 18,400", "432", or `null` when unranked. */
  get rankLabel(): string | null {
    if (!this.rank) return null;
    return this.totalRank
      ? `${this.rank} / ${this.totalRank.toLocaleString("en-US")}`
      : `${this.rank}`;
  }
}
