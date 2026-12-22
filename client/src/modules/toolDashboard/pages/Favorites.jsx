import { Heart, Star } from "lucide-react";
import { ResourceGrid, ResourcePage } from "../components/index.js";
import SearchBar from "@/components/ui/custom/SearchBar";
import { useResourceBrowser } from "@/hooks/resources/index.js";

/** Search is the only filter this page supports */
const FILTER_KEYS = ["q"];

const HEADER = {
  icon: Star,
  theme: "yellow",
  label: "Favorites",
  description: "Your most important resources, always accessible",
};

const NO_FAVORITES = {
  icon: Heart,
  title: "No favorites yet",
  description: "Star resources to add them to your favorites.",
};

const Favorites = () => {
  const { gridProps, searchTerm, setSearchTerm } = useResourceBrowser({
    keys: FILTER_KEYS,
    favoritesOnly: true,
  });

  return (
    <ResourcePage
      title="Favorites"
      description="Your favorite developer resources, always accessible. Star resources to add them to your favorites."
      header={HEADER}
    >
      <div className="mb-6">
        <SearchBar value={searchTerm} onChange={setSearchTerm} placeholder="Search favorites..." />
      </div>

      <ResourceGrid {...gridProps} emptyState={NO_FAVORITES} />
    </ResourcePage>
  );
};

export default Favorites;
