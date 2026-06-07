import { useEffect, useMemo, useState } from "react";
import type { CSSProperties } from "react";
import { legalMoveIds } from "../lib/solver";
import type { DifficultyProfile, GameState, ThemeGrammar } from "../lib/types";
import { Tile } from "./Tile";

interface BoardProps {
  state: GameState;
  theme: ThemeGrammar;
  profile: DifficultyProfile;
  colorblind: boolean;
  brokenTileId?: string;
  onSelect(tileId: string, usedHint: boolean): void;
}

export function Board({ state, theme, profile, colorblind, brokenTileId, onSelect }: BoardProps) {
  const [classicHintsReady, setClassicHintsReady] = useState(profile.hints !== "delayed");
  const activeTile = state.tiles.find((tile) => tile.id === state.activeTileId);
  const hasActiveLayeredTile = Boolean(activeTile && activeTile.layers.length > 0);
  const legalIds = useMemo(() => new Set(legalMoveIds(state.tiles, state.activeTileId)), [state.tiles, state.activeTileId]);
  const hintsVisible = profile.hints === "on" || (profile.hints === "delayed" && classicHintsReady);
  const lastRemovedIds = state.lastMove?.kind === "valid" || state.lastMove?.kind === "complete" ? state.lastMove.sharedLayerIds : [];

  useEffect(() => {
    if (profile.hints !== "delayed") {
      setClassicHintsReady(profile.hints === "on");
      return;
    }
    setClassicHintsReady(false);
    const timer = window.setTimeout(() => setClassicHintsReady(true), 1400);
    return () => window.clearTimeout(timer);
  }, [state.activeTileId, state.currentCombo, profile.hints]);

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
          validHint={hasActiveLayeredTile && hintsVisible && legalIds.has(tile.id) && tile.id !== state.activeTileId}
          colorblind={colorblind}
          memoryFog={Boolean(profile.memoryFog)}
          lastRemovedIds={lastRemovedIds}
          onSelect={() => onSelect(tile.id, hintsVisible)}
        />
      ))}
    </section>
  );
}
