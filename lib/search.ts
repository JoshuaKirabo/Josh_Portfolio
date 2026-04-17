/**
 * Search index builder + ranker.
 *
 * At build time we aggregate every blog / portfolio / FAQ MDX file into a
 * flat list of `SearchDoc`s. The client fetches this once from
 * `/api/search/index.json` and runs the small `scoreDocs()` function
 * locally — good enough for a corpus of ~dozens of items, zero deps.
 *
 * When Algolia credentials are present at build time we still ship the local
 * index (so the UI keeps working without a network round-trip); the Algolia
 * adapter is opt-in from the search page.
 */

import { getAllPosts } from "@/lib/mdx";
import type {
  BlogFrontmatter,
  FaqFrontmatter,
  PortfolioFrontmatter,
} from "@/lib/mdx";

export type SearchType = "post" | "project" | "faq";

export type SearchDoc = {
  id: string;
  type: SearchType;
  title: string;
  description: string;
  url: string;
  date?: string;
  tags: string[];
  category?: string;
  /** Plain-text excerpt of the body; capped to keep the index small. */
  body: string;
};

export type SearchResult = SearchDoc & { score: number };

/** Strip MDX/markdown noise for indexable plain text. */
function stripMdx(input: string): string {
  return input
    .replace(/```[\s\S]*?```/g, " ")
    .replace(/`[^`]*`/g, " ")
    .replace(/!\[[^\]]*\]\([^)]*\)/g, " ")
    .replace(/\[([^\]]+)\]\([^)]*\)/g, "$1")
    .replace(/<[^>]+>/g, " ")
    .replace(/[#*_>~|]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

const BODY_MAX = 1200;

export async function buildSearchIndex(): Promise<SearchDoc[]> {
  const [posts, projects, faqs] = await Promise.all([
    getAllPosts<BlogFrontmatter>("blog"),
    getAllPosts<PortfolioFrontmatter>("portfolio"),
    getAllPosts<FaqFrontmatter>("faq"),
  ]);

  const docs: SearchDoc[] = [];

  for (const p of posts) {
    docs.push({
      id: `blog:${p.slug}`,
      type: "post",
      title: p.frontmatter.title,
      description: p.frontmatter.description ?? "",
      url: `/blog/${p.slug}`,
      date: p.frontmatter.date,
      tags: p.frontmatter.tags ?? [],
      body: stripMdx(p.content).slice(0, BODY_MAX),
    });
  }

  for (const p of projects) {
    docs.push({
      id: `portfolio:${p.slug}`,
      type: "project",
      title: p.frontmatter.title,
      description: p.frontmatter.description ?? "",
      url: `/portfolio/${p.slug}`,
      date: p.frontmatter.date,
      tags: p.frontmatter.tags ?? [],
      category: p.frontmatter.category,
      body: stripMdx(p.content).slice(0, BODY_MAX),
    });
  }

  for (const p of faqs) {
    docs.push({
      id: `faq:${p.slug}`,
      type: "faq",
      title: p.frontmatter.title,
      description: p.frontmatter.description ?? "",
      url: `/faq/${p.slug}`,
      date: p.frontmatter.date,
      tags: p.frontmatter.tags ?? [],
      category: p.frontmatter.category,
      body: stripMdx(p.content).slice(0, BODY_MAX),
    });
  }

  return docs;
}

/* ──────────────────────────────────────────────────────────────
   Client-safe ranker
   ────────────────────────────────────────────────────────────── */

function normalize(s: string): string {
  return s
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9\s-]+/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function tokenize(s: string): string[] {
  return normalize(s)
    .split(/[\s-]+/)
    .filter((t) => t.length >= 2);
}

type Fields = {
  title: string;
  description: string;
  body: string;
  tags: string;
  category: string;
};

function prepare(doc: SearchDoc): Fields {
  return {
    title: normalize(doc.title),
    description: normalize(doc.description),
    body: normalize(doc.body),
    tags: normalize(doc.tags.join(" ")),
    category: normalize(doc.category ?? ""),
  };
}

function countMatches(haystack: string, needle: string): number {
  if (!haystack || !needle) return 0;
  let count = 0;
  let i = 0;
  while ((i = haystack.indexOf(needle, i)) !== -1) {
    count += 1;
    i += needle.length;
  }
  return count;
}

export function scoreDocs(
  docs: SearchDoc[],
  query: string,
  opts: { limit?: number; types?: SearchType[] } = {}
): SearchResult[] {
  const { limit = 50, types } = opts;
  const tokens = tokenize(query);
  if (tokens.length === 0) return [];

  const results: SearchResult[] = [];
  for (const doc of docs) {
    if (types && !types.includes(doc.type)) continue;
    const f = prepare(doc);
    let score = 0;
    let missingToken = false;

    for (const tok of tokens) {
      const titleHits = countMatches(f.title, tok);
      const tagHits = countMatches(f.tags, tok);
      const catHits = countMatches(f.category, tok);
      const descHits = countMatches(f.description, tok);
      const bodyHits = countMatches(f.body, tok);

      const tokenScore =
        titleHits * 12 +
        tagHits * 6 +
        catHits * 5 +
        descHits * 3 +
        bodyHits * 1;

      if (tokenScore === 0) {
        missingToken = true;
        break;
      }

      // Small bonus for an exact word boundary in title.
      if (new RegExp(`\\b${tok}\\b`).test(f.title)) score += 4;
      score += tokenScore;
    }

    if (missingToken || score === 0) continue;

    // Tiny recency bump so ties prefer newer content.
    if (doc.date) {
      const days = (Date.now() - Date.parse(doc.date)) / 86_400_000;
      if (Number.isFinite(days)) score += Math.max(0, 10 - days / 120);
    }

    results.push({ ...doc, score });
  }

  results.sort((a, b) => b.score - a.score);
  return results.slice(0, limit);
}

export function highlight(text: string, query: string): string {
  const tokens = tokenize(query);
  if (!tokens.length) return text;
  const escaped = tokens.map((t) => t.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"));
  const re = new RegExp(`(${escaped.join("|")})`, "gi");
  return text.replace(re, "<mark>$1</mark>");
}
