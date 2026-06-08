import type { PuzzleBoard, SolverMetrics, TileModel } from "./types";

export function sharedVisibleLayerIds(a: TileModel, b: TileModel): string[] {
  const bIds = new Set(b.layers.map((layer) => layer.id));
  return a.layers.map((layer) => layer.id).filter((id) => bIds.has(id));
}

export function legalMoveIds(tiles: TileModel[], activeTileId?: string): string[] {
  const active = tiles.find((tile) => tile.id === activeTileId);
  if (!active || active.layers.length === 0) {
    return tiles.filter((tile) => tile.layers.length > 0).map((tile) => tile.id);
  }
  return tiles
    .filter((tile) => tile.id !== active.id && tile.layers.length > 0)
    .filter((tile) => sharedVisibleLayerIds(active, tile).length > 0)
    .map((tile) => tile.id);
}

export function hasLegalMove(tiles: TileModel[], activeTileId?: string): boolean {
  return legalMoveIds(tiles, activeTileId).length > 0;
}

export function findFullClearRoute(tiles: TileModel[], preferredStartId?: string): string[] | undefined {
  const endpoints = new Map<string, string[]>();
  for (const tile of tiles) {
    for (const layer of tile.layers) {
      endpoints.set(layer.id, [...(endpoints.get(layer.id) ?? []), tile.id]);
    }
  }

  const edges = [...endpoints.entries()].map(([id, ids]) => ({ id, ids }));
  if (edges.length === 0) return [];
  if (edges.some((edge) => edge.ids.length !== 2 || edge.ids[0] === edge.ids[1])) return undefined;

  const adjacency = new Map<string, { id: string; to: string }[]>();
  for (const edge of edges) {
    const [a, b] = edge.ids;
    adjacency.set(a, [...(adjacency.get(a) ?? []), { id: edge.id, to: b }]);
    adjacency.set(b, [...(adjacency.get(b) ?? []), { id: edge.id, to: a }]);
  }

  const activeVertices = [...adjacency.keys()];
  const seen = new Set<string>();
  const pending = [activeVertices[0]];
  while (pending.length > 0) {
    const id = pending.pop()!;
    if (seen.has(id)) continue;
    seen.add(id);
    for (const edge of adjacency.get(id) ?? []) {
      if (!seen.has(edge.to)) pending.push(edge.to);
    }
  }
  if (seen.size !== activeVertices.length) return undefined;

  const oddVertices = activeVertices.filter((id) => (adjacency.get(id)?.length ?? 0) % 2 === 1);
  if (oddVertices.length !== 0 && oddVertices.length !== 2) return undefined;

  const preferredStart = preferredStartId && adjacency.has(preferredStartId) ? preferredStartId : undefined;
  if (preferredStart && oddVertices.length === 2 && !oddVertices.includes(preferredStart)) return undefined;
  const start = preferredStart ?? oddVertices[0] ?? activeVertices[0];
  const used = new Set<string>();
  const stack = [start];
  const route: string[] = [];
  while (stack.length > 0) {
    const current = stack.at(-1)!;
    const edge = (adjacency.get(current) ?? []).find((candidate) => !used.has(candidate.id));
    if (edge) {
      used.add(edge.id);
      stack.push(edge.to);
    } else {
      route.push(stack.pop()!);
    }
  }

  if (used.size !== edges.length) return undefined;
  return route.reverse();
}

function cloneTiles(tiles: TileModel[]): TileModel[] {
  return tiles.map((tile) => ({ ...tile, layers: tile.layers.map((layer) => ({ ...layer })) }));
}

function applySolverMove(tiles: TileModel[], activeId: string, selectedId: string) {
  const active = tiles.find((tile) => tile.id === activeId);
  const selected = tiles.find((tile) => tile.id === selectedId);
  if (!active || !selected) return [];
  const shared = sharedVisibleLayerIds(active, selected);
  active.layers = active.layers.filter((layer) => !shared.includes(layer.id));
  selected.layers = selected.layers.filter((layer) => !shared.includes(layer.id));
  return shared;
}

