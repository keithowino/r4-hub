import { useEffect, useRef } from "react";
import { trackSearch } from "@/lib/services/index.js";

/** Pause after the term settles before it counts as a real search */
export const TRACK_DELAY = 700;
export const MIN_TRACKED_LENGTH = 3;

/**
 * Sends each settled search to analytics once.
 *
 * @param {string}  search        Debounced, trimmed term (the one in the URL)
 * @param {string}  searchTerm    Live box value, to detect "still typing"
 * @param {boolean} enabled       False while the list is loading or failed
 * @param {number}  resultsCount  Matches for the term
 *
 * Starting at the URL's term means a refresh or shared link doesn't log a
 * search nobody typed.
 */
const useSearchTracking = ({ search, searchTerm, enabled, resultsCount }) => {
  const lastTracked = useRef(search.toLowerCase());

  useEffect(() => {
    const term = search.toLowerCase();

    if (term.length < MIN_TRACKED_LENGTH) {
      /** Lets the same term count again after the box is cleared */
      lastTracked.current = "";
      return;
    }

    /** Still typing, list not usable, or already tracked */
    if (searchTerm.trim() !== search || !enabled || term === lastTracked.current) return;

    const timer = setTimeout(() => {
      trackSearch(search, resultsCount);
      lastTracked.current = term;
    }, TRACK_DELAY);

    return () => clearTimeout(timer);
  }, [search, searchTerm, enabled, resultsCount]);
};

export default useSearchTracking;
