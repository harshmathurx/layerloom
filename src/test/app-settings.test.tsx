import { fireEvent, render, screen } from "@testing-library/react";
import { beforeEach, describe, expect, it } from "vitest";
import App from "../App";

function storageMock(): Storage {
  let values: Record<string, string> = {};
  return {
    get length() {
      return Object.keys(values).length;
    },
    clear: () => {
      values = {};
    },
    getItem: (key: string) => values[key] ?? null,
    key: (index: number) => Object.keys(values)[index] ?? null,
    removeItem: (key: string) => {
      delete values[key];
    },
    setItem: (key: string, value: string) => {
      values[key] = value;
    }
  };
}

function mockCompactViewport(matches: boolean) {
  Object.defineProperty(window, "matchMedia", {
    configurable: true,
    value: (query: string) => ({
      matches,
      media: query,
      onchange: null,
      addEventListener: () => undefined,
      removeEventListener: () => undefined,
      addListener: () => undefined,
      removeListener: () => undefined,
      dispatchEvent: () => false
    })
  });
}

describe("app settings", () => {
  beforeEach(() => {
    Object.defineProperty(globalThis, "localStorage", {
      configurable: true,
      value: storageMock()
    });
    mockCompactViewport(false);
  });

  it("does not show hint borders before a tile is selected", () => {
    render(<App />);

    expect(document.querySelectorAll(".tile-hint")).toHaveLength(0);
    expect(screen.getByLabelText("Run identity").textContent).toContain("Thread");
    expect(screen.getByLabelText("Run identity").textContent).toContain("Score");
    expect(screen.getByText("Trace the shared marks. Lift the board clean.")).toBeTruthy();
    expect(screen.getByRole("main").className).toContain("mode-easy");
    expect(screen.getByRole("button", { name: "Show controls" })).toBeTruthy();
    expect(screen.getByRole("button", { name: "Request hint" })).toHaveProperty("disabled", true);
    expect(screen.queryByText("Bridge tile: bonus connector")).toBeNull();
    expect(screen.queryByText("Board cleared: 0%")).toBeNull();
  });

  it("does not reset the active puzzle when colorblind cues are toggled", () => {
    render(<App />);

    const firstTile = screen.getAllByRole("button", { name: /^Tile / })[0];
    fireEvent.click(firstTile);
    expect(screen.getByRole("status").textContent).toContain("Thread caught");

    fireEvent.click(screen.getByRole("button", { name: "Show controls" }));
    fireEvent.click(screen.getByLabelText("Colorblind cues"));
    expect(screen.getByRole("status").textContent).toContain("Thread caught");
  });

  it("deselects an active tile when it is clicked again", () => {
    render(<App />);

    const firstTile = screen.getAllByRole("button", { name: /^Tile / })[0];
    fireEvent.click(firstTile);
    expect(screen.getByRole("status").textContent).toContain("Thread caught");

    fireEvent.click(firstTile);
    expect(screen.getByRole("status").textContent).toContain("Find the first thread");
    expect(screen.getByRole("status").textContent).toContain("Pick a tile. The next move has to echo one of its marks.");
    expect(screen.getByRole("main").className).not.toContain("combo-broken");
  });

  it("toggles play instructions", () => {
    render(<App />);

    fireEvent.click(screen.getByRole("button", { name: "Show controls" }));
    fireEvent.click(screen.getByRole("button", { name: "Instructions" }));
    expect(screen.getByRole("heading", { name: "How to play" })).toBeTruthy();
    expect(screen.getByText("Every valid link starts with 1 point.")).toBeTruthy();
    expect(screen.getByText("Easy has a smaller board, no timer, and 3 hints.")).toBeTruthy();
    expect(screen.getByText("Medium has a classic board, a 5-minute timer, and 2 hints.")).toBeTruthy();
    expect(screen.getByText("Hard has a dense board, a 3-minute timer, a mistake limit, and 1 hint.")).toBeTruthy();
    expect(screen.getByText("The split dot in a tile corner marks a bridge tile. Selecting one on a valid link adds a bonus.")).toBeTruthy();
    expect(screen.getByText("The long thread below the board shows how much of the board has been cleared.")).toBeTruthy();
    expect(screen.getByText(/Complete the daily puzzle to add to your streak/)).toBeTruthy();

    fireEvent.click(screen.getByRole("button", { name: "Hide instructions" }));
    expect(screen.queryByRole("heading", { name: "How to play" })).toBeNull();
  });

  it("explains invalid moves in the status line", () => {
    render(<App />);

    const tiles = screen.getAllByRole("button", { name: /^Tile / });
    fireEvent.click(tiles[0]);

    for (const tile of tiles.slice(1)) {
      fireEvent.click(tile);
      if (screen.getByRole("status").textContent?.includes("False match")) {
        break;
      }
    }

    expect(screen.getByRole("status").textContent).toContain("False match");
    expect(screen.getByRole("status").textContent).toContain("the visible layer was different");
    expect(screen.getByRole("main").className).toContain("combo-broken");
    expect(document.querySelectorAll(".tile-broken")).toHaveLength(1);
  });

  it("spends manual hints only when the player requests one", () => {
    render(<App />);

    const firstTile = screen.getAllByRole("button", { name: /^Tile / })[0];
    fireEvent.click(firstTile);

    expect(document.querySelectorAll(".tile-hint")).toHaveLength(0);
    expect(screen.getByRole("status").textContent).toContain("spend a hint");

    fireEvent.click(screen.getByRole("button", { name: "Request hint" }));

    expect(document.querySelectorAll(".tile-hint").length).toBeGreaterThan(0);
    expect(screen.getByRole("status").textContent).toContain("Hint marked");
    expect(screen.getByLabelText("Run identity").textContent).toContain("Hints2");
  });

  it("undo refunds a hint when the undone move used it", () => {
    render(<App />);

    const firstTile = screen.getAllByRole("button", { name: /^Tile / })[0];
    fireEvent.click(firstTile);
    fireEvent.click(screen.getByRole("button", { name: "Request hint" }));
    expect(screen.getByLabelText("Run identity").textContent).toContain("Hints2");

    const hintedTile = document.querySelector(".tile-hint");
    expect(hintedTile).toBeTruthy();
    fireEvent.click(hintedTile!);
    fireEvent.click(screen.getByRole("button", { name: "Undo move" }));

    expect(screen.getByLabelText("Run identity").textContent).toContain("Hints3");
  });

  it("can disable manual hints without resetting the active puzzle", () => {
    render(<App />);

    const firstTile = screen.getAllByRole("button", { name: /^Tile / })[0];
    fireEvent.click(firstTile);

    fireEvent.click(screen.getByRole("button", { name: "Show controls" }));
    fireEvent.click(screen.getByLabelText("Manual hints"));

    expect(screen.getByRole("status").textContent).toContain("Hints are off");
    expect(screen.getByRole("status").textContent).toContain("Thread caught");
    expect(screen.getByRole("button", { name: "Request hint" })).toHaveProperty("disabled", true);
  });

  it("opens only setup controls under the mobile toggle before the board", () => {
    mockCompactViewport(true);
    render(<App />);

    fireEvent.click(screen.getByRole("button", { name: "Show controls" }));

    const setupPanel = document.querySelector(".play-column > .setup-panel");
    const secondaryPanels = document.querySelector(".play-column > .mobile-secondary-panels");
    expect(setupPanel).toBeTruthy();
    expect(setupPanel?.previousElementSibling?.className).toContain("table-header");
    expect(setupPanel?.nextElementSibling?.className).toContain("board-stage");
    expect(secondaryPanels).toBeTruthy();
    expect(secondaryPanels?.previousElementSibling?.className).toContain("status-line");
  });

  it("keeps generator diagnostics out of the player stats panel", () => {
    render(<App />);

    fireEvent.click(screen.getByRole("button", { name: "Show controls" }));
    expect(screen.getByText("Record")).toBeTruthy();
    expect(screen.queryByText("Branching")).toBeNull();
    expect(screen.queryByText("Dead-end Risk")).toBeNull();
    expect(screen.queryByText("Bridge Nodes")).toBeNull();
  });
});
