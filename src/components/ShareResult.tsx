import { useMemo, useState } from "react";
import { Clipboard } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { shareResult } from "../lib/share";
import type { GameState } from "../lib/types";

interface ShareResultProps {
  state: GameState;
}

export function ShareResult({ state }: ShareResultProps) {
  const [copyStatus, setCopyStatus] = useState<"idle" | "copied" | "failed">("idle");
  const text = useMemo(() => shareResult(state), [state]);

  async function copyText() {
    try {
      await navigator.clipboard?.writeText(text);
      setCopyStatus("copied");
      window.setTimeout(() => setCopyStatus("idle"), 1600);
    } catch {
      setCopyStatus("failed");
      window.setTimeout(() => setCopyStatus("idle"), 2200);
    }
  }

  const copyLabel = copyStatus === "copied" ? "Copied" : copyStatus === "failed" ? "Could not copy" : "Copy result";

  return (
    <Card className={state.completed ? "share-ready" : ""}>
      <CardHeader className="pb-2 pt-4 px-4">
        <CardTitle className="text-[10px] uppercase tracking-[0.1em] text-muted-foreground font-bold">Share</CardTitle>
      </CardHeader>
      <CardContent className="px-4 pb-4 pt-0 space-y-3">
        <pre
          className="font-mono text-xs leading-relaxed whitespace-pre-wrap bg-muted/60 border border-dashed rounded p-3 min-h-[80px] select-all cursor-text"
          aria-label="Share result text"
        >
          {text}
        </pre>
        <Button
          variant="outline"
          className="w-full gap-2 font-semibold text-sm h-9"
          onClick={copyText}
          aria-label="Copy result to clipboard"
        >
          <Clipboard size={15} />
          {copyLabel}
        </Button>
        {copyStatus === "failed" && (
          <p className="text-xs text-muted-foreground" role="status">
            Select the text above to copy manually.
          </p>
        )}
        <span className="sr-only" aria-live="polite">
          {copyStatus === "copied" ? "Result copied to clipboard" : copyStatus === "failed" ? "Could not copy. Select the text instead." : ""}
        </span>
      </CardContent>
    </Card>
  );
}
