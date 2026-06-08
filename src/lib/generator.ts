import { getDifficulty } from "./difficulty";
import { createPRNG, stableSeed } from "./prng";
import { estimateDifficulty, findFullClearRoute } from "./solver";
import { layerCategories, layerCue, contrastFor } from "./themeGrammar";
import { getTheme } from "./themes";
import type { GameMode, LayerCategory, LayerInstance, PuzzleBoard, PuzzleSeed, TileModel } from "./types";

export interface GenerateOptions {
  date?: string;
  mode?: GameMode;
  themeId?: string;
  difficulty?: string;
}

function todayISO(): string {
  return new Date().toISOString().slice(0, 10);
}

function createLayer(args: {
  id: string;
  category: LayerCategory;
  motif: string;
  color: string;
  cue: string;
  contrast: number;
  lockstep: boolean;
}): LayerInstance {
  return {
    id: args.id,
    category: args.category,
    motif: args.motif,
    color: args.color,
    cue: args.cue,
    contrast: args.contrast,
    requiredMatches: args.lockstep ? 2 : 1,
    hits: 0
  };
}

function addSharedLayer(tileA: TileModel, tileB: TileModel, layer: LayerInstance) {
  tileA.layers.push({ ...layer });
  tileB.layers.push({ ...layer });
}

function signature(seed: PuzzleSeed): string {
  return stableSeed([seed.date, seed.mode, seed.themeId, seed.difficulty, `${seed.cols}x${seed.rows}`]);
}

function layerPalette(theme: ReturnType<typeof getTheme>): string[] {
  return theme.palette.slice(1);
}

function pairKey(a: string, b: string): string {
  return [a, b].sort().join("|");
}

export function generatePuzzle(options: GenerateOptions = {}): PuzzleBoard {
  const mode = options.mode ?? "easy";
  const profile = getDifficulty(mode);
  const themeId = options.themeId ?? "paper-garden";
  const seed: PuzzleSeed = {
    date: options.date ?? todayISO(),
    mode,
    themeId,
    difficulty: options.difficulty ?? profile.label,
    cols: profile.cols,
    rows: profile.rows
  };
  const theme = getTheme(themeId);
  const colors = layerPalette(theme);
  const seedText = signature(seed);
  const totalTiles = profile.cols * profile.rows;

  let accepted: PuzzleBoard | undefined;
  let best: PuzzleBoard | undefined;
  for (let attempt = 0; attempt < 80; attempt += 1) {
    const rng = createPRNG(`${seedText}|attempt:${attempt}`);
    const tiles: TileModel[] = Array.from({ length: totalTiles }, (_, index) => ({
      id: `tile-${index}`,
      row: Math.floor(index / profile.cols),
      col: index % profile.cols,
      layers: [],
      initialLayerCount: 0,
      bridge: false,
      decoy: false
    }));
    const route = rng.shuffle(tiles.map((tile) => tile.id));
    const usedPairs = new Set<string>();
    let edgeIndex = 0;

    function addEdge(tileAId: string, tileBId: string, bridge = false) {
      const tileA = tiles.find((tile) => tile.id === tileAId)!;
      const tileB = tiles.find((tile) => tile.id === tileBId)!;
      const category = layerCategories[edgeIndex % layerCategories.length];
      const color = colors[(edgeIndex + rng.int(0, colors.length - 1)) % colors.length];
      const layer = createLayer({
        id: `edge-${edgeIndex}-${category}`,
        category,
        motif: layerCue(theme, category, edgeIndex),
        color,
        cue: `${category}-${layerCue(theme, category, edgeIndex)}`,
        contrast: contrastFor(theme, rng.next()),
        lockstep: Boolean(profile.lockstep && edgeIndex % 4 === 0)
      });
      addSharedLayer(tileA, tileB, layer);
      if (bridge) {
        tileA.bridge = true;
        tileB.bridge = true;
      }
      if (rng.chance(profile.visualDecoys)) {
        tileA.decoy = true;
        tileB.decoy = true;
      }
      usedPairs.add(pairKey(tileAId, tileBId));
      edgeIndex += 1;
    }

    for (let index = 0; index < route.length; index += 1) {
      const nextIndex = (index + 1) % route.length;
      addEdge(route[index], route[nextIndex], index % profile.rareBridgeEvery === 0);
    }

    if (profile.layersPerTile >= 4) {
      let branchRoute: string[] | undefined;
      for (let branchAttempt = 0; branchAttempt < 40; branchAttempt += 1) {
        const candidate = rng.shuffle(route);
        const hasDuplicatePair = candidate.some((tileId, index) => usedPairs.has(pairKey(tileId, candidate[(index + 1) % candidate.length])));
        if (!hasDuplicatePair) {
          branchRoute = candidate;
          break;
        }
      }
      if (!branchRoute) continue;
      for (let index = 0; index < branchRoute.length; index += 1) {
        addEdge(branchRoute[index], branchRoute[(index + 1) % branchRoute.length], index % profile.rareBridgeEvery === 0);
      }
    }

    for (const tile of tiles) {
      tile.initialLayerCount = tile.layers.length;
    }

    const solutionRoute = findFullClearRoute(tiles);
    if (!solutionRoute) continue;
    const candidateWithoutMetrics = {
      id: seedText,
      seed,
      cols: profile.cols,
      rows: profile.rows,
      themeId,
      mode,
      tiles,
      solutionRoute
    };
    const metrics = estimateDifficulty(candidateWithoutMetrics);
    const candidate = { ...candidateWithoutMetrics, metrics };
    if (!best || candidate.metrics.maxComboEstimate > best.metrics.maxComboEstimate) {
      best = candidate;
    }
    if (metrics.possible && metrics.maxComboEstimate >= profile.targetCombo[0] && !metrics.rejectionReasons.includes("orphan layers") && !metrics.rejectionReasons.includes("not fully clearable")) {
      accepted = candidate;
      break;
    }
  }

  return accepted ?? best!;
}

export function generateDailyPuzzle(mode: GameMode = "easy", themeId = "paper-garden", date = todayISO()): PuzzleBoard {
  return generatePuzzle({ mode, themeId, date });
}
