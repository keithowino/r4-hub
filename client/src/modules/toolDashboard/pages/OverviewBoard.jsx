import { useMemo, useState } from "react";
import { useOutletContext } from "react-router-dom";
import { MetaDataInsert, useIdentity } from "@/platform/index.js";
import { displayName } from "@/lib/utils";
import SearchBar from "@/components/ui/custom/SearchBar";
import { QuickAccess, ResourceFilters, ResourceGrid } from "../components/index.js";
import {
  selectQuickAccess,
  useResourceActions,
  useResourceBrowser,
} from "@/hooks/resources/index.js";

const OverviewBoard = () => {
  const { onEditResource } = useOutletContext();
  const { user } = useIdentity();
  const { toggleFavorite, deleteResource, incrementVisit } = useResourceActions();

  const {
    resources,
    allResources,
    isLoading,
    loadFailed,
    refetch,
    searchTerm,
    setSearchTerm,
    category,
    setCategory,
    sort,
    setSort,
    view,
    setView,
    isFiltered,
    clear,
  } = useResourceBrowser();

  /** Independent of the grid's search, category and sort */
  const quickAccess = useMemo(() => selectQuickAccess(allResources), [allResources]);

  return (
    <>
      <MetaDataInsert
        title="Dashboard"
        description={`Manage your developer resources, favorites, and categories. Welcome back${displayName(user, "Pioneer")}!`}
        noIndex={true} /** Dashboard is private */
      />

      <div className="max-w-full">
        <div className="mb-8">
          <SearchBar
            value={searchTerm}
            onChange={setSearchTerm}
            placeholder="Search resources, tools, docs..."
          />
        </div>

        <QuickAccess resources={quickAccess} onVisit={incrementVisit} />

        <ResourceFilters
          category={category}
          onCategoryChange={setCategory}
          viewMode={view}
          onViewModeChange={setView}
          sortBy={sort}
          onSortChange={setSort}
        />
        
        <ResourceGrid
          resources={resources}
          onFavorite={toggleFavorite}
          onEdit={onEditResource}
          onDelete={deleteResource}
          onVisit={incrementVisit}
          viewMode={view}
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

export default OverviewBoard;
