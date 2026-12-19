import { MetaDataInsert } from "@/platform/index.js";
import { Star } from "lucide-react";
import { PageHeader, ResourceGrid } from "../components";
import SearchBar from "@/components/ui/custom/SearchBar";
import { useEffect, useRef, useState } from "react";
import useResources from "@/hooks/useResources";
import { useOutletContext } from "react-router-dom";
import { trackSearch } from "@/lib/services";

/** Wait after the last keystroke before searching */
const SEARCH_DELAY = 300;
/** Extra wait for results to stay unchanged before tracking */
const TRACK_DELAY = 700;
const MIN_TRACKED_LENGTH = 3;

const matchesSearch = (resource, term) =>
  [resource.title, resource.url, resource.notes, resource.category, ...(resource.tags ?? [])].some(
    (value) => value?.toLowerCase().includes(term),
  );

const Favorites = () => {
  const { onEditResource } = useOutletContext();
  const [searchTerm, setSearchTerm] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState("");

  /** Remembers the last term sent to analytics */
  const lastTrackedTerm = useRef("");

  const { resources, isLoading, toggleFavorite, deleteResource, incrementVisit } = useResources({
    favorite: true,
    search: debouncedSearch,
  });

  /** Debounce the API search */
  useEffect(() => {
    const timer = setTimeout(() => setDebouncedSearch(searchTerm), SEARCH_DELAY);
    return () => clearTimeout(timer);
  }, [searchTerm]);

  /** Track each settled search once, after its results have loaded */
  useEffect(() => {
    const term = debouncedSearch.trim().toLowerCase();

    if (term.length < MIN_TRACKED_LENGTH) {
      /** Lets the same term count again after the box is cleared */
      lastTrackedTerm.current = "";
      return;
    }

    /** Still typing, still loading, or already tracked */
    if (searchTerm !== debouncedSearch || isLoading || term === lastTrackedTerm.current) {
      return;
    }

    const timer = setTimeout(() => {
      const resultsCount = (Array.isArray(resources) ? resources : []).filter((resource) =>
        matchesSearch(resource, term),
      ).length;

      trackSearch(debouncedSearch.trim(), resultsCount);
      lastTrackedTerm.current = term;
    }, TRACK_DELAY);

    return () => clearTimeout(timer);
  }, [searchTerm, debouncedSearch, isLoading, resources]);

  return (
    <>
      <MetaDataInsert
        title="Favorites"
        description="Your favorite developer resources, always accessible. Star resources to add them to your favorites."
        noIndex={true}
      />

      <div className="max-w-full">
        <PageHeader
          icon={Star}
          theme="yellow"
          label="Favorites"
          description="Your most important resources, always accessible"
        />

        <div className="mb-6">
          <SearchBar
            value={searchTerm}
            onChange={setSearchTerm}
            placeholder="Search favorites..."
          />
        </div>

        <ResourceGrid
          caller="MY_FAVORITES"
          resources={resources}
          onFavorite={toggleFavorite}
          onEdit={onEditResource}
          onDelete={deleteResource}
          onVisit={incrementVisit}
          isLoading={isLoading}
        />
      </div>
    </>
  );
};

export default Favorites;
