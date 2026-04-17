/**
 * Optional Algolia adapter.
 *
 * The local MiniSearch-style index is always shipped. This module is only
 * pulled in when BOTH env vars are set and the feature flag is on, so the
 * `algoliasearch` bundle never ends up on the client otherwise.
 *
 *   NEXT_PUBLIC_ALGOLIA_APP_ID
 *   NEXT_PUBLIC_ALGOLIA_SEARCH_KEY
 *   NEXT_PUBLIC_ALGOLIA_INDEX (defaults to "josh_portfolio")
 */

import type { SearchDoc, SearchResult, SearchType } from "@/lib/search";

export function isAlgoliaConfigured(): boolean {
  if (typeof process === "undefined") return false;
  return Boolean(
    process.env.NEXT_PUBLIC_ALGOLIA_APP_ID &&
      process.env.NEXT_PUBLIC_ALGOLIA_SEARCH_KEY
  );
}

type AlgoliaHit = SearchDoc & {
  objectID: string;
  _highlightResult?: Record<string, { value: string }>;
};

export async function algoliaSearch(
  query: string,
  opts: { types?: SearchType[]; limit?: number } = {}
): Promise<SearchResult[]> {
  if (!isAlgoliaConfigured()) return [];

  const { default: algoliasearch } = await import("algoliasearch/lite");
  const client = algoliasearch(
    process.env.NEXT_PUBLIC_ALGOLIA_APP_ID!,
    process.env.NEXT_PUBLIC_ALGOLIA_SEARCH_KEY!
  );
  const indexName =
    process.env.NEXT_PUBLIC_ALGOLIA_INDEX ?? "josh_portfolio";
  const index = client.initIndex(indexName);

  const filters = opts.types
    ? opts.types.map((t) => `type:${t}`).join(" OR ")
    : undefined;

  const res = await index.search<AlgoliaHit>(query, {
    hitsPerPage: opts.limit ?? 20,
    filters,
  });

  return res.hits.map((hit, i) => ({
    id: hit.objectID,
    type: hit.type,
    title: hit.title,
    description: hit.description ?? "",
    url: hit.url,
    date: hit.date,
    tags: hit.tags ?? [],
    category: hit.category,
    body: hit.body ?? "",
    score: res.hits.length - i,
  }));
}
