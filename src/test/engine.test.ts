import { describe, expect, it } from "vitest";
import { generateDailyPuzzle, generatePuzzle } from "../lib/generator";
import { createGameState, noMovesRemain, selectTile, undo, visibleLayerIds } from "../lib/gameState";
import { estimateDifficulty, findFullClearRoute } from "../lib/solver";
import type { LayerInstance, PuzzleBoard, TileModel } from "../lib/types";

function layer(id: string): LayerInstance {
  return {
    id,
    category: "shape",
    motif: `motif-${id}`,
    color: "#111111",
    cue: `cue-${id}`,
    contrast: 0.7
  };
}

function tile(id: string, layers: string[], index: number): TileModel {
  return {
    id,
    row: 0,
    col: index,
    layers: layers.map(layer),
    initialLayerCount: layers.length,
    bridge: false,
    decoy: false
  };
}

function board(tiles: TileModel[]): PuzzleBoard {
  const source = {
    id: "test",
    seed: {
      date: "2026-06-07",
      mode: "medium" as const,
      themeId: "paper-garden",
      difficulty: "Medium",
      cols: tiles.length,
      rows: 1
    },
    cols: tiles.length,
    rows: 1,
    themeId: "paper-garden",
    mode: "medium" as const,
    tiles,
    solutionRoute: tiles.map((item) => item.id)
  };
  return { ...source, metrics: estimateDifficulty(source) };
}

