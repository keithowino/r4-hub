import { getCategory } from "@/platform/config/categories.js";

export const countBy = (items, getKey) => {
  const counts = new Map();
  for (const item of items) {
    const key = getKey(item);
    counts.set(key, (counts.get(key) ?? 0) + 1);
  }
  return counts;
};

/** `{ LLM: 2, Other: 1 }`. Missing or unknown categories count as "Other". */
export const countByCategory = (resources) =>
  Object.fromEntries(countBy(resources, (resource) => getCategory(resource.category).name));

/**
 * Pure functions over the cached list. They never mutate their input, and
 * they return the same array when nothing needs filtering, so `useMemo`
 * downstream stays cheap.
 */

const byRecent = (a, b) => (Date.parse(b.createdAt) || 0) - (Date.parse(a.createdAt) || 0);

const byPopular = (a, b) => (b.visitCount || 0) - (a.visitCount || 0) || byRecent(a, b);

const matches = (resource, needle) =>
  [
    resource.title,
    resource.url,
    resource.notes,
    resource.category,
    resource.subcategory,
    ...(resource.tags ?? []),
  ].some((value) => typeof value === "string" && value.toLowerCase().includes(needle));

export const searchResources = (resources, term = "") => {
  const needle = term.trim().toLowerCase();
  return needle ? resources.filter((resource) => matches(resource, needle)) : resources;
};

export const selectFavorites = (resources) => resources.filter((resource) => resource.favorite);

export const selectByCategory = (resources, category) =>
  category ? resources.filter((resource) => resource.category === category) : resources;

export const sortResources = (resources, sortBy = "recent") =>
  [...resources].sort(sortBy === "popular" ? byPopular : byRecent);

/** Favorites ranked by visits. Independent of any grid filter. */
export const selectQuickAccess = (resources, limit = 5) =>
  sortResources(selectFavorites(resources), "popular").slice(0, limit);

export const selectStats = (resources) => {
  // const byCategory = {};
  const byCategory = countByCategory(resources);
  const tags = new Set();
  let favorites = 0;
  let totalVisits = 0;

  for (const resource of resources) {
    // const category = resource.category || "Other";
    // byCategory[category] = (byCategory[category] ?? 0) + 1;
    resource.tags?.forEach((tag) => tags.add(tag));
    if (resource.favorite) favorites += 1;
    totalVisits += resource.visitCount || 0;
  }

  return {
    total: resources.length,
    favorites,
    /** Distinct categories in use (a number, which is what RightPanel renders) */
    categories: Object.keys(byCategory).length,
    /** `{ LLM: 2, Database: 5 }`, for anything that needs the breakdown */
    byCategory,
    tags: tags.size,
    totalVisits,
  };
};
