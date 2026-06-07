export interface PRNG {
  next(): number;
  int(min: number, max: number): number;
  pick<T>(items: readonly T[]): T;
  chance(probability: number): boolean;
  fork(label: string): PRNG;
  shuffle<T>(items: readonly T[]): T[];
}

export function hashSeed(input: string): number {
  let hash = 2166136261;
  for (let index = 0; index < input.length; index += 1) {
    hash ^= input.charCodeAt(index);
    hash = Math.imul(hash, 16777619);
  }
  return hash >>> 0;
}

export function createPRNG(seed: string | number): PRNG {
  let state = typeof seed === "number" ? seed >>> 0 : hashSeed(seed);
  const nextRaw = () => {
    state += 0x6d2b79f5;
    let value = state;
    value = Math.imul(value ^ (value >>> 15), value | 1);
    value ^= value + Math.imul(value ^ (value >>> 7), value | 61);
    return ((value ^ (value >>> 14)) >>> 0) / 4294967296;
  };

  return {
    next: nextRaw,
    int(min, max) {
      return Math.floor(nextRaw() * (max - min + 1)) + min;
    },
    pick(items) {
      return items[Math.floor(nextRaw() * items.length)];
    },
    chance(probability) {
      return nextRaw() < probability;
    },
    fork(label) {
      return createPRNG(`${state}:${label}`);
    },
    shuffle(items) {
      const copy = [...items];
      for (let index = copy.length - 1; index > 0; index -= 1) {
        const swapIndex = Math.floor(nextRaw() * (index + 1));
        [copy[index], copy[swapIndex]] = [copy[swapIndex], copy[index]];
      }
      return copy;
    }
  };
}

export function stableSeed(parts: Array<string | number | undefined>): string {
  return parts.filter((part) => part !== undefined && part !== "").join("|");
}
