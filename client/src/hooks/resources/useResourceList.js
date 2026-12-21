import { useQuery } from "@tanstack/react-query";
import { resourceService } from "@/modules/resources/index.js";
import { resourceKeys } from "./resourceKeys.js";

/** Stable reference, so `data ?? []` never creates a new array per render */
const NO_RESOURCES = [];

/**
 * The single source of truth for the user's resources.
 *
 * No `retry` option here on purpose: the global policy applies (no retry
 * on 4xx, one retry otherwise). A 5-minute staleTime means navigating
 * between pages is instant, and a tab left open refetches on focus.
 */
const useResourceList = () => {
  const query = useQuery({
    queryKey: resourceKeys.list(),
    queryFn: () => resourceService.getResources(),
    staleTime: 5 * 60 * 1000,
  });

  return {
    resources: query.data ?? NO_RESOURCES,
    isLoading: query.isLoading,
    isFetching: query.isFetching,
    isError: query.isError,
    error: query.error,
    refetch: query.refetch,
  };
};

export default useResourceList;
