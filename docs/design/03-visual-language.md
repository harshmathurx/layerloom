# 03. Visual Language

## Direction

Layerloom should feel like a quiet loom table: measured thread lines, translucent tiles, and exact ink marks. The product should be memorable through restraint and interaction, not through decorative volume.

Reference language:

```
Material: translucent film, woven thread, warm paper, etched ink
Mood: focused, clever, composed
Gesture: select, align, peel, reveal
```

## Color Tokens

Keep the system under 18 color tokens. Theme palettes still provide per-puzzle accents; these tokens define the shell.

```
--color-paper:        #f6f0e4
--color-paper-warm:   #eee1c8
--color-table:        #d8ded2
--color-table-ink:    #172124
--color-ink:          #101719
--color-ink-muted:    #53605e
--color-line:         #b6b2a3
--color-sheet:        rgba(255, 252, 240, 0.78)
--color-sheet-deep:   rgba(238, 225, 200, 0.82)
--color-active:       #111719
--color-success:      #2f7f73
--color-warning:      #b86a33
--color-danger:       #a4483d
--color-focus:        #2457c5
--color-share:        #fff8df
--color-shadow:       rgba(16, 23, 25, 0.18)
```

Theme accent mapping:

```
--theme-ground: theme.palette[0]
--theme-primary: theme.palette[1]
--theme-secondary: theme.palette[2]
--theme-tertiary: theme.palette[3]
--theme-flash: theme.palette[4]
```

Rules:

- Never use a one-note palette across the shell.
- Theme color may enrich tile content and progress, but the shell remains stable.
- State colors are secondary to shape, icon, and text.

## Typography

Use available system fonts unless a webfont is deliberately added later.

Tokens:

```
--font-ui: Inter, ui-sans-serif, system-ui, sans-serif
--font-display: ui-serif, Georgia, "Times New Roman", serif
--font-mono: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace
```

Scale:

```
label:     11px / 1.1 / 800 / uppercase
body-sm:   13px / 1.35 / 600
body:      15px / 1.45 / 500
metric:    22px / 1.0 / 850
title:     34px / 0.95 / 780
display:   48px / 0.92 / 760
```

Rules:

- Letter spacing is 0 unless uppercase labels require subtle positive tracking.
- No viewport-based font scaling.
- Use mono for seed/date, share output, and exact difficulty numbers.
- Use display serif sparingly for the brand and completion moment.

## Spacing

```
--space-1: 4px
--space-2: 8px
--space-3: 12px
--space-4: 16px
--space-5: 20px
--space-6: 24px
--space-8: 32px
--space-10: 40px
```

Rules:

- Board gaps stay compact: 4-9px based on viewport.
- Panel spacing uses 12px internal rhythm.
- No nested visual cards.
- Stable dimensions for HUD metrics, icon buttons, board grid, and tiles.

## Shape And Surface

Radii:

```
tile:       6px desktop, 5px mobile
button:     7px
panel:      8px
stage:      8px
```

Surface treatments:

- App shell: calm woven canvas, no ornamental blobs or glow fields.
- Board stage: loom frame with faint warp/weft measurement lines.
- Tile: translucent sheet with one crisp registration cue.
- Cleared tile: empty sheet slot, not removed from layout.
- Share result: printed receipt/slip, mono type, compact score stamp.

Restraint rules:

- One visual effect per surface.
- No sparkle iconography.
- No radial color blooms behind the interface.
- Theme color appears as accent and content, not as full-page atmosphere.

## Motion

Tokens:

```
--motion-fast:      120ms
--motion-base:      180ms
--motion-layer:     420ms
--motion-complete:  900ms
--ease-out:         cubic-bezier(0.16, 1, 0.3, 1)
--ease-standard:    cubic-bezier(0.2, 0, 0, 1)
```

Motion meanings:

- Hover/focus: small lift, never layout shift.
- Active: slow registration pulse.
- Valid match: layer dissolves/peels, score pops once.
- Invalid: active line breaks, no aggressive shake.
- Complete: table receives a brief radial sweep from theme accents.

Reduced motion:

- Disable pulses and sweeps.
- Keep instant state changes and opacity transitions under 100ms.

## Logo

Compact SVG mark:

```svg
<svg width="64" height="64" viewBox="0 0 64 64" role="img" aria-label="Layerloom">
  <rect x="10" y="14" width="36" height="36" rx="6" fill="#f6f0e4" stroke="#101719" stroke-width="2"/>
  <rect x="18" y="10" width="36" height="36" rx="6" fill="#eee1c8" fill-opacity=".78" stroke="#101719" stroke-width="2"/>
  <path d="M24 28c7-10 17-10 24 0M24 36c7 10 17 10 24 0" fill="none" stroke="#2f7f73" stroke-width="3" stroke-linecap="round"/>
  <circle cx="36" cy="32" r="3" fill="#b86a33"/>
</svg>
```

Usage:

- HUD mark: 36px.
- Favicon/app icon: render on warm paper background.
- Do not use the mark as a repeating background pattern.
