import { beforeEach, describe, expect, it } from "vitest";
import { loadSettings, recordCompletion, saveSettings } from "../lib/storage";
import type { StoredStats } from "../lib/types";

const baseStats: StoredStats = {
  played: 0,
  completed: 0,
  streak: 0,
  bestCombo: 0,
  bestScore: 0,
  badges: []
};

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

describe("completion stats", () => {
  beforeEach(() => {
    Object.defineProperty(globalThis, "localStorage", {
      configurable: true,
      value: storageMock()
    });
  });

  it("counts multiple completions of the same board once", () => {
    const first = recordCompletion(baseStats, "2026-06-07", 10, 3);
    const second = recordCompletion(first, "2026-06-07", 18, 5);

    expect(second.played).toBe(1);
    expect(second.completed).toBe(1);
    expect(second.streak).toBe(1);
    expect(second.lastCompletionDate).toBe("2026-06-07");
    expect(second.lastCompletionKey).toBe("2026-06-07");
    expect(second.bestScore).toBe(18);
    expect(second.bestCombo).toBe(5);
  });

  it("counts random same-day boards without inflating the streak", () => {
    const daily = recordCompletion(baseStats, "2026-06-07", 10, 3);
    const random = recordCompletion(daily, "2026-06-07-1234", 18, 5);

    expect(random.played).toBe(2);
    expect(random.completed).toBe(2);
    expect(random.streak).toBe(1);
    expect(random.lastCompletionDate).toBe("2026-06-07");
    expect(random.lastCompletionKey).toBe("2026-06-07-1234");
  });

  it("continues only consecutive-day streaks", () => {
    const dayOne = recordCompletion(baseStats, "2026-06-07", 10, 3);
    const dayTwo = recordCompletion(dayOne, "2026-06-08", 12, 4);
    const skipped = recordCompletion(dayTwo, "2026-06-10", 20, 8);

    expect(dayTwo.streak).toBe(2);
    expect(skipped.streak).toBe(1);
  });
});

describe("settings storage", () => {
  beforeEach(() => {
    Object.defineProperty(globalThis, "localStorage", {
      configurable: true,
      value: storageMock()
    });
  });

  it("defaults to Easy with manual hints enabled", () => {
    expect(loadSettings()).toEqual({ mode: "easy", themeId: "paper-garden", colorblind: false, hintsEnabled: true });
  });

  it("migrates old saved modes into the three-mode ladder", () => {
    localStorage.setItem("layerloom:settings", JSON.stringify({ mode: "classic", themeId: "neon-loom", colorblind: true }));
    expect(loadSettings()).toEqual({ mode: "medium", themeId: "neon-loom", colorblind: true, hintsEnabled: true });

    localStorage.setItem("layerloom:settings", JSON.stringify({ mode: "grandmaster", themeId: "paper-garden", colorblind: false, hintsEnabled: false }));
    expect(loadSettings()).toEqual({ mode: "hard", themeId: "paper-garden", colorblind: false, hintsEnabled: false });
  });

  it("persists the manual hint toggle", () => {
    saveSettings({ mode: "hard", themeId: "brass-garden", colorblind: true, hintsEnabled: false });
    expect(loadSettings()).toEqual({ mode: "hard", themeId: "brass-garden", colorblind: true, hintsEnabled: false });
  });
});
