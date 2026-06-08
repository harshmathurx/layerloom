import { useState } from "react";
import { Clipboard, RotateCcw } from "lucide-react";
import { Button } from "@/components/ui/button";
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
          {state.score} points · Best thread {state.longestCombo}
        </p>
      </div>
      <div className="completion-actions">
        <Button variant="outline" className="w-full h-10 gap-2 font-semibold" onClick={copyResult}>
          <Clipboard size={15} />
          {copyStatus === "copied" ? "Copied" : copyStatus === "failed" ? "Could not copy" : "Copy result"}
        </Button>
        <Button
          variant="default"
          className="w-full h-10 gap-2 font-semibold"
          onClick={onNewPuzzle}
        >
          <RotateCcw size={15} />
          New board
        </Button>
      </div>
    </section>
  );
}
