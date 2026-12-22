import { BlogPost } from "./models/BlogPost";
import { ContestLog } from "./models/ContestLog";
import { TrickArticle } from "./models/TrickArticle";
import { PostRepository } from "./repositories/PostRepository";
import { SolutionRepository } from "./repositories/SolutionRepository";
import type { BlogFrontmatter, ContestFrontmatter, TrickFrontmatter } from "./types";

export interface SiteStats {
  solutions: number;
  tricks:    number;
  contests:  number;
  blogs:     number;
}

/** Single entry point to all site content, with one repository per content type. */
export class ContentLibrary {
  readonly solutions = new SolutionRepository();
  readonly tricks    = new PostRepository<TrickArticle, TrickFrontmatter>("tricks", TrickArticle);
  readonly contests  = new PostRepository<ContestLog, ContestFrontmatter>("contests", ContestLog);
  readonly blogs     = new PostRepository<BlogPost, BlogFrontmatter>("blog", BlogPost);

  getStats(): SiteStats {
    return {
      solutions: this.solutions.count(),
      tricks:    this.tricks.count(),
      contests:  this.contests.count(),
      blogs:     this.blogs.count(),
    };
  }
}
