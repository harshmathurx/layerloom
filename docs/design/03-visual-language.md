# 03. Visual Language

## Direction

A printmaker's registration table. The board is a proofing lightbox: warm, backlit, exact. Tiles are acetate color separation films — translucent, stacked, carrying precise printed marks. The brand is the press mark.

```
Material:   acetate film · cotton paper · letterpress ink · registration grid
Mood:       focused · precise · crafted · quiet
Gesture:    peel · align · register · reveal
```

This is not a dark-mode game. It is not a clean flat-white productivity tool. It is the warm, specific amber of a lightbox in a printmaker's studio — a surface that exists because it makes marks readable.

---

## Color

The palette has one brave choice: **press vermillion** (`#C23B28`). This is the accent. It is the color of the letterpress proof mark — specific, historical, absent from the puzzle game category. It appears on the brand mark, the mode indicator, the active tile edge in game chrome, and the completion registration sweep. It is used precisely and never as atmosphere.

```
Shell tokens:
--color-paper:        #F7F2E9   cotton paper — warm, toothy, not beige
--color-paper-warm:   #FFF4D6   lightbox glow — amber of backlit paper
--color-table:        #E0D8CC   studio surface — aged desk
--color-table-ink:    #1C1410   letterpress charcoal
--color-ink:          #1C1410   deep warm ink — not cold black
--color-ink-muted:    #7A6B5E   warm mid — receding text
--color-ink-dim:      #A8978C   warm placeholder — registration note
--color-line:         #C2B6A6   registration guide — printed rule
--color-sheet:        rgba(255, 248, 220, 0.82)   lightbox paper
--color-active:       #1C1410

--color-brand:        #C23B28   press vermillion — THE accent
--color-success:      #3D7A5E   registration green
--color-warning:      #B86830   amber proof mark
--color-danger:       #9B3020   failed registration — deep press red
--color-focus:        #2457C5   blue registration dot
--color-shadow:       rgba(28, 20, 16, 0.14)
```

Mode edge colors (the top border and state accent of the game console):

```
easy:    --mode-edge: #3D7A5E   registration green
medium:  --mode-edge: #B86830   amber
hard:    --mode-edge: #9B3020   press red
```

Why vermillion and not the safe category default (blue):
- Every word/connection puzzle uses blue or neutral.
- Vermillion creates tension with the warm paper background without overpowering it.
- At small sizes (brand mark node, mode dot) it is unmistakable.
- It reads as a craftsperson's mark — not a tech product's primary.

Color usage rules:
- Shell tokens define the chrome. Theme palettes define tile content and progress only.
- State colors are secondary to shape, motif, and text — never the sole state signal.
- Brand vermillion appears on at most 2 surfaces per viewport simultaneously.
- No radial color blooms behind the interface. No full-page atmospheric tinting.

Contrast requirements (WCAG AA):
- `--color-ink` on `--color-paper`: ≥ 9:1 ✓
- `--color-ink-muted` on `--color-paper`: ≥ 4.5:1 — verify
- `--color-brand` on `--color-paper`: ≥ 4.5:1 — verify at all use sizes
- All tile state differences must pass in grayscale simulation.

---

## Typography

The display face is the product's voice made visible. Layerloom uses **Fraunces** — a variable optical-size serif designed for editorial printing. At large sizes, Fraunces has refined ball terminals, high optical contrast, and a quality that reads as designed artifact rather than web component. It is loaded as a Google Font. The pairing with Inter creates genuine contrast: printed title against functional interface.

```
--font-display:  "Fraunces", Georgia, "Times New Roman", serif
--font-ui:       Inter, ui-sans-serif, system-ui, -apple-system, sans-serif
--font-mono:     "SF Mono", SFMono-Regular, ui-monospace, Menlo, Consolas, monospace
```

Scale:

```
label:      11px / 1.1 / 700 / uppercase / +0.06em tracking
body-sm:    13px / 1.35 / 450
body:       15px / 1.5  / 450
metric:     22px / 1.0  / 700 / mono
heading:    32px / 0.98 / 600 / display
display:    48px / 0.93 / 600 / display
```

Display-to-body ratio: 48 ÷ 15 = **3.2:1** — dramatic hierarchy, not gradual.

Fraunces usage:
- Game title "Layerloom" in HUD: `heading` scale.
- Completion heading (e.g., "31-thread clear"): `display` scale.
- Board theme name: `heading` scale.
- Everywhere else: Inter.

Mono usage:
- Seed date and mode run ID.
- All numeric metrics (chain, score, hints, time).
- Share result output.
- Solver metrics in Run panel.

Rules:
- No viewport-based font scaling.
- Uppercase labels carry `+0.06em` tracking only — not body text.
- Metric numerals are always mono to prevent layout shift when numbers increment.

---

## Spacing

