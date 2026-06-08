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
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { getDifficulty } from "./lib/difficulty";
import { generateDailyPuzzle, generatePuzzle } from "./lib/generator";
import { createGameState, noMovesRemain, selectTile, undo } from "./lib/gameState";
import { findFullClearRoute, legalMoveIds, sharedVisibleLayerIds } from "./lib/solver";
import { loadSettings, loadStats, recordCompletion, saveSettings } from "./lib/storage";
import { getTheme } from "./lib/themes";
import type { GameMode, GameState, StoredStats } from "./lib/types";
import "./styles.css";

const compactControlsQuery = "(max-width: 700px)";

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
  const [{ mode, themeId, colorblind, hintsEnabled }, setSettingsState] = useState(initial.settings);
  const [game, setGame] = useState<GameState>(initial.state);
  const [stats, setStats] = useState<StoredStats>(() => loadStats());
  const [controlsOpen, setControlsOpen] = useState(false);
  const [instructionsOpen, setInstructionsOpen] = useState(false);
  const [compactControls, setCompactControls] = useState(() => (typeof window === "undefined" ? false : window.matchMedia?.(compactControlsQuery).matches ?? false));
  const [brokenTileId, setBrokenTileId] = useState<string | undefined>();
  const [hintedTileIds, setHintedTileIds] = useState<string[]>([]);
  const [hintsUsed, setHintsUsed] = useState(0);
  const [hintNotice, setHintNotice] = useState<string | undefined>();
  const [timeLeft, setTimeLeft] = useState<number | undefined>(() => getDifficulty(mode).timedSeconds);
  const profile = getDifficulty(mode);
  const theme = useMemo(() => getTheme(themeId), [themeId]);
  const activeTile = game.tiles.find((tile) => tile.id === game.activeTileId);
  const legalHintIds = useMemo(() => legalMoveIds(game.tiles, game.activeTileId), [game.tiles, game.activeTileId]);
  const noMoves = noMovesRemain(game);
  const limitReached = profile.mistakeLimit !== undefined && game.mistakes >= profile.mistakeLimit;
  const timeExpired = timeLeft === 0;
  const locked = limitReached || timeExpired || noMoves;
  const hintsRemaining = Math.max(0, profile.hintLimit - hintsUsed);
  const canRequestHint = Boolean(hintsEnabled && hintsRemaining > 0 && hintedTileIds.length === 0 && activeTile && activeTile.layers.length > 0 && legalHintIds.length > 0 && !game.completed && !locked && !noMoves);
  const progress = Math.round((game.tiles.filter((tile) => tile.layers.length === 0).length / game.tiles.length) * 100);
  const hintLabel = profile.hintLimit === 1 ? "hint" : "hints";
  const boardMeta = `${game.tiles.length} tiles / ${profile.layersPerTile} layers / ${profile.hintLimit} ${hintLabel}`;
  const mistakesLeft = profile.mistakeLimit === undefined ? undefined : Math.max(0, profile.mistakeLimit - game.mistakes);
  const statusMeta = [
    timeLeft !== undefined && !game.completed ? `${timeLeft}s left` : undefined,
    mistakesLeft !== undefined && !game.completed ? `${mistakesLeft} mistakes left` : undefined,
    !game.completed ? (hintsEnabled ? `${hintsRemaining} hints left` : "hints off") : undefined
  ]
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
          : hintedTileIds.length > 0
            ? "Hint marked"
            : game.lastMove?.kind === "invalid"
              ? "False match"
            : game.lastMove?.kind === "valid" && !game.activeTileId
              ? "Thread closed"
            : game.lastMove?.kind === "valid"
              ? "Layer lifted"
                : game.activeTileId
                  ? "Thread caught"
                  : "Find the first thread";
  const guidanceText = game.completed
    ? "Start another board or copy your result."
    : timeExpired
      ? "Time is up. Start a fresh puzzle to try again."
    : limitReached
      ? "Use undo or start a fresh puzzle."
    : noMoves
      ? "No legal continuation remains. Undo the last move or start a fresh puzzle."
    : hintedTileIds.length > 0
      ? hintedTileIds.length === 1
        ? "One legal continuation is marked. The hint has been spent."
        : `${hintedTileIds.length} legal continuations are marked. The hint has been spent.`
    : hintNotice
      ? hintNotice
    : game.lastMove?.kind === "invalid"
      ? "It looked close, but the visible layer was different."
    : game.lastMove?.kind === "valid" && !game.activeTileId
      ? "That tile is cleared. Pick any remaining tile to start the next thread."
    : game.lastMove?.kind === "valid"
      ? `The thread continues from here.${game.lastMove.scoreDelta ? ` +${game.lastMove.scoreDelta} points.` : ""}`
    : game.activeTileId
      ? hintsEnabled
        ? "Choose a matching tile, or spend a hint to mark a legal continuation."
        : "Choose a tile that shares one visible layer with this one."
      : "Pick a tile. The next move has to echo one of its marks.";

  useEffect(() => {
    saveSettings({ mode, themeId, colorblind, hintsEnabled });
  }, [mode, themeId, colorblind, hintsEnabled]);

  useEffect(() => {
    const media = window.matchMedia?.(compactControlsQuery);
    if (!media) return;
    const syncCompactControls = () => setCompactControls(media.matches);
    syncCompactControls();
    media.addEventListener("change", syncCompactControls);
    return () => media.removeEventListener("change", syncCompactControls);
  }, []);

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

  function replaceSettings(next: { mode?: GameMode; themeId?: string; colorblind?: boolean; hintsEnabled?: boolean }) {
    const updated = { mode, themeId, colorblind, hintsEnabled, ...next };
    setSettingsState(updated);
    const puzzleChanged = updated.mode !== mode || updated.themeId !== themeId;
    if (puzzleChanged) {
      const board = generateDailyPuzzle(updated.mode, updated.themeId, todayISO());
      setGame(createGameState(board));
      setBrokenTileId(undefined);
      setTimeLeft(getDifficulty(updated.mode).timedSeconds);
      setHintedTileIds([]);
      setHintsUsed(0);
      setHintNotice(undefined);
    } else if (next.hintsEnabled === false) {
      setHintedTileIds([]);
      setHintNotice("Hints are off for this run.");
    }
  }

  function newPuzzle() {
    const board = generatePuzzle({ mode, themeId, date: `${todayISO()}-${Math.floor(Date.now() / 1000)}` });
    setGame(createGameState(board));
    setBrokenTileId(undefined);
    setTimeLeft(profile.timedSeconds);
    setHintedTileIds([]);
    setHintsUsed(0);
    setHintNotice(undefined);
  }

  function rankedHintIds(): string[] {
    if (!activeTile) return [];
    return legalHintIds
      .map((tileId) => {
        const tile = game.tiles.find((candidate) => candidate.id === tileId);
        if (!tile || tile.id === activeTile.id) return undefined;
        const next = selectTile(game, tileId, false);
        if (!next.completed && !findFullClearRoute(next.tiles, next.activeTileId)) return undefined;
        const sharedCount = sharedVisibleLayerIds(activeTile, tile).length;
        return { tileId, rank: sharedCount * 10 - tile.layers.length + (tile.bridge ? 1 : 0) };
      })
      .filter((item): item is { tileId: string; rank: number } => Boolean(item))
      .sort((a, b) => b.rank - a.rank || a.tileId.localeCompare(b.tileId))
      .slice(0, profile.hintRevealCount)
      .map((item) => item.tileId);
  }

  function requestHint() {
    if (!activeTile || activeTile.layers.length === 0) {
      setHintNotice("Pick a starting tile before asking for a hint.");
      return;
    }
    if (!hintsEnabled) {
      setHintNotice("Turn manual hints on in Controls to use assists.");
      return;
    }
    if (hintsRemaining <= 0) {
      setHintNotice("No hints remain on this board.");
      return;
    }
    const nextHints = rankedHintIds();
    if (nextHints.length === 0) {
      setHintNotice("No legal continuation is available from this tile.");
      return;
    }
    setHintedTileIds(nextHints);
    setHintsUsed((used) => used + 1);
    setHintNotice(undefined);
  }

  function handleUndo() {
    setGame((current) => {
      if (current.lastMove?.usedHint) {
        setHintsUsed((used) => Math.max(0, used - 1));
      }
      return undo(current);
    });
    setBrokenTileId(undefined);
    setHintedTileIds([]);
    setHintNotice(undefined);
  }

  function handleSelect(tileId: string, usedHint: boolean) {
    if (locked) return;
    const hintApplied = usedHint && hintedTileIds.includes(tileId);
    setGame((current) => {
      const next = selectTile(current, tileId, hintApplied, timeLeft);
      setBrokenTileId(next.lastMove?.kind === "invalid" ? tileId : undefined);
      return next;
    });
    setHintedTileIds([]);
    setHintNotice(undefined);
  }

  const setupPanel = controlsOpen ? (
    <Card id="controls-panel" className="setup-panel">
      <CardHeader className="pb-3 pt-4 px-4">
        <CardTitle className="text-[10px] uppercase tracking-[0.1em] text-muted-foreground font-bold">Controls</CardTitle>
      </CardHeader>
      <CardContent className="px-4 pb-4 pt-0 space-y-3">
        <ModeSelect value={mode} onChange={(nextMode) => replaceSettings({ mode: nextMode })} />
        <ThemePicker value={themeId} onChange={(nextTheme) => replaceSettings({ themeId: nextTheme })} />
        <Separator />
        <label className="toggle">
          <input type="checkbox" checked={colorblind} onChange={(event) => replaceSettings({ colorblind: event.target.checked })} />
          Colorblind cues
        </label>
        <label className="toggle">
          <input type="checkbox" checked={hintsEnabled} onChange={(event) => replaceSettings({ hintsEnabled: event.target.checked })} />
          Manual hints
        </label>
        <Separator />
        <Button
          variant="outline"
          className="w-full gap-2 font-semibold text-sm instructions-toggle"
          aria-expanded={instructionsOpen}
          aria-controls="instructions-panel"
          onClick={() => setInstructionsOpen((open) => !open)}
        >
          <BookOpen size={15} />
          {instructionsOpen ? "Hide instructions" : "Instructions"}
        </Button>
      </CardContent>
    </Card>
  ) : null;
  const secondaryPanels = controlsOpen ? (
    <>
      {instructionsOpen ? <InstructionsPanel /> : null}
      <StatsPanel state={game} stats={stats} />
      <ShareResult state={game} />
    </>
  ) : null;
  const desktopControlsPanel = controlsOpen ? (
    <div className="panel-column">
      {setupPanel}
      {secondaryPanels}
    </div>
  ) : null;
  const mobileSecondaryPanels = controlsOpen ? <div className="panel-column mobile-secondary-panels">{secondaryPanels}</div> : null;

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
      <section className="workspace">
        <div className="play-column">
          <div className="game-console">
            <div className="console-head">
              <GameHUD state={game} profile={profile} hintsEnabled={hintsEnabled} hintsUsed={hintsUsed} canRequestHint={canRequestHint} onUndo={handleUndo} onNewPuzzle={newPuzzle} onRequestHint={requestHint} />
              <div className="table-header">
                <div>
                  <span className="theme-kicker">{theme.backgroundFamily}</span>
                  <strong>{theme.name}</strong>
                  <p className="brand-line">{boardMeta}</p>
                </div>
                <Button
                  variant="ghost"
                  size="icon"
                  aria-label={controlsOpen ? "Hide controls" : "Show controls"}
                  aria-expanded={controlsOpen}
                  onClick={() => setControlsOpen((open) => !open)}
                  className="h-8 w-8 rounded"
                >
                  <SlidersHorizontal size={14} />
                </Button>
              </div>
            </div>
            {compactControls ? setupPanel : null}
            <div className="board-stage">
              <div className="stage-sheen" aria-hidden="true" />
              <Board state={game} theme={theme} profile={profile} colorblind={colorblind} brokenTileId={brokenTileId} hintedTileIds={hintedTileIds} onSelect={handleSelect} />
              <div className="chain-meter" role="progressbar" aria-label="Board cleared" aria-valuemin={0} aria-valuemax={100} aria-valuenow={progress}>
                <span />
              </div>
            </div>
            <div className="status-line" role="status">
              <span className="status-label">{statusText}</span>
              <span className="status-guide">{guidanceText}</span>
              {statusMeta ? <span className="status-meta">{statusMeta}</span> : null}
            </div>
            {game.completed ? <CompletionPanel state={game} onNewPuzzle={newPuzzle} /> : null}
            {compactControls ? mobileSecondaryPanels : null}
          </div>
        </div>
        {!compactControls ? desktopControlsPanel : null}
      </section>
    </main>
  );
}
