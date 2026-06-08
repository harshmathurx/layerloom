import type { CSSProperties } from "react";
import type { TileModel, ThemeGrammar } from "../lib/types";

interface TileProps {
  tile: TileModel;
  theme: ThemeGrammar;
  active: boolean;
  broken: boolean;
  validHint: boolean;
  colorblind: boolean;
  memoryFog: boolean;
  lastRemovedIds: string[];
  onSelect(): void;
}

function layerClass(motif: string): string {
  return `motif-${Math.abs([...motif].reduce((sum, char) => sum + char.charCodeAt(0), 0)) % 8}`;
}

function hashValue(input: string): number {
  return Math.abs([...input].reduce((sum, char, index) => sum + char.charCodeAt(0) * (index + 3), 0));
}

function hexToRgb(hex: string): { r: number; g: number; b: number } | undefined {
  const normalized = hex.replace("#", "");
  if (!/^[\da-f]{6}$/i.test(normalized)) return undefined;
  return {
    r: Number.parseInt(normalized.slice(0, 2), 16),
    g: Number.parseInt(normalized.slice(2, 4), 16),
    b: Number.parseInt(normalized.slice(4, 6), 16)
  };
}

function luminance(hex: string): number | undefined {
  const rgb = hexToRgb(hex);
  if (!rgb) return undefined;
  const channel = (value: number) => {
    const ratio = value / 255;
    return ratio <= 0.03928 ? ratio / 12.92 : ((ratio + 0.055) / 1.055) ** 2.4;
  };
  return channel(rgb.r) * 0.2126 + channel(rgb.g) * 0.7152 + channel(rgb.b) * 0.0722;
}

function contrastRatio(a: string, b: string): number {
  const luminanceA = luminance(a);
  const luminanceB = luminance(b);
  if (luminanceA === undefined || luminanceB === undefined) return 4.5;
  const lighter = Math.max(luminanceA, luminanceB);
  const darker = Math.min(luminanceA, luminanceB);
  return (lighter + 0.05) / (darker + 0.05);
}

function readableLayerColor(color: string, theme: ThemeGrammar): string {
  return contrastRatio(color, theme.surface) < 2.2 ? theme.ink : color;
}

function petalPath(cx: number, cy: number, radius: number, points: number, twist: number) {
  return Array.from({ length: points })
    .map((_, index) => {
      const angle = (Math.PI * 2 * index) / points + twist;
      const controlAngle = angle + Math.PI / points;
      const x = cx + Math.cos(angle) * radius;
      const y = cy + Math.sin(angle) * radius;
      const c2x = cx + Math.cos(controlAngle) * radius * 1.06;
      const c2y = cy + Math.sin(controlAngle) * radius * 1.06;
      return `${index === 0 ? `M ${x} ${y}` : ""} Q ${c2x} ${c2y} ${cx + Math.cos(angle + Math.PI / points) * radius} ${cy + Math.sin(angle + Math.PI / points) * radius}`;
    })
    .join(" ");
}

