import React from "react";
import ResourceCard from "./ResourceCard";
import { SkeletonResourceCard } from "@/components/custom/layout";
import { FeatureGrid } from "@/components/ui/custom/layouts";
import { Button } from "@/components/ui/button";
import { useCommon } from "@/platform";
import { EmptyState } from "@/components/custom/layout/empty/EmptyState";
import { Bookmark, Plus, SearchX } from "lucide-react";

const ResourceGrid = ({
    resources = [],
    onFavorite,
    onDelete,
    onVisit,
    viewMode = "grid",
    isLoading = false,
    isFiltered = false,
    onClearFilters,
}) => {
    const { setIsAddResModalOpen } = useCommon();

    if (isLoading) {
        return (
            <FeatureGrid columns="auto" view={viewMode} aria-busy="true">
                {Array.from({ length: 6 }, (_, i) => (
                    <SkeletonResourceCard
                        key={`skeleton-${i}`}
                        view={viewMode}
                    />
                ))}
            </FeatureGrid>
        );
    }

    if (resources.length === 0) {
        const addButton = (
            <Button type="button" onClick={() => setIsAddResModalOpen(true)}>
                <Plus aria-hidden="true" />
                Add resource
            </Button>
        );

        return isFiltered ? (
            <EmptyState
                icon={SearchX}
                title="No matching resources"
                description="Try a different search term or category."
            >
                {onClearFilters && (
                    <Button
                        type="button"
                        variant="outline"
                        onClick={onClearFilters}
                    >
                        Clear filters
                    </Button>
                )}
                {addButton}
            </EmptyState>
        ) : (
            <EmptyState
                icon={Bookmark}
                title="Your library is empty"
                description="Save your first tool, doc or link to see it here."
            >
                {addButton}
            </EmptyState>
        );
    }

    return (
        <FeatureGrid columns="auto" view={viewMode}>
            {resources.map((resource) => (
                <ResourceCard
                    key={resource.id}
                    resource={resource}
                    onFavorite={onFavorite}
                    onDelete={onDelete}
                    onVisit={onVisit}
                    viewMode={viewMode}
                />
            ))}
        </FeatureGrid>
    );
};

export default ResourceGrid;
