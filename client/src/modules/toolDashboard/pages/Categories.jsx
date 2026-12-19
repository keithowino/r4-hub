import useResources from "@/hooks/useResources";
import { MetaDataInsert } from "@/platform";
import { Tags } from "lucide-react";
import { useState } from "react";
import { CategoryFilter, PageHeader, ResourceGrid } from "../components";
import { useOutletContext } from "react-router-dom";

const Categories = () => {
  const { onEditResource } = useOutletContext();
  const [selectedCategory, setSelectedCategory] = useState(null);
  const { resources, isLoading, toggleFavorite, deleteResource, incrementVisit } = useResources({
    category: selectedCategory,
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

        <CategoryFilter
          className="mb-6 gap-2"
          value={selectedCategory}
          onChange={setSelectedCategory}
        />

        {/* Resources */}
        <ResourceGrid
          caller="AVAILABLE_CATEGORIES"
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

export default Categories;
