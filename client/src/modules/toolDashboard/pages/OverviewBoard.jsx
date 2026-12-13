import { useEffect, useRef, useState } from "react";
import useResources from "@/hooks/useResources";
// import ResourceFilters from "../components/dashboard/ResourceFilters";
// import ResourceGrid from "../components/dashboard/ResourceGrid";
// import AddResourceModal from "../components/common/modals/AddResourceModal";
import { MetaDataInsert, useIdentity } from "@/platform/index.js";
import { displayName } from "@/lib/utils";
import { trackSearch } from "@/lib/services/index.js";
import SearchBar from "@/components/ui/custom/SearchBar";
import { QuickAccess, ResourceFilters, ResourceGrid } from "../components/index.js";

/** Wait after the last keystroke before searching */
const SEARCH_DELAY = 300;
/** Extra wait for results to stay unchanged before tracking */
const TRACK_DELAY = 700;
const MIN_TRACKED_LENGTH = 3;

const matchesSearch = (resource, term) =>
    [
        resource.title,
        resource.url,
        resource.notes,
        resource.category,
        ...(resource.tags ?? []),
    ].some((value) => value?.toLowerCase().includes(term));

const OverviewBoard = () => {
    const { user } = useIdentity();
    const [searchTerm, setSearchTerm] = useState("");
    const [selectedFilter, setSelectedFilter] = useState("All");
    const [viewMode, setViewMode] = useState("grid");
    const [sortBy, setSortBy] = useState("recent");
    // const [isModalOpen, setIsModalOpen] = useState(false);
    const [debouncedSearch, setDebouncedSearch] = useState("");

    /** Remembers the last term sent to analytics */
    const lastTrackedTerm = useRef("");

    const {
        resources = [],
        isLoading,
        toggleFavorite,
        deleteResource,
        incrementVisit,
        refetch,
    } = useResources({ search: debouncedSearch });

    /** Debounce the API search */
    useEffect(() => {
        const timer = setTimeout(
            () => setDebouncedSearch(searchTerm),
            SEARCH_DELAY,
        );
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
        if (
            searchTerm !== debouncedSearch ||
            isLoading ||
            term === lastTrackedTerm.current
        ) {
            return;
        }

        const timer = setTimeout(() => {
            const resultsCount = (
                Array.isArray(resources) ? resources : []
            ).filter((resource) => matchesSearch(resource, term)).length;

            trackSearch(debouncedSearch.trim(), resultsCount);
            lastTrackedTerm.current = term;
        }, TRACK_DELAY);

        return () => clearTimeout(timer);
    }, [searchTerm, debouncedSearch, isLoading, resources]);

    /** Ensure resources is always an array before filtering */
    const safeResources = Array.isArray(resources) ? resources : [];

    /** Filter resources */
    const filteredResources = safeResources.filter((resource) => {
        if (selectedFilter === "All") return true;
        return resource.category === selectedFilter;
    });

    /** Sort resources */
    const sortedResources = [...filteredResources].sort((a, b) => {
        if (sortBy === "recent") {
            return new Date(b.createdAt || 0) - new Date(a.createdAt || 0);
        }
        return (b.visitCount || 0) - (a.visitCount || 0);
    });

    return (
        <>
            <MetaDataInsert
                title="Dashboard"
                description={`Manage your developer resources, favorites, and categories. Welcome back${displayName(user, "Pioneer")}!`}
                noIndex={true} /** Dashboard is private */
            />

            <div className="max-w-full">
                {/* Search */}
                <div className="mb-8">
                    <SearchBar
                        value={searchTerm}
                        onChange={setSearchTerm}
                        placeholder="Search resources, tools, docs..."
                    />
                </div>

                {/* Quick Access */}
                <QuickAccess
                    resources={sortedResources}
                    onVisit={incrementVisit}
                />

                {/* Filters */}
                <ResourceFilters
                    selectedFilter={selectedFilter}
                    onFilterChange={setSelectedFilter}
                    viewMode={viewMode}
                    onViewModeChange={setViewMode}
                    sortBy={sortBy}
                    onSortChange={setSortBy}
                />

                {/* Resource Grid */}
                <ResourceGrid
                    resources={sortedResources}
                    onFavorite={toggleFavorite}
                    onDelete={deleteResource}
                    onVisit={incrementVisit}
                    viewMode={viewMode}
                    isLoading={isLoading}
                    isFiltered={
                        Boolean(debouncedSearch) || selectedFilter !== "All"
                    }
                    onClearFilters={() => {
                        setSearchTerm("");
                        setDebouncedSearch("");
                        setSelectedFilter("All");
                    }}
                />
            </div>
        </>
    );
};

export default OverviewBoard;
