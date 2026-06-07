import { useMemo, useState } from "react";
import { Clipboard } from "lucide-react";
import { shareResult } from "../lib/share";
import type { GameState } from "../lib/types";

interface ShareResultProps {
  state: GameState;
}

export function ShareResult({ state }: ShareResultProps) {
  const [copyStatus, setCopyStatus] = useState<"idle" | "copied" | "failed">("idle");
  const text = useMemo(() => shareResult(state), [state]);
  const statusLabel = copyStatus === "copied" ? "Copied" : copyStatus === "failed" ? "Could not copy" : state.completed ? "Board cleared" : "In progress";

  async function copyResult() {
    try {
      await navigator.clipboard?.writeText(text);
      setCopyStatus("copied");
      window.setTimeout(() => setCopyStatus("idle"), 1600);
    } catch {
      setCopyStatus("failed");
      window.setTimeout(() => setCopyStatus("idle"), 2200);
    }
  }

  return (
    <div className={state.completed ? "side-panel share-panel share-ready" : "side-panel share-panel"}>
      <div className="panel-heading">
        <h2>Share</h2>
        <span aria-live="polite">{statusLabel}</span>
      </div>
      <pre>{text}</pre>
      <button className="text-button" onClick={copyResult}>
        <Clipboard size={16} />
        Copy result
      </button>
    </div>
  );
}
