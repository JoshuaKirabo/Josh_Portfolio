"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { scoreDocs, type SearchDoc, type SearchResult, type SearchType } from "@/lib/search";

const INDEX_URL = "/api/search/index.json";

type State =
  | { status: "idle"; docs: null }
  | { status: "loading"; docs: null }
  | { status: "ready"; docs: SearchDoc[] }
  | { status: "error"; docs: null; error: string };

let cache: SearchDoc[] | null = null;
let inflight: Promise<SearchDoc[]> | null = null;

async function loadIndex(): Promise<SearchDoc[]> {
  if (cache) return cache;
  if (inflight) return inflight;
  inflight = fetch(INDEX_URL, { cache: "force-cache" })
    .then((r) => {
      if (!r.ok) throw new Error(`Index ${r.status}`);
      return r.json();
    })
    .then((data: { index: SearchDoc[] }) => {
      cache = data.index;
      return data.index;
    })
    .finally(() => {
      inflight = null;
    });
  return inflight;
}

export function useSearchIndex() {
  const [state, setState] = useState<State>({ status: "idle", docs: null });
  const started = useRef(false);

  useEffect(() => {
    if (started.current) return;
    started.current = true;
    setState({ status: "loading", docs: null });
    loadIndex()
      .then((docs) => setState({ status: "ready", docs }))
      .catch((err: Error) =>
        setState({ status: "error", docs: null, error: err.message })
      );
  }, []);

  return state;
}

export function useSearch(
  query: string,
  opts: { types?: SearchType[]; limit?: number } = {}
): {
  status: State["status"];
  results: SearchResult[];
  total: number;
} {
  const state = useSearchIndex();
  const results = useMemo(() => {
    if (state.status !== "ready") return [];
    if (!query.trim()) return [];
    return scoreDocs(state.docs, query, opts);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [state.status, query, opts.types?.join(","), opts.limit]);

  return {
    status: state.status,
    results,
    total: results.length,
  };
}
