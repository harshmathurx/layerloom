import type { LayerCategory, ThemeGrammar } from "./types";

export const layerCategories: LayerCategory[] = [
  "texture",
  "shape",
  "symbol",
  "corner",
  "line",
  "dot",
  "ring",
  "mark",
  "border",
  "cutout"
];

export function layerCue(grammar: ThemeGrammar, category: LayerCategory, index: number): string {
  const vocabularies: Record<LayerCategory, string[]> = {
    texture: grammar.textureVocabulary,
    shape: grammar.primaryShapeFamily,
    symbol: grammar.secondarySymbolFamily,
    corner: grammar.secondarySymbolFamily,
    line: grammar.lineVocabulary,
    dot: grammar.dotVocabulary,
    ring: grammar.ringVocabulary,
    mark: grammar.lineVocabulary,
    border: grammar.borderMotifFamily,
    cutout: grammar.primaryShapeFamily
  };
  const list = vocabularies[category];
  return list[index % list.length];
}

export function categoryWeight(category: LayerCategory): number {
  return {
    texture: 0.75,
    shape: 1,
    symbol: 0.9,
    corner: 0.85,
    line: 0.8,
    dot: 0.75,
    ring: 0.85,
    mark: 0.8,
    border: 0.75,
    cutout: 0.9
  }[category];
}

export function contrastFor(grammar: ThemeGrammar, ratio: number): number {
  const [min, max] = grammar.contrastRange;
  return min + (max - min) * ratio;
}
