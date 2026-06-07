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
  const completionDate = normalizedDate(date);
  const alreadyCompletedToday = stats.lastCompletionDate === completionDate;
  const gap = stats.lastCompletionDate ? daysBetween(stats.lastCompletionDate, completionDate) : undefined;
  const nextStreak = alreadyCompletedToday ? stats.streak : gap === 1 ? stats.streak + 1 : 1;
  const next = {
    ...stats,
    played: stats.played + (alreadyCompletedToday ? 0 : 1),
    completed: stats.completed + (alreadyCompletedToday ? 0 : 1),
    streak: nextStreak,
    bestScore: Math.max(stats.bestScore, score),
    bestCombo: Math.max(stats.bestCombo, combo),
    lastCompletionDate: completionDate,
    badges: [...new Set([...stats.badges, `Daily ${completionDate}`])]
  };
  saveStats(next);
  return next;
}

export function loadSettings(): { mode: GameMode; themeId: string; colorblind: boolean } {
  try {
    const raw = localStorage.getItem(settingsKey);
    return raw ? JSON.parse(raw) : { mode: "classic", themeId: "paper-garden", colorblind: false };
  } catch {
    return { mode: "classic", themeId: "paper-garden", colorblind: false };
  }
}

export function saveSettings(settings: { mode: GameMode; themeId: string; colorblind: boolean }) {
  localStorage.setItem(settingsKey, JSON.stringify(settings));
}
