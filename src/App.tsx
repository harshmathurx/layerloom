import { useEffect, useMemo, useState } from "react";
import type { CSSProperties } from "react";
import { BookOpen, SlidersHorizontal } from "lucide-react";
import { Board } from "./components/Board";
import { CompletionPanel } from "./components/CompletionPanel";
import { ConfettiBurst } from "./components/ConfettiBurst";
import { GameHUD } from "./components/GameHUD";
import { InstructionsPanel } from "./components/InstructionsPanel";
import { ModeSelect } from "./components/ModeSelect";
import { ShareResult } from "./components/ShareResult";
import { StatsPanel } from "./components/StatsPanel";
import { ThemePicker } from "./components/ThemePicker";
import { getDifficulty } from "./lib/difficulty";
import { generateDailyPuzzle, generatePuzzle } from "./lib/generator";
import { createGameState, noMovesRemain, selectTile, undo } from "./lib/gameState";
import { loadSettings, loadStats, recordCompletion, saveSettings } from "./lib/storage";
import { getTheme } from "./lib/themes";
import type { GameMode, GameState, StoredStats } from "./lib/types";
import "./styles.css";

function todayISO(): string {
  return new Date().toISOString().slice(0, 10);
}

function initialState() {
  const settings = loadSettings();
  const board = generateDailyPuzzle(settings.mode, settings.themeId, todayISO());
  return { settings, state: createGameState(board) };
}

