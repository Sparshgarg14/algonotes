import fs from "fs";
import path from "path";
import matter from "gray-matter";
import readingTime from "reading-time";
import type { ParsedFile, PostFrontmatter } from "./types";

const CONTENT_DIR = path.join(process.cwd(), "content");
const EXTENSION = ".mdx";

/**
 * Reads and parses the `.mdx` files of one folder under `/content`.
 * The only class that touches the file system.
 */
export class MdxFileReader<F extends PostFrontmatter> {
  private readonly directory: string;

  constructor(folder: string) {
    this.directory = path.join(CONTENT_DIR, folder);
  }

  /** Slugs of every file in the folder; empty if the folder does not exist. */
  listSlugs(): string[] {
    if (!fs.existsSync(this.directory)) return [];
    return fs
      .readdirSync(this.directory)
      .filter((name) => name.endsWith(EXTENSION))
      .map((name) => name.slice(0, -EXTENSION.length));
  }

  /** Parsed file, or `null` if there is no file with this slug. */
  read(slug: string): ParsedFile<F> | null {
    // Slugs come from the URL, so only accept names that are really in the folder.
    if (!this.listSlugs().includes(slug)) return null;

    const raw = fs.readFileSync(path.join(this.directory, slug + EXTENSION), "utf8");
    const { data, content } = matter(raw);
    return {
      slug,
      frontmatter: data as F,
      body: content,
      readingTime: readingTime(content).text,
    };
  }
}
