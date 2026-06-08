import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { getDifficulty } from "../lib/difficulty";
import type { GameState, StoredStats } from "../lib/types";

interface StatsPanelProps {
  state: GameState;
  stats: StoredStats;
}

function StatRow({ label, value }: { label: string; value: string | number }) {
  return (
    <div className="flex items-baseline justify-between gap-2">
      <span className="text-sm text-muted-foreground">{label}</span>
      <span className="font-mono text-sm font-semibold text-foreground tabular-nums">{value}</span>
    </div>
  );
}

export function StatsPanel({ state, stats }: StatsPanelProps) {
  const clearedTiles = state.tiles.filter((tile) => tile.layers.length === 0).length;
  const progress = Math.round((clearedTiles / state.tiles.length) * 100);
  const profile = getDifficulty(state.board.mode);

  return (
    <Card>
      <CardHeader className="pb-3 pt-4 px-4">
        <CardTitle className="text-[10px] uppercase tracking-[0.1em] text-muted-foreground font-bold">Run</CardTitle>
      </CardHeader>
      <CardContent className="px-4 pb-4 pt-0 space-y-1.5">
        <StatRow label="Progress"   value={`${progress}%`} />
        <StatRow label="Score"       value={state.score} />
        <StatRow label="Chain"       value={state.currentCombo} />
        <StatRow label="Best chain"  value={state.longestCombo} />
        <StatRow label="Hint limit"  value={profile.hintLimit} />
        <StatRow label="Timer"       value={profile.timedSeconds ? `${Math.floor(profile.timedSeconds / 60)}m` : "—"} />
      </CardContent>

      <Separator />

      <CardHeader className="pb-3 pt-4 px-4">
        <CardTitle className="text-[10px] uppercase tracking-[0.1em] text-muted-foreground font-bold">Record</CardTitle>
      </CardHeader>
      <CardContent className="px-4 pb-4 pt-0 space-y-1.5">
        <StatRow label="Played"      value={stats.played} />
        <StatRow label="Completed"   value={stats.completed} />
        <StatRow label="Streak"      value={stats.streak} />
        <StatRow label="Best score"  value={stats.bestScore} />
        <StatRow label="Best chain"  value={stats.bestCombo} />
      </CardContent>
    </Card>
  );
}
