/**
 * Algolia search client — stub. Wired in the next iteration.
 * Will fall back to a local filter over MDX content when env vars are unset.
 */

const appId = process.env.NEXT_PUBLIC_ALGOLIA_APP_ID;
const searchKey = process.env.NEXT_PUBLIC_ALGOLIA_SEARCH_KEY;
const indexName = process.env.NEXT_PUBLIC_ALGOLIA_INDEX ?? "monogram_content";

export const algoliaConfig = {
  appId,
  searchKey,
  indexName,
  enabled: Boolean(appId && searchKey),
};
