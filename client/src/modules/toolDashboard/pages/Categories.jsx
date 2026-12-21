import { MetaDataInsert } from "@/platform";
import { Tags } from "lucide-react";
import { CategoryFilter, PageHeader, ResourceGrid } from "../components";
import { useOutletContext } from "react-router-dom";
import { useResourceActions, useResourceBrowser } from "@/hooks/resources/index.js";

/** Category is the only filter this page supports */
const FILTER_KEYS = ["category"];

const Categories = () => {
  const { onEditResource } = useOutletContext();

  const { toggleFavorite, deleteResource, incrementVisit } = useResourceActions();

  const { resources, isLoading, loadFailed, refetch, category, setCategory } = useResourceBrowser({
    keys: FILTER_KEYS,
  });

  return (
    <>
      <MetaDataInsert
        title="Categories"
        description="Browse and organize your developer resources by category. From AI Tools to Databases, find what you need instantly."
        noIndex={true}
      />

      <div className="max-w-full">
        <PageHeader
          icon={Tags}
          theme="purple"
          label="Categories"
          description="Browse resources by category"
        />

        <CategoryFilter className="mb-6 gap-2" value={category} onChange={setCategory} />

        <ResourceGrid
          caller="AVAILABLE_CATEGORIES"
          resources={resources}
          onFavorite={toggleFavorite}
          onEdit={onEditResource}
          onDelete={deleteResource}
          onVisit={incrementVisit}
          isLoading={isLoading}
          isError={loadFailed}
          onRetry={refetch}
        />
      </div>
    </>
  );
};

export default Categories;
