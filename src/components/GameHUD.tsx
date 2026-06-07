import { RotateCcw, Undo2 } from "lucide-react";
import type { DifficultyProfile, GameState } from "../lib/types";

interface GameHUDProps {
  state: GameState;
  profile: DifficultyProfile;
  onUndo(): void;
  onNewPuzzle(): void;
}

export function GameHUD({ state, profile, onUndo, onNewPuzzle }: GameHUDProps) {
  const scoreUpdated = state.lastMove?.kind === "valid" || state.lastMove?.kind === "complete";

  return (
    <header className="hud">
      <div className="brand-block">
        <div className="brand-mark" aria-hidden="true">
          <span className="mark-sheet mark-sheet-a" />
          <span className="mark-sheet mark-sheet-b" />
          <span className="mark-thread" />
        </div>
        <div>
          <h1>Layerloom</h1>
          <p>
            <span>{profile.label}</span>
            <span>{state.board.seed.date}</span>
          </p>
        </div>
      </div>
      <div className="score-strip" aria-label="Run score">
        <div className={scoreUpdated ? "metric metric-pop" : "metric"}>
          <span>Score</span>
          <strong>{state.score}</strong>
        </div>
      </div>
      <div className="hud-actions">
        <button className="icon-button" onClick={onUndo} title="Undo" aria-label="Undo move" disabled={state.history.length === 0}>
          <Undo2 size={18} />
        </button>
        <button className="icon-button" onClick={onNewPuzzle} title="New puzzle" aria-label="New puzzle">
          <RotateCcw size={18} />
        </button>
      </div>
    </header>
  );
}
