import { describe, expect, it } from "vitest";
import { slugify, parseSizes } from "./catalogUtils";

describe("slugify", () => {
  it("lowercases and hyphenates spaces", () => {
    expect(slugify("Classic Leather Oxford")).toBe("classic-leather-oxford");
  });

  it("strips punctuation and collapses repeated separators", () => {
    expect(slugify("Men's  Chelsea -- Boot!")).toBe("men-s-chelsea-boot");
  });

  it("trims leading and trailing hyphens", () => {
    expect(slugify("  -Sandals-  ")).toBe("sandals");
  });

  it("returns an empty string for input with no alphanumeric characters", () => {
    expect(slugify("***")).toBe("");
  });
});

describe("parseSizes", () => {
  it("parses one size,stock pair per line", () => {
    expect(parseSizes("UK 8,10\nUK 9,5")).toEqual([
      { size: "UK 8", stock_quantity: 10 },
      { size: "UK 9", stock_quantity: 5 },
    ]);
  });

  it("skips blank lines", () => {
    expect(parseSizes("UK 8,10\n\n\nUK 9,5\n")).toEqual([
      { size: "UK 8", stock_quantity: 10 },
      { size: "UK 9", stock_quantity: 5 },
    ]);
  });

  it("trims whitespace around size and stock values", () => {
    expect(parseSizes("  UK 10 ,  7  ")).toEqual([{ size: "UK 10", stock_quantity: 7 }]);
  });

  it("defaults stock to 0 when missing or non-numeric", () => {
    expect(parseSizes("UK 8\nUK 9,abc")).toEqual([
      { size: "UK 8", stock_quantity: 0 },
      { size: "UK 9", stock_quantity: 0 },
    ]);
  });

  it("returns an empty array for blank input", () => {
    expect(parseSizes("")).toEqual([]);
  });
});
