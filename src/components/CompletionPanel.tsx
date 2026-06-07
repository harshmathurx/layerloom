import { useState } from "react";
import { Clipboard, RotateCcw } from "lucide-react";
import { shareResult } from "../lib/share";
import type { GameState } from "../lib/types";

interface CompletionPanelProps {
  state: GameState;
  onNewPuzzle(): void;
}

export function CompletionPanel({ state, onNewPuzzle }: CompletionPanelProps) {
  const [copyStatus, setCopyStatus] = useState<"idle" | "copied" | "failed">("idle");

  async function copyResult() {
    try {
      await navigator.clipboard?.writeText(shareResult(state));
      setCopyStatus("copied");
      window.setTimeout(() => setCopyStatus("idle"), 1600);
    } catch {
      setCopyStatus("failed");
      window.setTimeout(() => setCopyStatus("idle"), 2200);
    }
  }

  return (
    <section className="completion-panel" aria-label="Board cleared actions">
      <div>
        <span className="completion-kicker">Board lifted</span>
        <h2>{state.longestCombo}-thread clear</h2>
        <p>
          {state.score} points / Best thread {state.longestCombo}
        </p>
      </div>
      <div className="completion-actions">
        <button className="text-button completion-copy" type="button" onClick={copyResult}>
          <Clipboard size={16} />
          {copyStatus === "copied" ? "Copied" : copyStatus === "failed" ? "Could not copy" : "Copy result"}
        </button>
        <button className="text-button completion-primary" type="button" onClick={onNewPuzzle}>
          <RotateCcw size={16} />
          New board
        </button>
      </div>
    </section>
  );
}
