import type { DifficultyProfile, TileModel } from "./types";

export function scoreMove(options: {
  sharedCount: number;
  combo: number;
  selectedTile: TileModel;
  profile: DifficultyProfile;
  hintsUsed: boolean;
  secondsRemaining?: number;
}): number {
  const comboBonus = Math.floor(Math.max(0, options.combo - 1) / 3);
  const multiClearBonus = Math.max(0, options.sharedCount - 1) * 3;
  const bridgeBonus = options.selectedTile.bridge ? 4 : 0;
  const hardModeBonus = options.profile.id === "hard" && !options.hintsUsed ? 2 : 0;
  const hintPenalty = options.hintsUsed ? -1 : 0;
  const speedBonus = options.profile.timedSeconds ? Math.ceil((options.secondsRemaining ?? 0) / 30) : 0;
  return Math.max(1, 1 + comboBonus + multiClearBonus + bridgeBonus + hardModeBonus + speedBonus + hintPenalty);
}

export function perfectChainBonus(boardTiles: TileModel[], longestCombo: number): number {
  const allClear = boardTiles.every((tile) => tile.layers.length === 0);
  return allClear && longestCombo > 0 ? longestCombo * 2 : 0;
}
