import type { GameState, StoredStats } from "../lib/types";

interface StatsPanelProps {
  state: GameState;
  stats: StoredStats;
}

export function StatsPanel({ state, stats }: StatsPanelProps) {
  const clearedTiles = state.tiles.filter((tile) => tile.layers.length === 0).length;
  const progress = Math.round((clearedTiles / state.tiles.length) * 100);

  return (
    <aside className="side-panel stats-panel">
      <h2>Run</h2>
      <div className="stat-grid">
        <span>Progress</span>
        <strong>{progress}%</strong>
        <span>Score</span>
        <strong>{state.score}</strong>
        <span>Current Chain</span>
        <strong>{state.currentCombo}</strong>
        <span>Best Chain</span>
        <strong>{state.longestCombo}</strong>
      </div>
      <h2>Record</h2>
      <div className="stat-grid">
        <span>Played</span>
        <strong>{stats.played}</strong>
        <span>Completed</span>
        <strong>{stats.completed}</strong>
        <span>Streak</span>
        <strong>{stats.streak}</strong>
        <span>Best Score</span>
        <strong>{stats.bestScore}</strong>
        <span>Best Chain</span>
        <strong>{stats.bestCombo}</strong>
      </div>
    </aside>
  );
}
