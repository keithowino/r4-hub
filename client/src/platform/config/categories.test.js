import { describe, expect, it } from "vitest";
import { CATEGORIES, CATEGORY_NAMES, OVERFLOW, PINNED, getCategory } from "./categories.js";

describe("category config", () => {
  it("has unique names", () => {
    expect(new Set(CATEGORY_NAMES).size).toBe(CATEGORY_NAMES.length);
  });

  it("includes the 'Other' fallback", () => {
    expect(CATEGORY_NAMES).toContain("Other");
  });

  it("lists pinned categories before the rest", () => {
    const firstUnpinned = CATEGORIES.findIndex((category) => !category.pinned);
    expect(CATEGORIES.slice(firstUnpinned).some((category) => category.pinned)).toBe(false);
  });

  it("splits into pinned and overflow with nothing lost", () => {
    expect(PINNED.length + OVERFLOW.length).toBe(CATEGORIES.length);
  });

  it("uses literal Tailwind gradient classes and valid hex colors", () => {
    for (const { gradient, hex } of CATEGORIES) {
      expect(gradient).toMatch(/^from-[a-z]+-\d{3} to-[a-z]+-\d{3}$/);
      expect(hex).toMatch(/^#[0-9A-F]{6}$/i);
    }
  });
});

describe("getCategory", () => {
  it("returns the matching category", () => {
    expect(getCategory("Database").name).toBe("Database");
  });

  it.each([["AI Agent"], [""], [undefined], [null]])("falls back to Other for %p", (name) => {
    expect(getCategory(name).name).toBe("Other");
  });
});
