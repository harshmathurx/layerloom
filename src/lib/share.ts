import type { GameState } from "./types";

export function shareResult(state: GameState): string {
  const status = state.completed ? "cleared" : "played";
  const date = state.board.seed.date;
  const mode = state.board.mode;
  const badge = state.completed && state.currentCombo === state.longestCombo ? "perfect chain" : "chain";
  return `Layerloom ${date} ${mode}\n${status} | score ${state.score} | longest ${state.longestCombo}\n${badge} ${"#".repeat(Math.min(10, Math.ceil(state.longestCombo / 5)))}`;
}
