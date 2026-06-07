import { describe, expect, it } from "vitest";
import { shareResult } from "../lib/share";
import type { GameState, TileModel } from "../lib/types";

function tile(cleared: boolean): TileModel {
  return {
    id: Math.random().toString(),
    row: 0,
    col: 0,
    layers: cleared
      ? []
      : [
          {
            id: "layer",
            category: "shape",
            motif: "mark",
            color: "#111111",
            cue: "mark",
            contrast: 0.7
          }
        ],
    initialLayerCount: 1,
    bridge: false,
    decoy: false
  };
}

describe("share result", () => {
  it("uses compact game-native result text", () => {
    const state = {
      board: {
        seed: { date: "2026-06-07" },
        mode: "perfect-route"
      },
      completed: true,
      currentCombo: 12,
      longestCombo: 24,
      score: 128,
      tiles: [tile(true), tile(true), tile(false), tile(false)]
    } as GameState;

    expect(shareResult(state)).toBe("Layerloom 2026-06-07\nPerfect Route | 24-thread clear\n128 points\n[#####.....]");
  });
});
