/** Shapes of the frontmatter written at the top of each `.mdx` file. */

export type Platform   = "leetcode" | "codeforces" | "atcoder" | "codechef";
export type Difficulty = "easy" | "medium" | "hard" | "unrated";
export type Language   = "cpp" | "python" | "java" | "rust" | "go";
export type Level      = "beginner" | "intermediate" | "advanced";

export interface PostFrontmatter {
  title:     string;
  date:      string;      // ISO date, e.g. "2025-04-22"
  tags?:     string[];
  excerpt:   string;
  published: boolean;
}

export interface SolutionFrontmatter extends PostFrontmatter {
  platform:        Platform;
  problemId?:      number;
  difficulty:      Difficulty;
  language:        Language;
  timeComplexity:  string;
  spaceComplexity: string;
  contestRound?:   string; // e.g. "CF Round 987 Div.2 - D"
}

export interface TrickFrontmatter extends PostFrontmatter {
  category: string;        // e.g. "Binary Search"
  level:    Level;
}

export interface ContestProblem {
  id:     string;          // "A", "B", ...
  title:  string;
  solved: boolean;
  time?:  string;          // "12:34"
  slug?:  string;          // solution slug, if one is written
}

export interface ContestFrontmatter extends PostFrontmatter {
  platform:      Platform;
  round:         string;
  rank?:         number;   // omit, or use 0, when unranked
  totalRank?:    number;
  ratingChange?: number;
  problems?:     ContestProblem[];
}

export interface BlogFrontmatter extends PostFrontmatter {
  category?: string;
}

/** A content file after parsing, before it becomes a model. */
export interface ParsedFile<F extends PostFrontmatter = PostFrontmatter> {
  slug:        string;
  frontmatter: F;
  body:        string;
  readingTime: string;
}
