import { describe, expect, it } from "vitest";
import { buildHref } from "./Pagination";

describe("buildHref", () => {
  it("omits the page param entirely for page 1", () => {
    expect(buildHref("/shop", new URLSearchParams(), 1)).toBe("/shop");
  });

  it("adds a page param for page 2+", () => {
    expect(buildHref("/shop", new URLSearchParams(), 3)).toBe("/shop?page=3");
  });

  it("preserves existing query params alongside page", () => {
    const params = new URLSearchParams({ q: "oxford" });
    expect(buildHref("/shop", params, 2)).toBe("/shop?q=oxford&page=2");
  });

  it("does not mutate the params instance passed in", () => {
    const params = new URLSearchParams({ q: "oxford" });
    buildHref("/shop", params, 2);
    expect(params.has("page")).toBe(false);
  });
});
