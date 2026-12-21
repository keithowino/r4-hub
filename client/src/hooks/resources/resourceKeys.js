/**
 * One list query holds the user's whole collection. Favorites, category,
 * search, stats and Quick Access are all derived from it with selectors.
 */
export const resourceKeys = {
  all: ["resources"],
  list: () => [...resourceKeys.all, "list"],
};
