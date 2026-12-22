import { PostRepository } from "./PostRepository";
import { Solution } from "../models/Solution";
import type { SolutionFrontmatter } from "../types";

export interface SolutionFilter {
  tag?:        string;
  platform?:   string;
  difficulty?: string;
}

export class SolutionRepository extends PostRepository<Solution, SolutionFrontmatter> {
  constructor() {
    super("solutions", Solution);
  }

  /** Solutions matching every filter that is set. */
  search({ tag, platform, difficulty }: SolutionFilter): Solution[] {
    return this.getAll().filter(
      (solution) =>
        (!tag || solution.tags.includes(tag)) &&
        (!platform || solution.platform === platform) &&
        (!difficulty || solution.difficulty === difficulty),
    );
  }

  /** Every tag in use, without duplicates. */
  getTags(): string[] {
    return [...new Set(this.getAll().flatMap((solution) => solution.tags))];
  }
}
