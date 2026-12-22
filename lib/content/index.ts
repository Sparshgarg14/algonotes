/** Public API of the content layer: pages and components import from here only. */
import { ContentLibrary } from "./ContentLibrary";

export const library = new ContentLibrary();

export type { SiteStats } from "./ContentLibrary";
export type { SolutionFilter } from "./repositories/SolutionRepository";
export type { Post } from "./models/Post";
export type { Solution } from "./models/Solution";
export type { TrickArticle } from "./models/TrickArticle";
export type { ContestLog } from "./models/ContestLog";
export type { BlogPost } from "./models/BlogPost";
export type { ContestProblem, Difficulty, Platform } from "./types";
