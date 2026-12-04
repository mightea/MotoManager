import { describe, expect, it } from "vitest";
import { pageReads } from "~/utils/prefetch";

describe("pageReads", () => {
  it("lists the bike's reads for a bike page", () => {
    expect(pageReads("/motorcycle/bmw-r-80-gs-pd/6")).toContain("/motorcycles/6");
  });

  it("ignores query and hash", () => {
    expect(pageReads("/parts?q=filter#top")).toContain("/parts");
  });

  it("knows the garage", () => {
    expect(pageReads("/")).toContain("/home");
  });

  it("returns nothing for pages without an entry", () => {
    expect(pageReads("/motorcycle/bmw-r-80-gs-pd/6/documents")).toEqual([]);
    expect(pageReads("/settings")).toEqual([]);
  });
});
