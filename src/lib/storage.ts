import type { GameMode, StoredStats } from "./types";

const statsKey = "layerloom:stats";
const settingsKey = "layerloom:settings";

const defaultStats: StoredStats = {
  played: 0,
  completed: 0,
  streak: 0,
  bestCombo: 0,
  bestScore: 0,
  badges: []
};

type StoredSettings = { mode: GameMode; themeId: string; colorblind: boolean; hintsEnabled: boolean };

const defaultSettings: StoredSettings = {
  mode: "easy",
  themeId: "paper-garden",
  colorblind: false,
  hintsEnabled: true
};

function normalizeMode(value: unknown): GameMode {
  if (value === "easy" || value === "medium" || value === "hard") return value;
  if (value === "calm") return "easy";
  if (value === "expert" || value === "grandmaster" || value === "chaos" || value === "lockstep" || value === "memory-fog" || value === "perfect-route" || value === "blitz") return "hard";
  return "medium";
}

function normalizedDate(date: string): string {
  return date.slice(0, 10);
}

function daysBetween(previous: string, current: string): number {
  const previousTime = Date.parse(`${normalizedDate(previous)}T00:00:00.000Z`);
  const currentTime = Date.parse(`${normalizedDate(current)}T00:00:00.000Z`);
  if (Number.isNaN(previousTime) || Number.isNaN(currentTime)) return 0;
  return Math.round((currentTime - previousTime) / 86_400_000);
}

export function loadStats(): StoredStats {
  try {
    const raw = localStorage.getItem(statsKey);
    return raw ? { ...defaultStats, ...JSON.parse(raw) } : defaultStats;
  } catch {
    return defaultStats;
  }
}

export function saveStats(stats: StoredStats) {
  localStorage.setItem(statsKey, JSON.stringify(stats));
}

export function recordCompletion(stats: StoredStats, date: string, score: number, combo: number): StoredStats {
  const completionKey = date;
  const completionDate = normalizedDate(date);
  const alreadyCompletedBoard = stats.lastCompletionKey === completionKey || (!stats.lastCompletionKey && stats.lastCompletionDate === completionDate);
  const alreadyCompletedToday = stats.lastCompletionDate === completionDate;
  const gap = stats.lastCompletionDate ? daysBetween(stats.lastCompletionDate, completionDate) : undefined;
  const nextStreak = alreadyCompletedToday ? stats.streak : gap === 1 ? stats.streak + 1 : 1;
  const next = {
    ...stats,
    played: stats.played + (alreadyCompletedBoard ? 0 : 1),
    completed: stats.completed + (alreadyCompletedBoard ? 0 : 1),
    streak: nextStreak,
    bestScore: Math.max(stats.bestScore, score),
    bestCombo: Math.max(stats.bestCombo, combo),
    lastCompletionDate: completionDate,
    lastCompletionKey: completionKey,
    badges: [...new Set([...stats.badges, `Daily ${completionDate}`])]
  };
  saveStats(next);
  return next;
}

export function loadSettings(): StoredSettings {
  try {
    const raw = localStorage.getItem(settingsKey);
    if (!raw) return defaultSettings;
    const parsed = JSON.parse(raw);
    return {
      ...defaultSettings,
      ...parsed,
      mode: normalizeMode(parsed.mode),
      hintsEnabled: parsed.hintsEnabled ?? true
    };
  } catch {
    return defaultSettings;
  }
}

export function saveSettings(settings: StoredSettings) {
  localStorage.setItem(settingsKey, JSON.stringify(settings));
}
