import type { DifficultyProfile, GameMode } from "./types";

export const difficultyProfiles: Record<GameMode, DifficultyProfile> = {
  calm: {
    id: "calm",
    label: "Calm",
    cols: 5,
    rows: 6,
    layersPerTile: 3,
    hints: "on",
    visualDecoys: 0.16,
    rareBridgeEvery: 9,
    targetCombo: [18, 32]
  },
  classic: {
    id: "classic",
    label: "Classic",
    cols: 5,
    rows: 6,
    layersPerTile: 4,
    hints: "delayed",
    visualDecoys: 0.25,
    rareBridgeEvery: 7,
    targetCombo: [25, 40]
  },
  expert: {
    id: "expert",
    label: "Expert",
    cols: 6,
    rows: 6,
    layersPerTile: 4,
    hints: "off",
    visualDecoys: 0.36,
    rareBridgeEvery: 6,
    targetCombo: [35, 55]
  },
  grandmaster: {
    id: "grandmaster",
    label: "Grandmaster",
    cols: 7,
    rows: 7,
    layersPerTile: 5,
    hints: "off",
    visualDecoys: 0.44,
    rareBridgeEvery: 5,
    mistakeLimit: 3,
    targetCombo: [50, 80]
  },
  chaos: {
    id: "chaos",
    label: "Chaos",
    cols: 6,
    rows: 6,
    layersPerTile: 4,
    hints: "off",
    visualDecoys: 0.42,
    rareBridgeEvery: 6,
    mutationEvery: 6,
    targetCombo: [35, 58]
  },
  "memory-fog": {
    id: "memory-fog",
    label: "Memory Fog",
    cols: 5,
    rows: 6,
    layersPerTile: 4,
    hints: "off",
    visualDecoys: 0.3,
    rareBridgeEvery: 7,
    memoryFog: true,
    targetCombo: [25, 42]
  },
  lockstep: {
    id: "lockstep",
    label: "Lockstep",
    cols: 6,
    rows: 6,
    layersPerTile: 4,
    hints: "off",
    visualDecoys: 0.35,
    rareBridgeEvery: 6,
    lockstep: true,
    targetCombo: [35, 55]
  },
  blitz: {
    id: "blitz",
    label: "Blitz",
    cols: 5,
    rows: 6,
    layersPerTile: 4,
    hints: "delayed",
    visualDecoys: 0.24,
    rareBridgeEvery: 7,
    timedSeconds: 150,
    targetCombo: [25, 40]
  },
  "perfect-route": {
    id: "perfect-route",
    label: "Perfect Route",
    cols: 5,
    rows: 6,
    layersPerTile: 4,
    hints: "off",
    visualDecoys: 0.2,
    rareBridgeEvery: 8,
    targetCombo: [29, 52]
  }
};

export function getDifficulty(mode: GameMode): DifficultyProfile {
  return difficultyProfiles[mode];
}
