import { getDifficulty } from "./difficulty";
import { scoreMove } from "./scoring";
import { sharedVisibleLayerIds, hasLegalMove, legalMoveIds } from "./solver";
import type { GameSnapshot, GameState, MoveResult, PuzzleBoard, TileModel } from "./types";

function cloneTiles(tiles: TileModel[]): TileModel[] {
  return tiles.map((tile) => ({ ...tile, layers: tile.layers.map((layer) => ({ ...layer })) }));
}

function snapshot(state: GameState): GameSnapshot {
  return {
    tiles: cloneTiles(state.tiles),
    activeTileId: state.activeTileId,
    currentCombo: state.currentCombo,
    longestCombo: state.longestCombo,
    score: state.score,
    mistakes: state.mistakes,
    clearedLayerIds: [...state.clearedLayerIds]
  };
}

export function createGameState(board: PuzzleBoard): GameState {
  return {
    board,
    tiles: cloneTiles(board.tiles),
    activeTileId: undefined,
    currentCombo: 0,
    longestCombo: 0,
    score: 0,
    mistakes: 0,
    clearedLayerIds: [],
    history: [],
    completed: false,
    startedAt: Date.now()
  };
}

function removeSharedLayers(tile: TileModel, sharedIds: string[]): string[] {
  const removed: string[] = [];
  tile.layers = tile.layers.filter((layer) => {
    if (!sharedIds.includes(layer.id)) return true;
    const nextHits = (layer.hits ?? 0) + 1;
    const required = layer.requiredMatches ?? 1;
    if (nextHits >= required) {
      removed.push(layer.id);
      return false;
    }
    layer.hits = nextHits;
    return true;
  });
  return removed;
}

function applyDeterministicVisualMutation(state: GameState) {
  const remaining = state.tiles.flatMap((tile) => tile.layers);
  if (remaining.length < 2) return;
  const indexA = (state.currentCombo * 7 + state.board.id.length) % remaining.length;
  const indexB = (indexA + Math.max(1, Math.floor(remaining.length / 3))) % remaining.length;
  const a = remaining[indexA];
  const b = remaining[indexB];
  [a.motif, b.motif] = [b.motif, a.motif];
  [a.color, b.color] = [b.color, a.color];
  [a.cue, b.cue] = [b.cue, a.cue];
}

function nextPlayableTileId(tiles: TileModel[], fromTile: TileModel): string | undefined {
  const remaining = tiles.filter((tile) => tile.id !== fromTile.id && tile.layers.length > 0);
  const ordered = [
    ...remaining.filter((tile) => tile.row === fromTile.row && tile.col > fromTile.col).sort((a, b) => a.col - b.col),
    ...remaining.filter((tile) => tile.row > fromTile.row).sort((a, b) => a.row - b.row || a.col - b.col),
    ...remaining.filter((tile) => tile.row < fromTile.row).sort((a, b) => a.row - b.row || a.col - b.col),
    ...remaining.filter((tile) => tile.row === fromTile.row && tile.col < fromTile.col).sort((a, b) => a.col - b.col)
  ];
  return ordered.find((tile) => legalMoveIds(tiles, tile.id).length > 0)?.id ?? ordered[0]?.id;
}

export function selectTile(state: GameState, tileId: string, hintsUsed = false, secondsRemaining?: number): GameState {
  if (state.completed) return state;
  const tile = state.tiles.find((candidate) => candidate.id === tileId);
  if (!tile || tile.layers.length === 0) return state;

  const active = state.tiles.find((candidate) => candidate.id === state.activeTileId);
  const canAnchor = !active || active.layers.length === 0;
  const nextState: GameState = { ...state, tiles: cloneTiles(state.tiles), history: [...state.history, snapshot(state)] };
  const nextTile = nextState.tiles.find((candidate) => candidate.id === tileId)!;
  const nextActive = nextState.tiles.find((candidate) => candidate.id === state.activeTileId);

  if (canAnchor) {
    nextState.activeTileId = tileId;
    nextState.lastMove = { kind: "anchor", sharedLayerIds: [], clearedTileIds: [], scoreDelta: 0 };
    return nextState;
  }

  if (nextActive!.id === nextTile.id) {
    nextState.activeTileId = undefined;
    nextState.currentCombo = 0;
    nextState.lastMove = { kind: "anchor", sharedLayerIds: [], clearedTileIds: [], scoreDelta: 0 };
    nextState.history = state.history;
    return nextState;
  }

  const shared = sharedVisibleLayerIds(nextActive!, nextTile);
  if (shared.length === 0) {
    nextState.currentCombo = 0;
    nextState.mistakes += 1;
    nextState.lastMove = { kind: "invalid", sharedLayerIds: [], clearedTileIds: [], scoreDelta: 0 };
    return nextState;
  }

  const beforeCleared = new Set(nextState.tiles.filter((candidate) => candidate.layers.length === 0).map((candidate) => candidate.id));
  const removedFromActive = removeSharedLayers(nextActive!, shared);
  const removedFromSelected = removeSharedLayers(nextTile, shared);
  const removed = [...new Set([...removedFromActive, ...removedFromSelected])];
  const combo = nextState.currentCombo + 1;
  const profile = getDifficulty(state.board.mode);
  const scoreDelta = scoreMove({
    sharedCount: shared.length,
    combo,
    selectedTile: nextTile,
    profile,
    hintsUsed,
    secondsRemaining
  });

  const clearedTileIds = nextState.tiles
    .filter((candidate) => candidate.layers.length === 0 && !beforeCleared.has(candidate.id))
    .map((candidate) => candidate.id);
  nextState.currentCombo = combo;
  nextState.longestCombo = Math.max(nextState.longestCombo, combo);
  nextState.score += scoreDelta;
  nextState.clearedLayerIds = [...nextState.clearedLayerIds, ...removed];
  nextState.completed = nextState.tiles.every((candidate) => candidate.layers.length === 0);
  nextState.activeTileId = !nextState.completed && nextTile.layers.length === 0 ? nextPlayableTileId(nextState.tiles, nextTile) : tileId;
  if (!nextState.completed && profile.mutationEvery && combo % profile.mutationEvery === 0) {
    applyDeterministicVisualMutation(nextState);
  }
  nextState.lastMove = {
    kind: nextState.completed ? "complete" : "valid",
    sharedLayerIds: removed,
    clearedTileIds,
    scoreDelta,
    usedHint: hintsUsed
  };
  return nextState;
}

export function undo(state: GameState): GameState {
  const previous = state.history.at(-1);
  if (!previous) return state;
  return {
    ...state,
    ...previous,
    tiles: cloneTiles(previous.tiles),
    history: state.history.slice(0, -1),
    completed: previous.tiles.every((tile) => tile.layers.length === 0),
    lastMove: undefined
  };
}

export function noMovesRemain(state: GameState): boolean {
  return !state.completed && !hasLegalMove(state.tiles, state.activeTileId);
}

export function visibleLayerIds(tile: TileModel): string[] {
  return tile.layers.map((layer) => layer.id);
}
