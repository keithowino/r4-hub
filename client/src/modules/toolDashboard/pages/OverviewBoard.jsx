import { useMemo, useState } from "react";
import { useIdentity } from "@/platform/index.js";
import { displayName } from "@/lib/utils";
import SearchBar from "@/components/ui/custom/SearchBar";
import { QuickAccess, ResourceFilters, ResourceGrid, ResourcePage } from "../components/index.js";
import { selectQuickAccess, useResourceBrowser } from "@/hooks/resources/index.js";

const OverviewBoard = () => {
  const { user } = useIdentity();

  const {
    gridProps,
    allResources,
    searchTerm,
    setSearchTerm,
    category,
    setCategory,
    sort,
    setSort,
    view,
    setView,
  } = useResourceBrowser();

  /** Independent of the grid's search, category and sort */
  const quickAccess = useMemo(() => selectQuickAccess(allResources), [allResources]);

  return (
    <ResourcePage
      title="Dashboard"
      description={`Manage your developer resources, favorites, and categories. Welcome back${displayName(user, "Pioneer")}!`}
    >
      <div className="mb-8">
        <SearchBar
          value={searchTerm}
          onChange={setSearchTerm}
          placeholder="Search resources, tools, docs..."
        />
      </div>

      <QuickAccess resources={quickAccess} />

      <ResourceFilters
        category={category}
        onCategoryChange={setCategory}
        viewMode={view}
        onViewModeChange={setView}
        sortBy={sort}
        onSortChange={setSort}
      />

      <ResourceGrid {...gridProps} viewMode={view} />
    </ResourcePage>
  );
};

export default OverviewBoard;
