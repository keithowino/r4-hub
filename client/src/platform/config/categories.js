/**
 * !Important;
 * 
 * To help gauge whether, if or how much i can edit this file from 
 * what it is, read through the following files to monitor how they
 * adopted it:
 *
 *  - `\client\src\modules\toolDashboard\components\overview\CategoryFilter.jsx`
 *  - Probably there could be more critical spots, check.
 */

/**
 * ----------------------------------------------------------------
 * Single source of truth for resource categories.
 * ----------------------------------------------------------------
 *
 * - Array order is display order (pinned entries come first).
 * - `pinned` entries render as pills; the rest go under "More".
 * - Gradients are full literal class strings so Tailwind can detect them.
 *   Never build them dynamically (`from-${x}-500`).
 * - `hex` is for inline styles only (tinted pill backgrounds, SVG fills).
 *
 * ----------------------------------------------------------------
 * Decisions baked into the values:
 * ----------------------------------------------------------------
 *
 * Hex values: every hex matches its gradient family. The old Categories.jsx
 * hexes disagreed with the gradients, for example Learning was purple while
 * its dot was teal.
 *
 * Database color: "Databases" (the typo) is now "Database", so it finally
 * gets a color.
 *
 * AI Agent: it had a color in categoryColors but wasn't in categories,
 * so users could never select it. I dropped it. If existing records contain
 * it, add one line to the array. Otherwise it falls back to "Other" for color.
 *
 * Order: pinned categories now come first, so any dropdown that iterates
 * CATEGORY_NAMES (such as the modal's select) will show them in that order.
 *
 */
export const CATEGORIES = [
  { name: "AI Tools", gradient: "from-purple-500 to-pink-500", hex: "#8B5CF6", pinned: true },
  { name: "Dev Platforms", gradient: "from-blue-500 to-purple-500", hex: "#3B82F6", pinned: true },
  { name: "Database", gradient: "from-red-500 to-orange-500", hex: "#EF4444", pinned: true },
  { name: "Cloud", gradient: "from-sky-500 to-indigo-500", hex: "#38BDF8", pinned: true },
  { name: "Code Tools", gradient: "from-orange-500 to-red-500", hex: "#F59E0B", pinned: true },
  { name: "LLM", gradient: "from-violet-500 to-purple-500", hex: "#7C3AED" },
  { name: "Backend", gradient: "from-green-500 to-emerald-500", hex: "#22C55E" },
  { name: "Hosting", gradient: "from-blue-500 to-cyan-500", hex: "#06B6D4" },
  { name: "Frontend", gradient: "from-yellow-500 to-orange-500", hex: "#EAB308" },
  { name: "Learning", gradient: "from-teal-500 to-cyan-500", hex: "#14B8A6" },
  { name: "Productivity", gradient: "from-emerald-500 to-teal-500", hex: "#10B981" },
  { name: "Other", gradient: "from-gray-500 to-gray-600", hex: "#6B7280" },
];

const FALLBACK = "Other";
const byName = new Map(CATEGORIES.map((category) => [category.name, category]));

/** Unknown or legacy category names resolve to "Other" instead of crashing */
export const getCategory = (name) => byName.get(name) ?? byName.get(FALLBACK);

export const CATEGORY_NAMES = CATEGORIES.map((category) => category.name);
export const PINNED = CATEGORIES.filter((category) => category.pinned);
export const OVERFLOW = CATEGORIES.filter((category) => !category.pinned);
