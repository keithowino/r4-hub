import { describe, expect, it } from "vitest";
import { ALL_FILTER_KEYS, applyPatch, readParam } from "./filterParams.js";

describe("readParam", () => {
  it("trims the search term", () => {
    expect(readParam("q", "  react ")).toBe("react");
  });

  it("keeps a valid category and drops an unknown one", () => {
    expect(readParam("category", "Database")).toBe("Database");
    expect(readParam("category", "Nonsense")).toBe("");
  });

  it("falls back to defaults for bad sort, view or missing values", () => {
    expect(readParam("sort", "random")).toBe("recent");
    expect(readParam("view", "table")).toBe("grid");
    expect(readParam("q", null)).toBe("");
  });
});

describe("applyPatch", () => {
  it("sets a value and keeps unrelated params", () => {
    const next = applyPatch(new URLSearchParams("utm=x"), { category: "Cloud" }, ALL_FILTER_KEYS);
    expect(next.get("category")).toBe("Cloud");
    expect(next.get("utm")).toBe("x");
  });

  it("removes empty and default values so URLs stay clean", () => {
    const start = new URLSearchParams("q=react&sort=popular&view=list");
    const next = applyPatch(start, { q: "", sort: "recent", view: "grid" }, ALL_FILTER_KEYS);
    expect(next.toString()).toBe("");
  });

  it("ignores keys the page doesn't support", () => {
    const next = applyPatch(new URLSearchParams(), { q: "react", category: "Cloud" }, ["category"]);
    expect(next.has("q")).toBe(false);
    expect(next.get("category")).toBe("Cloud");
  });

  it("does not mutate the previous params", () => {
    const start = new URLSearchParams("q=react");
    applyPatch(start, { q: "" }, ALL_FILTER_KEYS);
    expect(start.get("q")).toBe("react");
  });
});
