import { useEffect, useMemo, useRef } from "react";
import { trackSearch } from "@/lib/services/index.js";
import useResourceFilters, { ALL_FILTER_KEYS } from "./useResourceFilters.js";
import useResourceList from "./useResourceList.js";
import {
  searchResources,
  selectByCategory,
  selectFavorites,
  sortResources,
} from "./resourceSelectors.js";

/** The page-level hook */

/** Pause after the term settles before it counts as a real search */
export const TRACK_DELAY = 700;
export const MIN_TRACKED_LENGTH = 3;

/**
 * What a resource page needs: the shared list, URL-backed filters, the
 * derived visible list, and search analytics.
 *
 * @param {string[]} keys  Which filters the page supports (module-level constant)
 * @param {boolean} favoritesOnly  Restrict the page to favorites
 */
const useResourceBrowser = ({ keys = ALL_FILTER_KEYS, favoritesOnly = false } = {}) => {
  const list = useResourceList();
  const filters = useResourceFilters(keys);
  const { searchTerm, search, category, sort } = filters;

  const scoped = useMemo(
    () => (favoritesOnly ? selectFavorites(list.resources) : list.resources),
    [list.resources, favoritesOnly],
  );
  const searched = useMemo(() => searchResources(scoped, searchTerm), [scoped, searchTerm]);
  const resources = useMemo(
    () => sortResources(selectByCategory(searched, category), sort),
    [searched, category, sort],
  );

  /**
   * Search analytics. The count is search matches within the page's scope,
   * before the category filter, as before. Starting `lastTracked` at the URL's
   * term means a refresh or shared link doesn't log a search nobody typed.
   */
  const lastTracked = useRef(search.toLowerCase());
  const resultsCount = searched.length;
  const canTrack = !list.isLoading && !list.isError;

  useEffect(() => {
    const term = search.toLowerCase();

    if (term.length < MIN_TRACKED_LENGTH) {
      /** Lets the same term count again after the box is cleared */
      lastTracked.current = "";
      return;
    }

    /** Still typing, list not usable, or already tracked */
    if (searchTerm.trim() !== search || !canTrack || term === lastTracked.current) return;

    const timer = setTimeout(() => {
      trackSearch(search, resultsCount);
      lastTracked.current = term;
    }, TRACK_DELAY);

    return () => clearTimeout(timer);
  }, [search, searchTerm, canTrack, resultsCount]);

  const loadFailed = list.isError && list.resources.length === 0;

  return {
    ...filters,
    /** Filtered and sorted, ready for the grid */
    resources,
    /** The whole collection, for Quick Access and similar */
    allResources: list.resources,
    isLoading: list.isLoading,
    /** True only when nothing could be loaded, so the grid can offer a retry */
    loadFailed,
    refetch: list.refetch,
    /** Spread into the grid: `<ResourceGrid {...gridProps} />` */
    gridProps: {
      resources,
      isLoading: list.isLoading,
      isError: loadFailed,
      onRetry: list.refetch,
      isFiltered: filters.isFiltered,
      onClearFilters: filters.clear,
    },
  };
};

export default useResourceBrowser;
