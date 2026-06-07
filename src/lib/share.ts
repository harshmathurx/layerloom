import type { GameState } from "./types";

function titleCase(value: string): string {
  return value
    .split("-")
    .map((part) => `${part.charAt(0).toUpperCase()}${part.slice(1)}`)
    .join(" ");
}

export function shareResult(state: GameState): string {
  const status = state.completed ? `${state.longestCombo}-thread clear` : `${state.currentCombo}-thread run`;
  const date = state.board.seed.date;
  const mode = titleCase(state.board.mode);
  const clearedTiles = state.tiles.filter((tile) => tile.layers.length === 0).length;
  const progress = Math.round((clearedTiles / state.tiles.length) * 10);
  const bar = `${"#".repeat(progress)}${".".repeat(10 - progress)}`;
  return `Layerloom ${date}\n${mode} | ${status}\n${state.score} points\n[${bar}]`;
}
