# 07. Ship

## Design Handoff Contract

Design owns:

- Tokens in `03-visual-language.md`.
- Component states in `05-components.md`.
- Copy in `04-voice-and-tone.md`.
- Accessibility expectations in `06-validation.md`.

Engineering owns:

- Performance.
- Generated SVG correctness.
- Game-state edge cases.
- Responsive implementation.
- Browser behavior of native controls.

Negotiable:

- Exact shadow values if contrast and hierarchy hold.
- Animation timing within token ranges.
- Panel breakpoint values if board priority is preserved.

Non-negotiable:

- Board-first structure.
- Color not being the only game-state cue.
- Stable board dimensions.
- Reduced motion support.
- Mobile 360px playability.

## Phase 1: Redesign Implementation

Scope:

- Replace shell, HUD, board stage, panels, and tile styling.
- Keep game logic unchanged.
- Add missing UI states needed by the docs: copy feedback, progressbar semantics, reduced motion.
- Preserve current tests and update CSS test expectations only if the board remains playable.

Files likely touched:

- `src/App.tsx`
- `src/styles.css`
- `src/components/GameHUD.tsx`
- `src/components/Tile.tsx`
- `src/components/ShareResult.tsx`
- Potentially tests under `src/test/`

Definition of done:

- `npm test` passes.
- `npm run build` passes.
- Mobile board remains 100% width under 520px.
- Keyboard focus is visible.
- Colorblind cues still work.
- No new route or landing page.

## Phase 2: Validation Enhancements

Unlock criteria:

- Phase 1 implemented.
- Manual play checks completed.

Scope:

- Add better first-run hint behavior if research shows confusion.
- Add live copy status.
- Improve share output format.
- Add optional help drawer if first-play rule comprehension fails.

## Phase 3: Product Depth

Candidates:

- Puzzle archive.
- Mode grouping by player intent: Relax, Daily, Hard, Experimental.
- Theme preview tray with swatches and motif samples.
- Endgame summary with route quality.
- Local badges if they reinforce replay.

Not candidates now:

- Marketing landing page.
- Account system.
- Multiplayer.
- Heavy tutorial.
- Decorative illustration system unrelated to tiles.

## QA Bar

Before shipping:

- Every UI string follows `04-voice-and-tone.md`.
- Every recurring element maps to a component in `05-components.md`.
- All color values are tokens or theme palette values.
- Board and tile dimensions are stable under hover/focus.
- No nested visual cards.
- No text overlap at tested widths.
- Reduced motion checked.
- Clipboard failure handled.
- Existing engine behavior unchanged.

## Risks

- Richer tile styling could reduce scan speed. Validate with first valid move time.
- Theme palettes could conflict with shell tokens. Keep shell stable and use accents locally.
- More tactile surfaces could become visual noise. Remove any texture that does not communicate layer, surface, or state.
- Native selects may look less bespoke. Keep them until custom controls are fully accessible.

