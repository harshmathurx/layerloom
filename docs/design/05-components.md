# 05. Components

## Primary Domain Artifact: Layered Acetate Tile

This is not a card. It is not a button styled to look interesting. It is a **stacked acetate color-separation film** — the physical object that the product digitizes. The form signatures of that object are: translucency, registered marks, physical stack depth, and the act of peeling one sheet from another.

```
Physical reference:   color separation proof sheet / acetate film overlay
Purpose:              holds and reveals stacked visual layers; drives chain mechanic
Form signatures:
  Translucency:       background gradient reads as semi-transparent surface
  Stack depth:        drop shadow offset scales with initialLayerCount (2–5px)
  Registration marks: printed layer marks are crisp, never decorative
  Cleared slot:       tile does not disappear — it becomes an empty ghost, grid intact

Content zones:
  Surface:            tile background (theme surface color)
  Layer marks:        SVG paths — the actual game-critical information
  Registration corner: bridge indicator (vermillion-tinted dot, top-right)
  Cue strip:          layer cues available to screen readers, colorblind mode

Materials:
  Fresh:      warm surface with translucency overlay, inset top-highlight
  Active:     dark registration edge (--color-ink), internal glow (theme primary)
  Hint:       etched dashed inset border, NOT an outer highlight ring
  Cleared:    empty ghost — low opacity, dashed border, inset shadow
  Broken:     danger-color border flash, 520ms

Wear and life:
  fresh → active → matched → partially-cleared → cleared ghost
  Bridge tile acquires a vermillion registration mark on issue.
  Cleared tile retains its grid slot — the empty slot IS the board.

Interaction (the signature moment):
  Valid match → shared layer paths animate: translateY(-3px) scale(1.06) + opacity 0 over 420ms
  This is layer-dissolve. It is the product's signature animation.
  All other tile animations are invisible by comparison. That asymmetry is intentional.

Responsive:
  Desktop min: 54px square
  Mobile min: 42px square, 36px absolute floor
  Radius: 6px desktop, 5px mobile

Accessibility:
  role="button"
  aria-label: "[bridge/decoy] Tile row X col Y, N layers: [category cue, category cue]"
  Cleared: "Cleared tile row X col Y"
  Focus ring: 2px offset, --color-focus, stronger than hover
  State must not depend on hue alone — shape, border style, and opacity carry state
```

---

## States Reference

| State | Border | Background | Shadow | Motion |
|---|---|---|---|---|
| Fresh | 1px rgba(28,20,16,0.28) | translucent film over surface | stack offset | none |
| Hover/focus | 1px rgba(28,20,16,0.50) | same | same | translateY(-2px) |
| Active | 2px --color-ink | internal glow (theme primary) | stack + glow | pulse-edge 180ms |
| Hint | dashed 1.5px theme-secondary inset | same | same | none |
| Cleared | dashed 1px rgba(28,20,16,0.12) | ghost surface, 0.16 opacity | inset shadow | cleared-fade 320ms |
| Broken | 2px --color-danger flash | same | same | border-flash 520ms |
| Bridge | fresh + vermillion dot in corner | same | same | none |
| Decoy | quieter substrate tint | same | same | no route glow |
| Fog | top layers fade (index ≥ 3) | same | same | none |

---

## Board Stage

Purpose: the physical work surface that holds the grid.

```
Visual:
  Background:   --color-paper-warm (#FFF4D6) — lightbox amber glow
  Border:       1px rgba(28,20,16,0.14)
  Inner guide:  repeating registration grid at 1px, very low opacity
  Shadow:       inset 0 2px 8px rgba(28,20,16,0.08)
  One effect:   the warm glow. No grain, no outer glow, no gradient overlays.

Sizing:
  Padding:      8–12px
  Max width:    760px desktop
  Mobile:       100% width

States:
  Active:       normal
  Complete:     brief registration sweep — theme accent arc across board, 900ms
  Locked:       opacity unchanged; cursor: not-allowed on tiles; status communicates lock
```

---

## HUD

Purpose: brand identity, puzzle ID, high-value metrics, and actions. Never competes with the board.

Structure:
```
[Brand block]  [Metrics strip]  [Action buttons]
Brand:         Mark (36px) + "Layerloom" (heading, Fraunces) + mode/date (mono label)
Metrics strip: fixed grid — Chain | Score | Hints (+ Time, Mistakes when mode requires)
Actions:       icon buttons — Hint, Undo, New puzzle
```

