import { Post } from "./Post";
import type { Difficulty, Language, ParsedFile, Platform, SolutionFrontmatter } from "../types";

export class Solution extends Post {
  readonly platform: Platform;
  readonly problemId?: number;
  readonly difficulty: Difficulty;
  readonly language: Language;
  readonly timeComplexity: string;
  readonly spaceComplexity: string;
  readonly contestRound?: string;

  constructor(file: ParsedFile<SolutionFrontmatter>) {
    super(file);
    const { frontmatter } = file;
    this.platform = frontmatter.platform;
    this.problemId = frontmatter.problemId;
    this.difficulty = frontmatter.difficulty;
    this.language = frontmatter.language;
    this.timeComplexity = frontmatter.timeComplexity;
    this.spaceComplexity = frontmatter.spaceComplexity;
    this.contestRound = frontmatter.contestRound;
  }

  get href(): string {
    return `/solutions/${this.slug}`;
  }
}
