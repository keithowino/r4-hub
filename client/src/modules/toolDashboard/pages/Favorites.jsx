import { MetaDataInsert } from "@/platform/index.js";
import { Star } from "lucide-react";
import { PageHeader, ResourceGrid } from "../components/index.js";
import SearchBar from "@/components/ui/custom/SearchBar";
import { useOutletContext } from "react-router-dom";
import { useResourceActions, useResourceBrowser } from "@/hooks/resources/index.js";

/** Search is the only filter this page supports */
const FILTER_KEYS = ["q"];

const Favorites = () => {
  const { onEditResource } = useOutletContext();

  const { toggleFavorite, deleteResource, incrementVisit } = useResourceActions();

  const {
    resources,
    isLoading,
    loadFailed,
    refetch,
    searchTerm,
    setSearchTerm,
    isFiltered,
    clear,
  } = useResourceBrowser({ keys: FILTER_KEYS, favoritesOnly: true });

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
          isError={loadFailed}
          onRetry={refetch}
          isFiltered={isFiltered}
          onClearFilters={clear}
        />
      </div>
    </>
  );
};

export default Favorites;