describe("layered chain engine", () => {
  it("seeded generation returns the same board for the same seed", () => {
    const a = generatePuzzle({ date: "2026-06-07", mode: "medium", themeId: "paper-garden" });
    const b = generatePuzzle({ date: "2026-06-07", mode: "medium", themeId: "paper-garden" });
    expect(JSON.stringify(a.tiles)).toBe(JSON.stringify(b.tiles));
    expect(a.solutionRoute).toEqual(b.solutionRoute);
  });

  it("removes all and only shared visible layers on a valid match", () => {
    let state = createGameState(board([tile("a", ["shared", "left"], 0), tile("b", ["shared", "right"], 1)]));
    state = selectTile(state, "a");
    state = selectTile(state, "b");
    expect(state.lastMove?.kind).toBe("valid");
    expect(visibleLayerIds(state.tiles[0])).toEqual(["left"]);
    expect(visibleLayerIds(state.tiles[1])).toEqual(["right"]);
    expect(state.lastMove?.sharedLayerIds).toEqual(["shared"]);
  });

  it("invalid selections reset current combo without moving the active tile", () => {
    let state = createGameState(board([tile("a", ["x"], 0), tile("b", ["x", "y"], 1), tile("c", ["z"], 2)]));
    state = selectTile(state, "a");
    state = selectTile(state, "b");
    const before = JSON.stringify(state.tiles);
    state = selectTile(state, "c");
    expect(state.lastMove?.kind).toBe("invalid");
    expect(state.currentCombo).toBe(0);
    expect(state.longestCombo).toBe(1);
    expect(state.activeTileId).toBe("b");
    expect(JSON.stringify(state.tiles)).toBe(before);
  });

  it("cleared tiles have no visible layers and active tile updates after valid move", () => {
    let state = createGameState(board([tile("a", ["x"], 0), tile("b", ["x"], 1)]));
    state = selectTile(state, "a");
    state = selectTile(state, "b");
    expect(state.activeTileId).toBe("b");
    expect(state.tiles.every((item) => item.layers.length === 0)).toBe(true);
    expect(state.completed).toBe(true);
  });

  it("timed modes apply a remaining-time score bonus", () => {
    let state = createGameState(board([tile("a", ["x"], 0), tile("b", ["x"], 1)]));
    state = {
      ...state,
      board: {
        ...state.board,
        mode: "medium",
        seed: { ...state.board.seed, mode: "medium", difficulty: "Medium" }
      }
    };
    state = selectTile(state, "a");
    state = selectTile(state, "b", false, 120);
    expect(state.score).toBe(5);
  });

  it("closes the current thread when the selected tile is cleared", () => {
    let state = createGameState(board([tile("a", ["x"], 0), tile("b", ["x"], 1), tile("c", ["y"], 2), tile("d", ["y"], 3)]));
    state = selectTile(state, "a");
    state = selectTile(state, "b");
    expect(state.currentCombo).toBe(0);
    expect(state.longestCombo).toBe(1);
    expect(state.activeTileId).toBeUndefined();

    state = selectTile(state, "c");
    state = selectTile(state, "d");
    expect(state.lastMove?.kind).toBe("complete");
    expect(state.currentCombo).toBe(1);
    expect(state.longestCombo).toBe(1);
  });

  it("deselects the active tile when it is selected again", () => {
    let state = createGameState(board([tile("a", ["x"], 0), tile("b", ["x"], 1)]));
    state = selectTile(state, "a");
    state = selectTile(state, "a");
    expect(state.activeTileId).toBeUndefined();
    expect(state.currentCombo).toBe(0);
    expect(state.score).toBe(0);
    expect(state.mistakes).toBe(0);
  });

  it("detects no-move states", () => {
    let state = createGameState(board([tile("a", ["x"], 0), tile("b", ["y"], 1)]));
    state = selectTile(state, "a");
    expect(noMovesRemain(state)).toBe(true);
  });

  it("undo restores board, score, combo, active tile, and cleared layers", () => {
    let state = createGameState(board([tile("a", ["x"], 0), tile("b", ["x"], 1)]));
    state = selectTile(state, "a");
    const anchored = state;
    state = selectTile(state, "b");
    state = undo(state);
    expect(state.activeTileId).toBe(anchored.activeTileId);
    expect(state.score).toBe(anchored.score);
    expect(state.currentCombo).toBe(anchored.currentCombo);
    expect(state.clearedLayerIds).toEqual(anchored.clearedLayerIds);
    expect(JSON.stringify(state.tiles)).toBe(JSON.stringify(anchored.tiles));
  });

  it("daily puzzle is stable by date", () => {
    const a = generateDailyPuzzle("medium", "neon-loom", "2026-06-07");
    const b = generateDailyPuzzle("medium", "neon-loom", "2026-06-07");
    expect(a.id).toBe(b.id);
    expect(a.tiles[0].layers.map((item) => item.id)).toEqual(b.tiles[0].layers.map((item) => item.id));
  });

  it("generated solution routes fully clear the board", () => {
    for (const mode of ["easy", "medium", "hard"] as const) {
      const puzzle = generatePuzzle({ date: "2026-06-07", mode, themeId: "paper-garden" });
      expect(findFullClearRoute(puzzle.tiles)).toEqual(puzzle.solutionRoute);
      let state = createGameState(puzzle);
      state = selectTile(state, puzzle.solutionRoute[0]);
      for (const tileId of puzzle.solutionRoute.slice(1)) {
        state = selectTile(state, tileId);
      }
      expect(state.completed).toBe(true);
      expect(state.tiles.every((item) => item.layers.length === 0)).toBe(true);
    }
  });

  it("full-clear routes respect the required active tile", () => {
    const puzzle = board([tile("a", ["ab"], 0), tile("b", ["ab", "bc"], 1), tile("c", ["bc", "cd"], 2), tile("d", ["cd"], 3)]);
    expect(findFullClearRoute(puzzle.tiles, "a")).toEqual(["a", "b", "c", "d"]);
    expect(findFullClearRoute(puzzle.tiles, "b")).toBeUndefined();
  });

  it("solver rejects impossible boards", () => {
    const impossible = board([tile("a", ["x"], 0), tile("b", ["y"], 1)]);
    expect(impossible.metrics.possible).toBe(false);
    expect(impossible.metrics.rejectionReasons).toContain("orphan layers");
  });

  it("solver rejects trivial universal-match boards", () => {
    const trivial = board(Array.from({ length: 10 }, (_, index) => tile(`t${index}`, ["all"], index)));
    expect(trivial.metrics.trivial).toBe(true);
    expect(trivial.metrics.rejectionReasons).toContain("universal layer density");
  });

  it("Medium boards support long chains", () => {
    const medium = generatePuzzle({ date: "2026-06-07", mode: "medium", themeId: "paper-garden" });
    expect(medium.metrics.maxComboEstimate).toBeGreaterThanOrEqual(18);
  });

  it("Hard boards require planning and are not random-click trivial", () => {
    const hard = generatePuzzle({ date: "2026-06-07", mode: "hard", themeId: "brass-garden" });
    expect(hard.metrics.maxComboEstimate).toBeGreaterThanOrEqual(30);
    expect(hard.metrics.randomClearRate).toBeLessThan(0.42);
    expect(hard.metrics.branchingFactor).toBeLessThan(hard.tiles.length * 0.34);
  });

  it("colorblind layer data never relies on color alone", () => {
    const puzzle = generatePuzzle({ date: "2026-06-07", mode: "medium", themeId: "aurora-glyphs" });
    for (const generatedTile of puzzle.tiles) {
      for (const generatedLayer of generatedTile.layers) {
        expect(generatedLayer.cue.length).toBeGreaterThan(0);
        expect(generatedLayer.motif.length).toBeGreaterThan(0);
        expect(generatedLayer.category.length).toBeGreaterThan(0);
      }
    }
  });

  it("generated playable layers avoid theme background colors", () => {
    const puzzle = generatePuzzle({ date: "2026-06-07", mode: "easy", themeId: "alpine-signal" });
    for (const generatedTile of puzzle.tiles) {
      for (const generatedLayer of generatedTile.layers) {
        expect(generatedLayer.color).not.toBe("#f5f7ed");
      }
    }
  });
});