function estimateGreedyCombo(sourceTiles: TileModel[], starts: string[]): number {
  let best = 0;
  for (const start of starts.slice(0, 10)) {
    const tiles = cloneTiles(sourceTiles);
    let activeId = start;
    let combo = 0;
    for (let guard = 0; guard < 300; guard += 1) {
      const moves = legalMoveIds(tiles, activeId).filter((id) => id !== activeId);
      if (moves.length === 0) break;
      const next = moves
        .map((id) => {
          const tile = tiles.find((candidate) => candidate.id === id)!;
          const active = tiles.find((candidate) => candidate.id === activeId)!;
          return { id, value: sharedVisibleLayerIds(active, tile).length * 10 + tile.layers.length + (tile.bridge ? 2 : 0) };
        })
        .sort((a, b) => b.value - a.value)[0].id;
      const shared = applySolverMove(tiles, activeId, next);
      if (shared.length === 0) break;
      combo += 1;
      activeId = next;
      if (tiles.find((tile) => tile.id === activeId)?.layers.length === 0) {
        const anchor = tiles.find((tile) => tile.layers.length > 0);
        if (!anchor) break;
        activeId = anchor.id;
      }
    }
    best = Math.max(best, combo);
  }
  return best;
}

export function estimateDifficulty(board: Omit<PuzzleBoard, "metrics">): SolverMetrics {
  const tiles = board.tiles;
  const fullClearRoute = findFullClearRoute(tiles);
  const layerCounts = new Map<string, number>();
  for (const tile of tiles) {
    for (const layer of tile.layers) {
      layerCounts.set(layer.id, (layerCounts.get(layer.id) ?? 0) + 1);
    }
  }

  const legalCounts: number[] = [];
  for (const tile of tiles) {
    if (tile.layers.length === 0) continue;
    legalCounts.push(legalMoveIds(tiles, tile.id).length);
  }
  const averageLegalMoves = legalCounts.reduce((sum, value) => sum + value, 0) / Math.max(1, legalCounts.length);
  const repeatedMotifs = new Map<string, number>();
  tiles.flatMap((tile) => tile.layers).forEach((layer) => {
    const key = `${layer.category}:${layer.motif}`;
    repeatedMotifs.set(key, (repeatedMotifs.get(key) ?? 0) + 1);
  });
  const maxMotifRepeat = Math.max(...repeatedMotifs.values(), 1);
  const starts = board.solutionRoute.length ? board.solutionRoute : tiles.map((tile) => tile.id);
  const maxComboEstimate = Math.max((fullClearRoute?.length ?? 1) - 1, estimateGreedyCombo(tiles, starts));
  const orphanLayers = [...layerCounts.entries()].filter(([, count]) => count < 2);
  const universalLayers = [...layerCounts.entries()].filter(([, count]) => count > Math.max(4, Math.ceil(tiles.length / 5)));
  const bridgeTiles = tiles.filter((tile) => tile.bridge).length;
  const rareLayers = [...layerCounts.values()].filter((count) => count === 2).length;
  const randomClearRate = Math.min(0.96, averageLegalMoves / Math.max(1, tiles.length - 1));
  const rejectionReasons: string[] = [];
  if (orphanLayers.length > 0) rejectionReasons.push("orphan layers");
  if (!fullClearRoute) rejectionReasons.push("not fully clearable");
  if (maxComboEstimate < Math.min(20, tiles.length - 1)) rejectionReasons.push("short chain");
  if (averageLegalMoves > tiles.length * 0.42) rejectionReasons.push("too many universal matches");
  if (maxMotifRepeat > tiles.length * 0.9) rejectionReasons.push("visually repetitive");
  if (universalLayers.length > 0) rejectionReasons.push("universal layer density");

  return {
    possible: orphanLayers.length === 0 && Boolean(fullClearRoute) && hasLegalMove(tiles),
    trivial: averageLegalMoves > tiles.length * 0.32 || randomClearRate > 0.38,
    maxComboEstimate,
    averageLegalMoves,
    deadEndRisk: Math.max(0, 1 - averageLegalMoves / 5),
    branchingFactor: averageLegalMoves,
    lookaheadDepth: Math.ceil(Math.max(2, maxComboEstimate / Math.max(4, averageLegalMoves))),
    decoySimilarity: maxMotifRepeat / Math.max(1, tiles.length),
    bridgeTiles,
    rareLayers,
    randomClearRate,
    rejectionReasons
  };
}

export function boardIsAcceptable(board: Omit<PuzzleBoard, "metrics">, minimumCombo: number): boolean {
  const metrics = estimateDifficulty(board);
  return metrics.possible && metrics.maxComboEstimate >= minimumCombo && !metrics.rejectionReasons.includes("orphan layers") && !metrics.rejectionReasons.includes("not fully clearable");
}
