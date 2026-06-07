import { beforeEach, describe, expect, it } from "vitest";
import { recordCompletion } from "../lib/storage";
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

  it("counts multiple same-day completions once", () => {
    const first = recordCompletion(baseStats, "2026-06-07", 10, 3);
    const second = recordCompletion(first, "2026-06-07-1234", 18, 5);

    expect(second.played).toBe(1);
    expect(second.completed).toBe(1);
    expect(second.streak).toBe(1);
    expect(second.lastCompletionDate).toBe("2026-06-07");
    expect(second.bestScore).toBe(18);
    expect(second.bestCombo).toBe(5);
  });

  it("continues only consecutive-day streaks", () => {
    const dayOne = recordCompletion(baseStats, "2026-06-07", 10, 3);
    const dayTwo = recordCompletion(dayOne, "2026-06-08", 12, 4);
    const skipped = recordCompletion(dayTwo, "2026-06-10", 20, 8);

    expect(dayTwo.streak).toBe(2);
    expect(skipped.streak).toBe(1);
  });
});
