import { useMemo } from "react";
import useResourceFilters from "./useResourceFilters.js";
import useResourceList from "./useResourceList.js";
import {
  searchResources,
  selectByCategory,
  selectFavorites,
  sortResources,
} from "./resourceSelectors.js";
import { ALL_FILTER_KEYS } from "./filterParams.js";
import useSearchTracking from "./useSearchTracking.js";

/** The page-level hook */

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

  /** The count is search matches within the page's scope, before the category filter */
  useSearchTracking({
    search,
    searchTerm,
    enabled: !list.isLoading && !list.isError,
    resultsCount: searched.length,
  });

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
};;

export default useResourceBrowser;
