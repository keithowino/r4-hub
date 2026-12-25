import { CATEGORY_NAMES } from "@/platform/config/categories.js";

export const ALL_FILTER_KEYS = ["q", "category", "sort", "view"];
export const SORTS = ["recent", "popular"];
export const VIEWS = ["grid", "list"];
export const DEFAULTS = { q: "", category: "", sort: "recent", view: "grid" };

/** Anything invalid in a hand-edited URL falls back to its default */
const parsers = {
  q: (value) => value.trim(),
  category: (value) => (CATEGORY_NAMES.includes(value) ? value : ""),
  sort: (value) => (SORTS.includes(value) ? value : DEFAULTS.sort),
  view: (value) => (VIEWS.includes(value) ? value : DEFAULTS.view),
};

export const readParam = (key, raw) => parsers[key](raw ?? "");

/**
 * Returns a new URLSearchParams with `patch` applied. Unsupported keys are
 * ignored, and empty or default values are removed so URLs stay clean.
 */
export const applyPatch = (previous, patch, keys) => {
  const next = new URLSearchParams(previous);
  for (const [key, value] of Object.entries(patch)) {
    if (!keys.includes(key)) continue;
    if (!value || value === DEFAULTS[key]) next.delete(key);
    else next.set(key, value);
  }
  return next;
};
