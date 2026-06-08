import type { CSSProperties } from "react";
import type { DifficultyProfile, GameState, ThemeGrammar } from "../lib/types";
import { Tile } from "./Tile";

interface BoardProps {
  state: GameState;
  theme: ThemeGrammar;
  profile: DifficultyProfile;
  colorblind: boolean;
  brokenTileId?: string;
  hintedTileIds: string[];
  onSelect(tileId: string, usedHint: boolean): void;
}

export function Board({ state, theme, profile, colorblind, brokenTileId, hintedTileIds, onSelect }: BoardProps) {
  const hintedIds = new Set(hintedTileIds);
  const activeTile = state.tiles.find((tile) => tile.id === state.activeTileId);
  const hasActiveLayeredTile = Boolean(activeTile && activeTile.layers.length > 0);
  const lastRemovedIds = state.lastMove?.kind === "valid" || state.lastMove?.kind === "complete" ? state.lastMove.sharedLayerIds : [];

  return (
    <section
      className="board"
      style={{ "--cols": state.board.cols, "--rows": state.board.rows } as CSSProperties}
      aria-label="Layerloom board"
    >
      {state.tiles.map((tile) => (
        <Tile
          key={tile.id}
          tile={tile}
          theme={theme}
          active={tile.id === state.activeTileId}
          broken={tile.id === brokenTileId}
          validHint={hasActiveLayeredTile && hintedIds.has(tile.id) && tile.id !== state.activeTileId}
          colorblind={colorblind}
          memoryFog={Boolean(profile.memoryFog)}
          lastRemovedIds={lastRemovedIds}
          onSelect={() => onSelect(tile.id, hintedIds.has(tile.id))}
        />
      ))}
    </section>
  );
}
