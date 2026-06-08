import type { DifficultyProfile, GameMode } from "./types";

export const gameModes: GameMode[] = ["easy", "medium", "hard"];

export const difficultyProfiles: Record<GameMode, DifficultyProfile> = {
  easy: {
    id: "easy",
    label: "Easy",
    description: "Small board, fewer stacked layers, no timer pressure.",
    cols: 4,
    rows: 5,
    layersPerTile: 2,
    hintLimit: 3,
    hintRevealCount: 3,
    visualDecoys: 0.08,
    rareBridgeEvery: 10,
    targetCombo: [10, 22]
  },
  medium: {
    id: "medium",
    label: "Medium",
    description: "Classic board size with a fair 5-minute clock.",
    cols: 5,
    rows: 6,
    layersPerTile: 4,
    hintLimit: 2,
    hintRevealCount: 2,
    visualDecoys: 0.18,
    rareBridgeEvery: 8,
    timedSeconds: 300,
    targetCombo: [45, 60]
  },
  hard: {
    id: "hard",
    label: "Hard",
    description: "Dense board, one hint, 3-minute route pressure.",
    cols: 6,
    rows: 6,
    layersPerTile: 4,
    hintLimit: 1,
    hintRevealCount: 1,
    visualDecoys: 0.34,
    rareBridgeEvery: 6,
    timedSeconds: 180,
    mistakeLimit: 5,
    targetCombo: [58, 72]
  }
};

export function getDifficulty(mode: GameMode | string): DifficultyProfile {
  return difficultyProfiles[mode as GameMode] ?? difficultyProfiles.medium;
}
