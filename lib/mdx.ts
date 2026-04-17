/**
 * MDX content loader — stub. Wired up fully in the next iteration.
 *
 * Intended shape:
 *   getAllPosts(kind: "blog" | "portfolio" | "faq") -> Promise<Post[]>
 *   getPost(kind, slug) -> Promise<Post | null>
 *
 * Will use `gray-matter` to parse frontmatter, `reading-time` for estimates,
 * and `next-mdx-remote/rsc` to compile MDX in RSC.
 */

export type PostKind = "blog" | "portfolio" | "faq";

export type PostFrontmatter = {
  title: string;
  slug: string;
  date?: string;
  description?: string;
  cover?: string;
  tags?: string[];
  draft?: boolean;
};

export type Post = {
  kind: PostKind;
  frontmatter: PostFrontmatter;
  content: string; // raw MDX string; compiled at render time
  readingTime?: string;
};

export async function getAllPosts(_kind: PostKind): Promise<Post[]> {
  return [];
}

export async function getPost(_kind: PostKind, _slug: string): Promise<Post | null> {
  return null;
}
