"use client";

import { useEffect, useMemo, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { SearchInput } from "@/components/search/search-input";
import { SearchResults } from "@/components/search/search-results";
import { FilterPillGroup } from "@/components/ui/filter-pill";
import { useSearch } from "@/lib/use-search";
import type { SearchType } from "@/lib/search";

const FILTERS: Array<{ id: "all" | SearchType; label: string }> = [
  { id: "all", label: "All" },
  { id: "post", label: "Writing" },
  { id: "project", label: "Work" },
  { id: "faq", label: "FAQ" },
];

export function SearchClient({ initialQuery = "" }: { initialQuery?: string }) {
  const router = useRouter();
  const params = useSearchParams();

  const [query, setQuery] = useState(initialQuery);
  const [filter, setFilter] = useState<"all" | SearchType>(
    (params.get("t") as "all" | SearchType) ?? "all"
  );

  const types = useMemo<SearchType[] | undefined>(
    () => (filter === "all" ? undefined : [filter]),
    [filter]
  );

  const { status, results } = useSearch(query, { types });

  // Sync URL (replace so we don't spam history).
  useEffect(() => {
    const next = new URLSearchParams();
    if (query) next.set("q", query);
    if (filter !== "all") next.set("t", filter);
    const qs = next.toString();
    router.replace(qs ? `/search?${qs}` : "/search", { scroll: false });
  }, [query, filter, router]);

  return (
    <div className="flex flex-col gap-6">
      <SearchInput
        value={query}
        onValueChange={setQuery}
        placeholder="Search writing, work, and FAQ…"
        size="lg"
        autoFocus
      />

      <FilterPillGroup
        items={FILTERS.map((f) => ({ id: f.id, label: f.label }))}
        defaultActive={filter}
        onChange={(id) => setFilter(id as "all" | SearchType)}
      />

      <div className="flex items-center justify-between text-xs text-[var(--jkd-text)]">
        <span>
          {status === "loading" && "Loading index…"}
          {status === "ready" && query.trim() && (
            <>
              {results.length} result{results.length === 1 ? "" : "s"}
              {query && ` for “${query}”`}
            </>
          )}
          {status === "ready" && !query.trim() && "Start typing to search."}
          {status === "error" && "Couldn't load search index."}
        </span>
      </div>

      {query.trim() && (
        <SearchResults
          results={results}
          query={query}
          emptyLabel={`No matches for “${query}”. Try a broader term.`}
        />
      )}
    </div>
  );
}