export default function App() {
  const [initial] = useState(() => initialState());
  const [{ mode, themeId, colorblind }, setSettingsState] = useState(initial.settings);
  const [game, setGame] = useState<GameState>(initial.state);
  const [stats, setStats] = useState<StoredStats>(() => loadStats());
  const [controlsOpen, setControlsOpen] = useState(false);
  const [instructionsOpen, setInstructionsOpen] = useState(false);
  const [brokenTileId, setBrokenTileId] = useState<string | undefined>();
  const [timeLeft, setTimeLeft] = useState<number | undefined>(() => getDifficulty(mode).timedSeconds);
  const profile = getDifficulty(mode);
  const theme = useMemo(() => getTheme(themeId), [themeId]);
  const noMoves = noMovesRemain(game);
  const limitReached = profile.mistakeLimit !== undefined && game.mistakes >= profile.mistakeLimit;
  const timeExpired = timeLeft === 0;
  const locked = limitReached || timeExpired;
  const progress = Math.round((game.tiles.filter((tile) => tile.layers.length === 0).length / game.tiles.length) * 100);
  const mistakesLeft = profile.mistakeLimit === undefined ? undefined : Math.max(0, profile.mistakeLimit - game.mistakes);
  const statusMeta = [timeLeft !== undefined && !game.completed ? `${timeLeft}s left` : undefined, mistakesLeft !== undefined && !game.completed ? `${mistakesLeft} mistakes left` : undefined]
    .filter(Boolean)
    .join(" / ");
  const statusText = game.completed
    ? "Board lifted"
    : timeExpired
      ? "Time slipped"
      : noMoves
        ? "Thread snapped"
        : limitReached
          ? "Run sealed"
          : game.lastMove?.kind === "invalid"
            ? "False match"
            : game.lastMove?.kind === "valid"
              ? "Layer lifted"
              : game.activeTileId
                ? "Thread caught"
                : "Find the first thread";
  const guidanceText = game.completed
    ? "Start another board or copy your result."
    : timeExpired || limitReached
      ? "Use undo or start a fresh puzzle."
    : noMoves
      ? "Undo the last move and choose a tile with a visible match."
    : game.lastMove?.kind === "invalid"
      ? "It looked close, but the visible layer was different."
    : game.lastMove?.kind === "valid"
      ? `The thread continues from here.${game.lastMove.scoreDelta ? ` +${game.lastMove.scoreDelta} points.` : ""}`
    : game.activeTileId
      ? "Choose a tile that shares one visible layer with this one."
      : "Pick a tile. The next move has to echo one of its marks.";

  useEffect(() => {
    saveSettings({ mode, themeId, colorblind });
  }, [mode, themeId, colorblind]);

  useEffect(() => {
    if (!profile.timedSeconds || game.completed || noMoves || limitReached || timeLeft === 0) return;
    const timer = window.setInterval(() => {
      setTimeLeft((value) => Math.max(0, (value ?? profile.timedSeconds ?? 0) - 1));
    }, 1000);
    return () => window.clearInterval(timer);
  }, [profile.timedSeconds, game.completed, noMoves, limitReached, timeLeft]);

  useEffect(() => {
    if (game.completed) {
      setStats((current) => recordCompletion(current, game.board.seed.date, game.score, game.longestCombo));
    }
  }, [game.completed]);

  function replaceSettings(next: { mode?: GameMode; themeId?: string; colorblind?: boolean }) {
    const updated = { mode, themeId, colorblind, ...next };
    setSettingsState(updated);
    const puzzleChanged = updated.mode !== mode || updated.themeId !== themeId;
    if (puzzleChanged) {
      const board = generateDailyPuzzle(updated.mode, updated.themeId, todayISO());
      setGame(createGameState(board));
      setBrokenTileId(undefined);
      setTimeLeft(getDifficulty(updated.mode).timedSeconds);
    }
  }

  function newPuzzle() {
    const board = generatePuzzle({ mode, themeId, date: `${todayISO()}-${Math.floor(Date.now() / 1000)}` });
    setGame(createGameState(board));
    setBrokenTileId(undefined);
    setTimeLeft(profile.timedSeconds);
  }

  function handleSelect(tileId: string, usedHint: boolean) {
    if (locked) return;
    setGame((current) => {
      const next = selectTile(current, tileId, usedHint);
      setBrokenTileId(next.lastMove?.kind === "invalid" ? tileId : undefined);
      return next;
    });
  }

  return (
    <main
      className={[
        "app-shell",
        `mode-${mode}`,
        controlsOpen ? "controls-open" : "",
        game.completed ? "app-complete" : "",
        locked ? "app-locked" : "",
        game.lastMove?.kind === "invalid" ? "combo-broken" : ""
      ].join(" ")}
      style={
        {
          "--theme-ground": theme.palette[0],
          "--theme-primary": theme.palette[1],
          "--theme-secondary": theme.palette[2],
          "--theme-tertiary": theme.palette[3],
          "--theme-flash": theme.palette[4],
          "--cols": game.board.cols,
          "--rows": game.board.rows,
          "--chain-progress": `${Math.min(100, Math.max(0, progress))}%`
        } as CSSProperties
      }
    >
      {game.completed ? <ConfettiBurst /> : null}
      <GameHUD state={game} profile={profile} onUndo={() => setGame((current) => undo(current))} onNewPuzzle={newPuzzle} />
      <section className="workspace">
        <div className="play-column">
          <div className="table-header">
            <div>
              <span className="theme-kicker">{theme.backgroundFamily}</span>
              <strong>{theme.name}</strong>
              <p className="brand-line">Trace the shared marks. Lift the board clean.</p>
            </div>
            <button className="icon-button controls-toggle" type="button" aria-label={controlsOpen ? "Hide controls" : "Show controls"} aria-expanded={controlsOpen} onClick={() => setControlsOpen((open) => !open)}>
              <SlidersHorizontal size={18} />
            </button>
          </div>
          <div className="board-stage">
            <div className="stage-sheen" aria-hidden="true" />
            <Board state={game} theme={theme} profile={profile} colorblind={colorblind} brokenTileId={brokenTileId} onSelect={handleSelect} />
            <div className="chain-meter" role="progressbar" aria-label="Board cleared" aria-valuemin={0} aria-valuemax={100} aria-valuenow={progress}>
              <span />
            </div>
          </div>
          <div className="status-line" role="status">
            <strong>{statusText}</strong>
            <span>{guidanceText}</span>
            {statusMeta ? <em>{statusMeta}</em> : null}
          </div>
          {game.completed ? <CompletionPanel state={game} onNewPuzzle={newPuzzle} /> : null}
        </div>
        {controlsOpen ? (
          <div className="panel-column">
            <aside className="side-panel setup-panel">
              <h2>Controls</h2>
              <div className="control-bar">
                <ModeSelect value={mode} onChange={(nextMode) => replaceSettings({ mode: nextMode })} />
                <ThemePicker value={themeId} onChange={(nextTheme) => replaceSettings({ themeId: nextTheme })} />
                <label className="toggle">
                  <input type="checkbox" checked={colorblind} onChange={(event) => replaceSettings({ colorblind: event.target.checked })} />
                  Colorblind cues
                </label>
                <button className="text-button instructions-toggle" type="button" aria-expanded={instructionsOpen} aria-controls="instructions-panel" onClick={() => setInstructionsOpen((open) => !open)}>
                  <BookOpen size={16} />
                  {instructionsOpen ? "Hide instructions" : "Instructions"}
                </button>
              </div>
            </aside>
            {instructionsOpen ? <InstructionsPanel /> : null}
            <StatsPanel state={game} stats={stats} />
            <ShareResult state={game} />
          </div>
        ) : null}
      </section>
    </main>
  );
}
