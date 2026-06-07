import { getDifficulty } from "./difficulty";
import { createPRNG, stableSeed } from "./prng";
import { estimateDifficulty } from "./solver";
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

export function generatePuzzle(options: GenerateOptions = {}): PuzzleBoard {
  const mode = options.mode ?? "classic";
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
      initialLayerCount: profile.layersPerTile,
      bridge: false,
      decoy: false
    }));
    const route = rng.shuffle(tiles.map((tile) => tile.id));
    const routeIndexes = new Map(route.map((id, index) => [id, index]));

    for (let index = 0; index < route.length - 1; index += 1) {
      const tileA = tiles.find((tile) => tile.id === route[index])!;
      const tileB = tiles.find((tile) => tile.id === route[index + 1])!;
      const category = layerCategories[index % layerCategories.length];
      const color = theme.palette[(index + rng.int(0, theme.palette.length - 1)) % theme.palette.length];
      const layer = createLayer({
        id: `route-${index}-${category}`,
        category,
        motif: layerCue(theme, category, index),
        color,
        cue: `${category}-${layerCue(theme, category, index)}`,
        contrast: contrastFor(theme, rng.next()),
        lockstep: Boolean(profile.lockstep && index % 4 === 0)
      });
      addSharedLayer(tileA, tileB, layer);
    }

    const capacityTiles = () => tiles.filter((tile) => tile.layers.length < profile.layersPerTile);
    let fillGuard = 0;
    while (capacityTiles().length > 1 && fillGuard < totalTiles * profile.layersPerTile * 3) {
      fillGuard += 1;
      const [tileA, tileB] = rng
        .shuffle(capacityTiles())
        .sort((a, b) => a.layers.length - b.layers.length)
        .slice(0, 2);
      if (!tileA || !tileB || tileA.id === tileB.id) continue;
      const routeDistance = Math.abs((routeIndexes.get(tileA.id) ?? 0) - (routeIndexes.get(tileB.id) ?? 0));
      const category = rng.pick(layerCategories);
      const motifOffset = rng.int(0, 9);
      const layerIndex = fillGuard + routeDistance + motifOffset;
      const layer = createLayer({
        id: `branch-${fillGuard}-${tileA.id}-${tileB.id}`,
        category,
        motif: layerCue(theme, category, layerIndex),
        color: theme.palette[layerIndex % theme.palette.length],
        cue: `${category}-${layerCue(theme, category, layerIndex)}`,
        contrast: contrastFor(theme, rng.next()),
        lockstep: Boolean(profile.lockstep && rng.chance(0.2))
      });
      addSharedLayer(tileA, tileB, layer);
      if (routeDistance > Math.ceil(totalTiles / 3)) {
        tileA.bridge = true;
        tileB.bridge = true;
      }
      if (rng.chance(profile.visualDecoys)) {
        tileA.decoy = true;
        tileB.decoy = true;
      }
    }

    for (const [index, tileId] of route.entries()) {
      const tile = tiles.find((candidate) => candidate.id === tileId)!;
      tile.bridge = tile.bridge || index % profile.rareBridgeEvery === 0;
      tile.layers = tile.layers.slice(0, profile.layersPerTile);
    }

    const candidateWithoutMetrics = {
      id: seedText,
      seed,
      cols: profile.cols,
      rows: profile.rows,
      themeId,
      mode,
      tiles,
      solutionRoute: route
    };
    const metrics = estimateDifficulty(candidateWithoutMetrics);
    const candidate = { ...candidateWithoutMetrics, metrics };
    if (!best || candidate.metrics.maxComboEstimate > best.metrics.maxComboEstimate) {
      best = candidate;
    }
    if (metrics.possible && metrics.maxComboEstimate >= profile.targetCombo[0] && !metrics.rejectionReasons.includes("orphan layers")) {
      accepted = candidate;
      break;
    }
  }

  return accepted ?? best!;
}

export function generateDailyPuzzle(mode: GameMode = "classic", themeId = "paper-garden", date = todayISO()): PuzzleBoard {
  return generatePuzzle({ mode, themeId, date });
}
