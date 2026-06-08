import { Lightbulb, RotateCcw, Undo2 } from "lucide-react";
import type { DifficultyProfile, GameState } from "../lib/types";

interface GameHUDProps {
  state: GameState;
  profile: DifficultyProfile;
  hintsEnabled: boolean;
  hintsUsed: number;
  canRequestHint: boolean;
  onUndo(): void;
  onNewPuzzle(): void;
  onRequestHint(): void;
}

export function GameHUD({ state, profile, hintsEnabled, hintsUsed, canRequestHint, onUndo, onNewPuzzle, onRequestHint }: GameHUDProps) {
  const scoreUpdated = state.lastMove?.kind === "valid" || state.lastMove?.kind === "complete";
  const threadCount = state.completed ? state.longestCombo : state.currentCombo;
  const hintsRemaining = Math.max(0, profile.hintLimit - hintsUsed);

  return (
    <header className="hud">
      <div className="brand-block">
        <div className="brand-mark" aria-hidden="true">
          <span className="mark-node mark-node-a" />
          <span className="mark-node mark-node-b" />
          <span className="mark-node mark-node-c" />
          <span className="mark-thread mark-thread-a" />
          <span className="mark-thread mark-thread-b" />
        </div>
        <div>
          <h1>Layerloom</h1>
          <p className="run-id">
            <span>{profile.label}</span>
            <span>{state.board.seed.date}</span>
          </p>
        </div>
      </div>
      <div className={scoreUpdated ? "run-strip metric-pop" : "run-strip"} aria-label="Run identity">
        <div>
          <span>Thread</span>
          <strong>{threadCount}</strong>
        </div>
        <div>
          <span>Score</span>
          <strong>{state.score}</strong>
        </div>
        <div>
          <span>Hints</span>
          <strong>{hintsRemaining}</strong>
        </div>
      </div>
      <div className="hud-actions">
        <button className="icon-button hint-button" onClick={onRequestHint} title={hintsEnabled ? "Reveal a legal move" : "Hints are off"} aria-label="Request hint" disabled={!canRequestHint}>
          <Lightbulb size={18} />
        </button>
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