Base unit: 4px.

```
--space-1:   4px
--space-2:   8px
--space-3:   12px
--space-4:   16px
--space-5:   20px
--space-6:   24px
--space-8:   32px
--space-10:  40px
```

Rules:
- Board tile gap: 7–9px desktop, 4–5px mobile.
- Panel internal rhythm: 12px between grouped elements.
- No nested visual cards — panels are one level deep.
- HUD metrics use fixed-width cells; numbers do not reflow neighboring elements.

---

## Shape and Surface

Radii:

```
tile:     6px desktop / 5px mobile
button:   6px
panel:    8px
stage:    10px
input:    7px
```

Radius is precise, not expressive. No pill shapes. Nothing approaches zero (cold, technical) or 16px+ (playful). Layerloom lives in the range that reads as "manufactured object."

Surface treatments:

```
App shell:     warm cotton paper — #F7F2E9 with no ornamental effects
Board stage:   lightbox amber — #FFF4D6, inset shadow, fine registration grid
               One effect: the warm glow. Nothing else.
Tile (fresh):  translucent sheet over tile surface — precise printed marks
               One effect: the printed-film opacity overlay. Nothing else.
Tile (cleared): empty sheet slot — translucent ghost, grid preserved
               Communicates "this slot is cleared" without disappearing
Side panel:    paper surface — #F7F2E9, left border in mode-edge color
Share result:  proof slip — #FFF8DF background, mono type, compact
```

Restraint rules (from principle 5):
- One visual effect per surface.
- Grain: only if it communicates texture, not decoration.
- Shadow: one direction, tinted warm (`--color-shadow`), not cold gray.
- No blobs, glows, mesh gradients, or radial atmospheric effects behind chrome.

---

## Elevation

Two levels only:

```
Level 0:  flat — panels, labels, inputs on paper surface
Level 1:  raised — game console on table surface
          box-shadow: 0 2px 0 var(--color-shadow), 0 12px 32px rgba(28,20,16,0.10)

Tile base shadow (communicates physical stack height):
          box-shadow: [stack]px [stack]px 0 rgba(28,20,16,0.28)
          where [stack] scales with initialLayerCount (2–5px)

Active tile elevation:
          translateY(-2px) — physical lift off the surface
          No shadow increase — the lift communicates enough
```

---

## Motion

```
--motion-fast:      120ms
--motion-base:      180ms
--motion-layer:     420ms
--motion-complete:  900ms
--ease-out:         cubic-bezier(0.16, 1, 0.3, 1)
--ease-standard:    cubic-bezier(0.2, 0, 0, 1)
```

Motion meanings:

```
Hover / focus:    2px translateY — physical lift, 120ms ease-out
Active pulse:     none by default; only a strong border change
Valid match:      layer-dissolve at 420ms — this is the signature motion
Invalid move:     border flash at 520ms — break, not alarm
Completion:       registration sweep across board stage, 900ms — one breath
```

The layer dissolve is the one motion that receives disproportionate design investment. It should feel like acetate film being lifted off a surface, not a fade-out. It uses `translateY(-3px) scale(1.06)` combined with opacity-out. Every other animation is invisible by comparison — that asymmetry is intentional.

Reduced motion: disable layer-dissolve and completion sweep. Keep instant state changes (border, opacity) at ≤80ms.

---

## Brand Mark

The mark is two offset rectangles (representing stacked tiles) with a printed thread curve and a vermillion registration node.

```svg
<svg width="64" height="64" viewBox="0 0 64 64" role="img" aria-label="Layerloom">
  <rect x="10" y="14" width="36" height="36" rx="6"
        fill="#F7F2E9" stroke="#1C1410" stroke-width="2"/>
  <rect x="18" y="10" width="36" height="36" rx="6"
        fill="#FFF4D6" fill-opacity=".80" stroke="#1C1410" stroke-width="2"/>
  <path d="M24 28c7-10 17-10 24 0M24 36c7 10 17 10 24 0"
        fill="none" stroke="#3D7A5E" stroke-width="3" stroke-linecap="round"/>
  <circle cx="36" cy="32" r="3.5" fill="#C23B28"/>
</svg>
```

The vermillion dot is the registration mark — the point where the layers align. This is the brand's visual identity at small sizes.

Usage: 36px in HUD. Favicon renders on `--color-paper` background.

---

**Quality gates:**
- [ ] All contrast ratios documented and verified AA compliant.
- [ ] Color token count ≤ 18.
- [ ] Brand accent (`--color-brand`) cannot be described as "safe for the category."
- [ ] Display typeface is specified by name, not by generic family.
- [ ] Display-to-body ratio ≥ 3:1.
- [ ] Each surface treatment lists exactly one visual effect.
- [ ] Motion meanings specify which motion is the signature and which are invisible.
