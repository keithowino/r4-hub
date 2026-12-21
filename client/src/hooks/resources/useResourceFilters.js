import { useCallback, useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { CATEGORY_NAMES } from "@/platform/index.js";
import useDebouncedValue from "../useDebouncedValue.js";

/**
 * This hook owns every URL write. React Router's setSearchParams 
 * doesn't queue functional updates the way setState does, so two 
 * hooks writing in the same tick would clobber each other.
 */

/** Wait after the last keystroke before the term settles into the URL */
export const SEARCH_DELAY = 300;

/** Pass a module-level constant to `useResourceFilters`, never an inline array */
export const ALL_FILTER_KEYS = ["q", "category", "sort", "view"];

const SORTS = ["recent", "popular"];
const VIEWS = ["grid", "list"];
const DEFAULTS = { q: "", category: "", sort: "recent", view: "grid" };

/** Anything invalid in a hand-edited URL falls back to its default */
const parse = {
  q: (value) => value.trim(),
  category: (value) => (CATEGORY_NAMES.includes(value) ? value : ""),
  sort: (value) => (SORTS.includes(value) ? value : DEFAULTS.sort),
  view: (value) => (VIEWS.includes(value) ? value : DEFAULTS.view),
};

/**
 * Filter state kept in the URL: ?q=&category=&sort=&view=
 *
 * Only the `keys` a page supports are read or written, so
 * /overview/favorites?category=LLM can't filter invisibly.
 *
 * The search box is local state so typing stays instant. Filtering uses
 * the live `searchTerm`, but the URL (and analytics) follow the debounced
 * value, which also keeps us far from Safari's replaceState rate limit.
 */
const useResourceFilters = (keys = ALL_FILTER_KEYS) => {
  const [params, setParams] = useSearchParams();

  const read = (key) => (keys.includes(key) ? parse[key](params.get(key) ?? "") : DEFAULTS[key]);

  const urlSearch = read("q");
  const category = read("category") || null;
  const sort = read("sort");
  const view = read("view");

  const [searchTerm, setSearchTerm] = useState(urlSearch);
  const [debouncedTerm, setDebouncedTerm] = useDebouncedValue(searchTerm, SEARCH_DELAY);

  /**
   * The URL changed from outside (a sidebar link, a pasted URL): pull the box
   * along. Adjusting state during render avoids an effect and a flash.
   */
  const [seenUrlSearch, setSeenUrlSearch] = useState(urlSearch);
  if (urlSearch !== seenUrlSearch) {
    setSeenUrlSearch(urlSearch);
    if (urlSearch !== debouncedTerm.trim()) {
      setSearchTerm(urlSearch);
      setDebouncedTerm(urlSearch);
    }
  }

  /** One write for any combination of keys, always `replace` so Back isn't polluted */
  const write = useCallback(
    (patch) => {
      setParams(
        (previous) => {
          const next = new URLSearchParams(previous);
          for (const [key, value] of Object.entries(patch)) {
            if (!keys.includes(key)) continue;
            if (!value || value === DEFAULTS[key]) next.delete(key);
            else next.set(key, value);
          }
          return next;
        },
        { replace: true },
      );
    },
    [keys, setParams],
  );

  /** Settled search → URL */
  const supportsSearch = keys.includes("q");
  useEffect(() => {
    const settled = debouncedTerm.trim();
    if (supportsSearch && settled !== urlSearch) write({ q: settled });
  }, [debouncedTerm, urlSearch, supportsSearch, write]);

  const clear = useCallback(() => {
    setSearchTerm("");
    setDebouncedTerm("");
    write({ q: "", category: "" });
  }, [setDebouncedTerm, write]);

  return {
    /** Live box value, for the SearchBar and for filtering */
    searchTerm,
    setSearchTerm,
    /** Debounced, trimmed term that is in the URL. Used for analytics. */
    search: debouncedTerm.trim(),
    category,
    sort,
    view,
    setCategory: useCallback((value) => write({ category: value ?? "" }), [write]),
    setSort: useCallback((value) => write({ sort: value }), [write]),
    setView: useCallback((value) => write({ view: value }), [write]),
    isFiltered: Boolean(searchTerm.trim()) || category !== null,
    /** Resets search and category in one URL write. Sort and view are preferences. */
    clear,
  };
};

export default useResourceFilters;
