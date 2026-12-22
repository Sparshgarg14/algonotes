import { MdxFileReader } from "../MdxFileReader";
import type { Post } from "../models/Post";
import type { ParsedFile, PostFrontmatter } from "../types";

/** Finds and lists the posts of one content type. */
export class PostRepository<T extends Post, F extends PostFrontmatter> {
  private readonly reader: MdxFileReader<F>;

  /**
   * @param folder    folder name under `/content`
   * @param PostClass model built from each file in that folder
   */
  constructor(
    folder: string,
    private readonly PostClass: new (file: ParsedFile<F>) => T,
  ) {
    this.reader = new MdxFileReader<F>(folder);
  }

  /** Published posts, newest first. */
  getAll(): T[] {
    return this.reader
      .listSlugs()
      .map((slug) => this.findBySlug(slug))
      .filter((post): post is T => post !== null && post.published)
      .sort((a, b) => (a.date < b.date ? 1 : -1));
  }

  getRecent(limit: number): T[] {
    return this.getAll().slice(0, limit);
  }

  /** One post, or `null` if it does not exist. Drafts are reachable by direct link. */
  findBySlug(slug: string): T | null {
    const file = this.reader.read(slug);
    return file && new this.PostClass(file);
  }

  /** Route params for Next.js `generateStaticParams`. */
  getStaticParams(): { slug: string }[] {
    return this.getAll().map(({ slug }) => ({ slug }));
  }

  count(): number {
    return this.getAll().length;
  }
}