export function Tile({ tile, theme, active, broken, validHint, colorblind, memoryFog, lastRemovedIds, onSelect }: TileProps) {
  const cleared = tile.layers.length === 0;
  const faded = memoryFog && !active && !cleared;
  const stackOffset = `${Math.min(5, Math.max(2, tile.initialLayerCount))}px`;
  return (
    <button
      className={[
        "tile",
        active ? "tile-active" : "",
        broken ? "tile-broken" : "",
        validHint ? "tile-hint" : "",
        cleared ? "tile-cleared" : "",
        faded ? "tile-fog" : "",
        tile.decoy ? "tile-decoy" : "",
        tile.bridge ? "tile-bridge" : ""
      ].join(" ")}
      data-layer-count={tile.layers.length}
      style={{ "--tile-surface": theme.surface, "--tile-ink": theme.ink, "--tile-stack": stackOffset } as CSSProperties}
      onClick={onSelect}
      aria-label={
        cleared
          ? `Cleared ${tile.bridge ? "bridge " : ""}tile ${tile.row + 1}, ${tile.col + 1}`
          : `${tile.bridge ? "Bridge tile" : "Tile"} ${tile.row + 1}, ${tile.col + 1}, ${tile.layers.length} visible layers: ${tile.layers
              .map((layer) => `${layer.category} ${layer.cue}`)
              .join(", ")}`
      }
    >
      <span className="tile-glow" aria-hidden="true" />
      <svg viewBox="0 0 100 100" role="presentation" aria-hidden="true">
        <rect x="6" y="6" width="88" height="88" rx="7" fill="var(--tile-surface)" />
        {tile.layers.map((layer, index) => {
          const dissolve = lastRemovedIds.includes(layer.id);
          const hash = hashValue(layer.id);
          const strokeWidth = 1.8 + (hash % 3) * 0.55;
          const inset = 12 + index * 5;
          const color = colorblind ? theme.ink : readableLayerColor(layer.color, theme);
          const common = {
            className: ["layer-shape", layerClass(layer.motif), dissolve ? "layer-dissolve" : ""].join(" "),
            stroke: color,
            fill: index % 2 === 0 ? "none" : `${color}26`,
            strokeWidth,
            strokeLinecap: "round" as const,
            strokeLinejoin: "round" as const
          };
          if (layer.category === "texture") {
            return (
              <g key={layer.id} className={common.className} stroke={color} strokeWidth="1.35" opacity="0.72">
                {Array.from({ length: 4 }).map((_, line) => (
                  <path
                    key={line}
                    d={`M${13 + line * 7} ${22 + index * 3} C${30 + line * 3} ${9 + line * 11}, ${62 - line * 4} ${42 + line * 7}, ${87 - line * 5} ${25 + line * 10}`}
                    fill="none"
                  />
                ))}
              </g>
            );
          }
          if (layer.category === "shape" || layer.category === "cutout") {
            const points = 4 + (hash % 4);
            return (
              <g key={layer.id} {...common}>
                <path d={`${petalPath(50, 50, 34 - index * 4, points, hash / 37)} Z`} />
                {layer.category === "cutout" ? <path d={`M50 ${30 + index * 3} L${63 - index} 50 L50 ${70 - index * 3} L${37 + index} 50 Z`} opacity="0.56" /> : null}
              </g>
            );
          }
          if (layer.category === "ring") {
            const radius = 32 - index * 4;
            return (
              <g key={layer.id} {...common}>
                <circle cx="50" cy="50" r={radius} />
                {Array.from({ length: 8 }).map((_, tick) => {
                  const angle = (Math.PI * 2 * tick) / 8 + hash;
                  return (
                    <path
                      key={tick}
                      d={`M${50 + Math.cos(angle) * (radius - 3)} ${50 + Math.sin(angle) * (radius - 3)} L${50 + Math.cos(angle) * (radius + 3)} ${50 + Math.sin(angle) * (radius + 3)}`}
                    />
                  );
                })}
              </g>
            );
          }
          if (layer.category === "dot") {
            return (
              <g key={layer.id} className={common.className} fill={color}>
                {Array.from({ length: 7 + index }).map((_, dot) => (
                  <circle key={dot} cx={20 + (dot % 4) * 18 + (hash % 5)} cy={25 + Math.floor(dot / 4) * 18 + (dot % 2) * 6} r={1.8 + (index % 2)} />
                ))}
              </g>
            );
          }
          if (layer.category === "corner") {
            return (
              <g key={layer.id} {...common}>
                <path d="M18 18 h18 M18 18 v18 M82 82 h-18 M82 82 v-18" />
                <path d="M82 18 h-14 M82 18 v14 M18 82 h14 M18 82 v-14" opacity="0.6" />
              </g>
            );
          }
          if (layer.category === "border") {
            return (
              <g key={layer.id} {...common}>
                <rect x={inset / 2} y={inset / 2} width={100 - inset} height={100 - inset} rx={5 + index} />
                <path d={`M${inset} ${16 + index} H${100 - inset} M${inset} ${84 - index} H${100 - inset}`} opacity="0.48" />
              </g>
            );
          }
          if (layer.category === "line" || layer.category === "mark") {
            return (
              <g key={layer.id} {...common}>
                <path d={`M18 ${28 + index * 7} C34 ${18 + (hash % 11)}, 62 ${42 - index * 2}, 82 ${25 + index * 9}`} />
                <path d={`M20 ${70 - index * 4} C36 ${54 + (hash % 9)}, 58 ${84 - index * 5}, 80 ${70 - index * 7}`} opacity="0.65" />
                {layer.category === "mark" ? <path d={`M35 ${24 + index * 7} L58 ${50} L35 ${76 - index * 5}`} opacity="0.6" /> : null}
              </g>
            );
          }
          return (
            <g key={layer.id} {...common}>
              <path d="M50 20 C62 36, 62 64, 50 80 C38 64, 38 36, 50 20 Z" />
              <path d="M34 50 H66" />
            </g>
          );
        })}
      </svg>
    </button>
  );
}
