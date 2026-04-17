/**
 * MDX content loader.
 *
 * Content lives in `/content/{kind}/*.mdx`.
 * Frontmatter is parsed with gray-matter; reading time is computed on blog posts.
 * Results are sorted by date desc and drafts are filtered in production.
 */

import fs from "node:fs/promises";
import path from "node:path";
import matter from "gray-matter";
import readingTime from "reading-time";

export type PostKind = "blog" | "portfolio" | "faq";

export type BaseFrontmatter = {
  title: string;
  slug?: string;
  description?: string;
  date?: string;
  draft?: boolean;
  featured?: boolean;
  tags?: string[];
};

export type BlogFrontmatter = BaseFrontmatter & {
  author?: string;
  cover?: string;
};

export type PortfolioFrontmatter = BaseFrontmatter & {
  cover?: string;
  category?: string;
  client?: string;
  role?: string;
  year?: string | number;
  url?: string;
  tech?: string[];
};

export type FaqFrontmatter = BaseFrontmatter & {
  category?: string;
};

export type Post<FM extends BaseFrontmatter = BaseFrontmatter> = {
  kind: PostKind;
  slug: string;
  frontmatter: FM;
  content: string; // raw MDX body (compiled at render time via next-mdx-remote)
  readingTime: string;
  wordCount: number;
};

const CONTENT_ROOT = path.join(process.cwd(), "content");

function isProd() {
  return process.env.NODE_ENV === "production";
}

async function readFilesIn(dir: string): Promise<string[]> {
  try {
    const entries = await fs.readdir(dir, { withFileTypes: true });
    return entries
      .filter((e) => e.isFile() && /\.mdx?$/.test(e.name))
      .map((e) => path.join(dir, e.name));
  } catch {
    return [];
  }
}

function slugFromFilename(filename: string) {
  return path.basename(filename).replace(/\.mdx?$/, "");
}

async function loadFile<FM extends BaseFrontmatter>(
  kind: PostKind,
  filepath: string
): Promise<Post<FM>> {
  const raw = await fs.readFile(filepath, "utf8");
  const { data, content } = matter(raw);
  const fm = data as FM;

  const slug = (fm.slug ?? slugFromFilename(filepath)).toString();
  const stats = readingTime(content);

  return {
    kind,
    slug,
    frontmatter: { ...fm, slug },
    content,
    readingTime: stats.text,
    wordCount: stats.words,
  };
}

function sortByDateDesc<T extends { frontmatter: { date?: string } }>(items: T[]) {
  return [...items].sort((a, b) => {
    const da = a.frontmatter.date ? Date.parse(a.frontmatter.date) : 0;
    const db = b.frontmatter.date ? Date.parse(b.frontmatter.date) : 0;
    return db - da;
  });
}

export async function getAllPosts<FM extends BaseFrontmatter = BaseFrontmatter>(
  kind: PostKind
): Promise<Post<FM>[]> {
  const dir = path.join(CONTENT_ROOT, kind);
  const files = await readFilesIn(dir);
  const posts = await Promise.all(files.map((f) => loadFile<FM>(kind, f)));

  const visible = posts.filter((p) => !(isProd() && p.frontmatter.draft));
  return sortByDateDesc(visible);
}

export async function getPost<FM extends BaseFrontmatter = BaseFrontmatter>(
  kind: PostKind,
  slug: string
): Promise<Post<FM> | null> {
  const dir = path.join(CONTENT_ROOT, kind);
  const files = await readFilesIn(dir);
  for (const f of files) {
    if (slugFromFilename(f) === slug) {
      const post = await loadFile<FM>(kind, f);
      if (isProd() && post.frontmatter.draft) return null;
      return post;
    }
  }
  return null;
}

export async function getAllSlugs(kind: PostKind): Promise<string[]> {
  const posts = await getAllPosts(kind);
  return posts.map((p) => p.slug);
}

export async function getAllTags(kind: PostKind): Promise<string[]> {
  const posts = await getAllPosts(kind);
  const set = new Set<string>();
  for (const p of posts) {
    (p.frontmatter.tags ?? []).forEach((t) => set.add(t));
  }
  return [...set].sort();
}

export async function getAllCategories(
  kind: PostKind
): Promise<{ name: string; count: number }[]> {
  const posts = await getAllPosts<PortfolioFrontmatter & FaqFrontmatter>(kind);
  const map = new Map<string, number>();
  for (const p of posts) {
    const cat = (p.frontmatter.category ?? "").trim();
    if (!cat) continue;
    map.set(cat, (map.get(cat) ?? 0) + 1);
  }
  return [...map.entries()]
    .map(([name, count]) => ({ name, count }))
    .sort((a, b) => a.name.localeCompare(b.name));
}
