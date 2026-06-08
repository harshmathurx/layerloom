import { Lightbulb, RotateCcw, Undo2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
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

/** Brand mark — two offset tile rects with a thread arc and registration dot */
function BrandMark() {
  return (
    <svg
      width="28"
      height="28"
      viewBox="0 0 64 64"
      role="img"
      aria-label="Layerloom"
      className="flex-shrink-0"
    >
      <rect x="18" y="10" width="36" height="36" rx="6"
        fill="hsl(var(--muted))" stroke="hsl(var(--foreground))" strokeWidth="2.5" />
      <rect x="10" y="18" width="36" height="36" rx="6"
        fill="white" stroke="hsl(var(--foreground))" strokeWidth="2.5" />
      <path d="M18 33c8-11 18-11 26 0M18 41c8 11 18 11 26 0"
        fill="none" stroke="hsl(var(--primary))" strokeWidth="3.5" strokeLinecap="round" />
      <circle cx="36" cy="37" r="4.5" fill="hsl(var(--primary))" />
    </svg>
  );
}

export function GameHUD({ state, profile, hintsEnabled, hintsUsed, canRequestHint, onUndo, onNewPuzzle, onRequestHint }: GameHUDProps) {
  const scoreUpdated = state.lastMove?.kind === "valid" || state.lastMove?.kind === "complete";
  const threadCount = state.completed ? state.longestCombo : state.currentCombo;
  const hintsRemaining = Math.max(0, profile.hintLimit - hintsUsed);

  return (
    <header className="hud">
      {/* Brand */}
      <div className="brand-block" style={{ gap: 8 }}>
        <BrandMark />
        <div>
          <h1>Layerloom</h1>
          <p className="run-id">
            <span>{profile.label}</span>
            <span>{state.board.seed.date}</span>
          </p>
        </div>
      </div>

      {/* Metrics strip */}
      <div className={cn("run-strip", scoreUpdated && "metric-pop")} aria-label="Run identity">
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

      {/* Actions */}
      <div className="hud-actions">
        <Button
          variant="ghost"
          size="icon"
          onClick={onRequestHint}
          title={hintsEnabled ? "Reveal a legal move" : "Hints are off"}
          aria-label="Request hint"
          disabled={!canRequestHint}
          className="h-8 w-8 rounded"
        >
          <Lightbulb size={15} />
        </Button>
        <Button
          variant="ghost"
          size="icon"
          onClick={onUndo}
          title="Undo"
          aria-label="Undo move"
          disabled={state.history.length === 0}
          className="h-8 w-8 rounded"
        >
          <Undo2 size={15} />
        </Button>
        <Button
          variant="ghost"
          size="icon"
          onClick={onNewPuzzle}
          title="New puzzle"
          aria-label="New puzzle"
          className="h-8 w-8 rounded"
        >
          <RotateCcw size={15} />
        </Button>
      </div>
    </header>
  );
}
