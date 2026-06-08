import { describe, expect, it } from "vitest";
import { readFileSync } from "node:fs";

describe("mobile layout", () => {
  it("keeps the board playable at 360px width", () => {
    const css = readFileSync("src/styles.css", "utf8");
    expect(css).toContain("@media (max-width: 520px)");
    expect(css).toContain(".board");
    expect(css).toContain("width: 100%");
    expect(css).toContain("--gap: 4px");
  });

  it("stacks the HUD before the title can overlap run metrics", () => {
    const css = readFileSync("src/styles.css", "utf8");
    expect(css).toContain("@media (max-width: 820px)");
    expect(css).toContain("grid-template-columns: minmax(0, 1fr) auto");
    expect(css).toContain("grid-column: 1 / -1");
  });
});
