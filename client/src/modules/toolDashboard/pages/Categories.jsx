import { Tags } from "lucide-react";
import { CategoryFilter, ResourceGrid, ResourcePage } from "../components/index.js";
import { useResourceBrowser } from "@/hooks/resources/index.js";

/** Category is the only filter this page supports */
const FILTER_KEYS = ["category"];

const HEADER = {
  icon: Tags,
  theme: "purple",
  label: "Categories",
  description: "Browse resources by category",
};

const Categories = () => {
  const { gridProps, category, setCategory } =
    useResourceBrowser({
      keys: FILTER_KEYS,
    });

  return (
    <ResourcePage
      title="Categories"
      description="Browse and organize your developer resources by category. From AI Tools to Databases, find what you need instantly."
      header={HEADER} 
    >
      <CategoryFilter className="mb-6 gap-2" value={category} onChange={setCategory} />

      <ResourceGrid {...gridProps} />
    </ResourcePage>
  );
};

export default Categories;
