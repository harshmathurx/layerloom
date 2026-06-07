export type GameMode =
  | "calm"
  | "classic"
  | "expert"
  | "grandmaster"
  | "chaos"
  | "memory-fog"
  | "lockstep"
  | "blitz"
  | "perfect-route";

export type LayerCategory =
  | "texture"
  | "shape"
  | "symbol"
  | "corner"
  | "line"
  | "dot"
  | "ring"
  | "mark"
  | "border"
  | "cutout";

export interface LayerInstance {
  id: string;
  category: LayerCategory;
  motif: string;
  color: string;
  cue: string;
  contrast: number;
  requiredMatches?: number;
  hits?: number;
}

export interface TileModel {
  id: string;
  row: number;
  col: number;
  layers: LayerInstance[];
  initialLayerCount: number;
  bridge: boolean;
  decoy: boolean;
}

export interface PuzzleSeed {
  date: string;
  mode: GameMode;
  themeId: string;
  difficulty: string;
  cols: number;
  rows: number;
}

export interface PuzzleBoard {
  id: string;
  seed: PuzzleSeed;
  cols: number;
  rows: number;
  themeId: string;
  mode: GameMode;
  tiles: TileModel[];
  solutionRoute: string[];
  metrics: SolverMetrics;
}

export interface ThemeGrammar {
  id: string;
  name: string;
  description: string;
  backgroundFamily: string;
  primaryShapeFamily: string[];
  secondarySymbolFamily: string[];
  borderMotifFamily: string[];
  lineVocabulary: string[];
  dotVocabulary: string[];
  ringVocabulary: string[];
  textureVocabulary: string[];
  symmetryRules: string[];
  densityRules: string[];
  contrastRange: [number, number];
  animationPersonality: "soft" | "crisp" | "elastic" | "glow" | "ceramic";
  palette: string[];
  ink: string;
  surface: string;
}

export interface DifficultyProfile {
  id: GameMode;
  label: string;
  cols: number;
  rows: number;
  layersPerTile: number;
  hints: "on" | "delayed" | "off";
  visualDecoys: number;
  rareBridgeEvery: number;
  mistakeLimit?: number;
  mutationEvery?: number;
  timedSeconds?: number;
  lockstep?: boolean;
  memoryFog?: boolean;
  targetCombo: [number, number];
}

export interface SolverMetrics {
  possible: boolean;
  trivial: boolean;
  maxComboEstimate: number;
  averageLegalMoves: number;
  deadEndRisk: number;
  branchingFactor: number;
  lookaheadDepth: number;
  decoySimilarity: number;
  bridgeTiles: number;
  rareLayers: number;
  randomClearRate: number;
  rejectionReasons: string[];
}

export interface MoveResult {
  kind: "anchor" | "valid" | "invalid" | "complete";
  sharedLayerIds: string[];
  clearedTileIds: string[];
  scoreDelta: number;
}

export interface GameSnapshot {
  tiles: TileModel[];
  activeTileId?: string;
  currentCombo: number;
  longestCombo: number;
  score: number;
  mistakes: number;
  clearedLayerIds: string[];
}

export interface GameState extends GameSnapshot {
  board: PuzzleBoard;
  history: GameSnapshot[];
  completed: boolean;
  startedAt: number;
  lastMove?: MoveResult;
}

export interface StoredStats {
  played: number;
  completed: number;
  streak: number;
  bestCombo: number;
  bestScore: number;
  lastCompletionDate?: string;
  badges: string[];
}