Metric cell:
```
Label:    11px / uppercase / mono / --color-ink-dim
Value:    22px / mono / --color-ink
Updated:  one brief counter-pop scale (0.94 → 1.06 → 1.0), 180ms
Critical: Time ≤15s or Mistakes left = 1 → --color-warning text + warning border on cell
```

Rules:
- Metric cells have fixed dimensions. Numbers do not reflow adjacent cells.
- Time and Mistakes render only when the active mode uses them.
- Hint button disabled state: opacity 0.36 + cursor: not-allowed, not hidden.

---

## Buttons

Icon button (Hint, Undo, New puzzle):
```
Size:         40×40px (38px at mobile ≤520px)
Shape:        6px radius
Background:   --color-paper, border rgba(28,20,16,0.18)
Shadow:       0 2px 0 rgba(28,20,16,0.14)
Hover:        translateY(-1px), shadow increase
Focus ring:   2px --color-focus, 2px offset
Disabled:     opacity 0.36
```

Text button (Copy result, New board, Instructions):
```
Size:         100% width, 42px min-height
Typography:   13px / 700 / Inter
```

---

## Setup Panel

Controls: Mode select, Theme select, Colorblind cues toggle.

Select:
```
Height:   38px
Radius:   7px
Padding:  0 34px 0 10px
Focus:    --color-focus ring
```

Toggle (colorblind cues):
```
Full label row is clickable (label wraps input)
Checkbox visible, accent-color: --color-success
Min-height: 40px
```

Rules:
- Use native select elements. Custom menus require full keyboard support before replacing.
- Mode/theme change regenerates the board immediately. No confirmation on first change.

---

## Progress Meter

Purpose: percentage of board cleared.

```
Visual:
  Height:    5px
  Radius:    99px (pill)
  Track:     rgba(28,20,16,0.10)
  Fill:      linear-gradient(90deg, --theme-primary, --theme-secondary, --theme-tertiary)
  Transition: width 280ms ease-standard

Accessibility:
  role="progressbar"
  aria-label="Board cleared"
  aria-valuenow=[percent]
  aria-valuemin=0
  aria-valuemax=100
```

---

## Status Line

Purpose: the coaching voice of the game. It confirms what just happened and implies what to do next.

```
Layout:    grid — [status label] [guidance] [metrics meta]
           On mobile: single column, stacked
Min-height: 48px
Border:    left 4px, --theme-secondary color
Background: --color-paper
Typography:
  Status label: 14px / 900 / Inter — the primary reading element
  Guidance:     13px / 450 / Inter / --color-ink-muted
  Metrics meta: 11px / 700 / mono / --color-ink-dim
```

Locked state: left border shifts to `--color-warning`.

---

## Completion Panel

Purpose: the result artifact — score, actions, and share.

```
Layout:    two-column (left: result copy; right: actions)
           Mobile: single column
Typography:
  Kicker:     11px / 900 / mono / uppercase / --color-brand (vermillion)
  Heading:    48px / 600 / Fraunces — "31-thread clear"
  Body:       13px / mono / --color-ink-muted
Border:    1px with theme-primary tint
Background: light theme-primary wash (≤12% mix with --color-paper)
Animation: rise 360ms ease-out
```

The completion heading in Fraunces at 48px is the visual payoff for the session. It earns the display typeface.

---

## Share Result

Form: a printed proof slip, not a generic `<pre>` block.

```
Background: --color-share (#FFF8DF)
Border:     1px dashed rgba(28,20,16,0.18) — score card edge
Typography: mono throughout
Layout:     compact — mode line, stats line, theme line
Padding:    10–12px
```

States:
- In progress: panel is quiet, border is muted
- Complete: border uses theme-primary tint, copy action is prominent
- Copied: "Copied" replaces button label, live region announces for screen readers
- Copy failed: "Could not copy. Select the text instead."

---

## Empty States

The board never shows a generic spinner or skeleton on first load — it is generated synchronously. If loading is added later: show a faint registration grid of blank sheet slots, not a spinner-first screen. The empty grid communicates the product's visual language before a tile appears.

---

**Quality gates:**
- [ ] Domain artifact spec uses the prescribed template (physical reference, content zones, materials, states, interaction, responsive, accessibility).
- [ ] Every component has focus/keyboard behavior specified.
- [ ] Touch targets meet 40px minimum (44px preferred).
- [ ] Screen reader behavior specified for tile states.
- [ ] Signature moment (layer dissolve) is identified and differentiated from all other motion.
- [ ] Completion heading explicitly uses the display typeface at display scale — this is where Fraunces earns its place.
