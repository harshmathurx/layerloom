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

/** Proper SVG brand mark — two stacked offset tiles with a thread arc and registration node */
function BrandMark() {
  return (
    <svg
      width="34"
      height="34"
      viewBox="0 0 64 64"
      role="img"
      aria-label="Layerloom"
      className="flex-shrink-0"
    >
      {/* Back tile */}
      <rect x="18" y="10" width="36" height="36" rx="6"
        fill="hsl(var(--muted))" stroke="hsl(var(--foreground))" strokeWidth="2" />
      {/* Front tile */}
      <rect x="10" y="18" width="36" height="36" rx="6"
        fill="white" stroke="hsl(var(--foreground))" strokeWidth="2" />
      {/* Thread arc */}
      <path d="M18 33c8-11 18-11 26 0M18 41c8 11 18 11 26 0"
        fill="none" stroke="hsl(var(--primary))" strokeWidth="3" strokeLinecap="round" />
      {/* Registration node — the brand mark */}
      <circle cx="36" cy="37" r="4" fill="hsl(var(--primary))" />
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
      <div className="brand-block">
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
          variant="outline"
          size="icon"
          onClick={onRequestHint}
          title={hintsEnabled ? "Reveal a legal move" : "Hints are off"}
          aria-label="Request hint"
          disabled={!canRequestHint}
          className={cn(
            !canRequestHint && "opacity-35",
            canRequestHint && "border-[hsl(var(--primary)/0.4)] bg-[hsl(var(--primary)/0.06)] hover:bg-[hsl(var(--primary)/0.12)]"
          )}
        >
          <Lightbulb size={16} />
        </Button>
        <Button
          variant="outline"
          size="icon"
          onClick={onUndo}
          title="Undo"
          aria-label="Undo move"
          disabled={state.history.length === 0}
        >
          <Undo2 size={16} />
        </Button>
        <Button
          variant="outline"
          size="icon"
          onClick={onNewPuzzle}
          title="New puzzle"
          aria-label="New puzzle"
        >
          <RotateCcw size={16} />
        </Button>
      </div>
    </header>
  );
}
