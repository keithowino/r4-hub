import { describe, expect, it } from "vitest";
import {
  countByCategory,
  searchResources,
  selectByCategory,
  selectQuickAccess,
  selectStats,
  sortResources,
} from "./resourceSelectors.js";

const make = (overrides) => ({
  id: String(Math.random()),
  title: "Untitled",
  url: "https://example.com",
  category: "Other",
  tags: [],
  favorite: false,
  visitCount: 0,
  createdAt: "2026-01-01T00:00:00.000Z",
  ...overrides,
});

const list = [
  make({
    id: "a",
    title: "TanStack Query",
    category: "Frontend",
    tags: ["Cache"],
    visitCount: 5,
    favorite: true,
    createdAt: "2026-03-01T00:00:00.000Z",
  }),
  make({
    id: "b",
    title: "MongoDB Atlas",
    category: "Database",
    subcategory: "Hosted",
    visitCount: 9,
    favorite: true,
    createdAt: "2026-02-01T00:00:00.000Z",
  }),
  make({
    id: "c",
    title: "Vercel",
    category: "Hosting",
    tags: ["Deploy", "Cache"],
    visitCount: 9,
    createdAt: "2026-04-01T00:00:00.000Z",
  }),
  make({ id: "d", title: "Legacy thing", category: "AI Agent", visitCount: 1 }),
];

describe("searchResources", () => {
  it("matches title, tags and subcategory, ignoring case", () => {
    expect(searchResources(list, "tanstack").map((r) => r.id)).toEqual(["a"]);
    expect(searchResources(list, "DEPLOY").map((r) => r.id)).toEqual(["c"]);
    expect(searchResources(list, "hosted").map((r) => r.id)).toEqual(["b"]);
  });

  it("trims the term", () => {
    expect(searchResources(list, "  vercel  ").map((r) => r.id)).toEqual(["c"]);
  });

  it("returns the same array for an empty term", () => {
    expect(searchResources(list, "")).toBe(list);
    expect(searchResources(list, "   ")).toBe(list);
  });
});

describe("selectByCategory", () => {
  it("returns the same array when no category is selected", () => {
    expect(selectByCategory(list, null)).toBe(list);
  });

  it("filters by category", () => {
    expect(selectByCategory(list, "Database").map((r) => r.id)).toEqual(["b"]);
  });

  it("treats unknown legacy categories as Other, like the sidebar does", () => {
    expect(selectByCategory(list, "Other").map((r) => r.id)).toEqual(["d"]);
  });
});

describe("sortResources", () => {
  it("sorts by newest first and does not mutate the input", () => {
    const snapshot = list.map((r) => r.id);
    expect(sortResources(list, "recent").map((r) => r.id)).toEqual(["c", "a", "b", "d"]);
    expect(list.map((r) => r.id)).toEqual(snapshot);
  });

  it("sorts by visits and breaks ties by newest", () => {
    expect(sortResources(list, "popular").map((r) => r.id)).toEqual(["c", "b", "a", "d"]);
  });

  it("tolerates missing or invalid dates", () => {
    const messy = [make({ id: "x", createdAt: undefined }), make({ id: "y", createdAt: "nope" })];
    expect(() => sortResources(messy, "recent")).not.toThrow();
  });
});

describe("selectQuickAccess", () => {
  it("returns only favorites, most visited first, up to the limit", () => {
    expect(selectQuickAccess(list).map((r) => r.id)).toEqual(["b", "a"]);
    expect(selectQuickAccess(list, 1).map((r) => r.id)).toEqual(["b"]);
  });
});

describe("countByCategory and selectStats", () => {
  it("counts unknown categories under Other", () => {
    expect(countByCategory(list)).toEqual({ Frontend: 1, Database: 1, Hosting: 1, Other: 1 });
  });

  it("derives stats with categories as a number", () => {
    expect(selectStats(list)).toMatchObject({
      total: 4,
      favorites: 2,
      categories: 4,
      tags: 7,
      totalVisits: 24,
    });
  });

  it("handles an empty list", () => {
    expect(selectStats([])).toMatchObject({ total: 0, categories: 0, tags: 0, totalVisits: 0 });
  });
});
