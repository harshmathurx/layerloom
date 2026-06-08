# 06. Validation

## Accessibility Requirements

Accessibility is a constraint from day one, not a compliance pass at the end. Game state must be communicated through shape, border style, and text — never through color alone.

**Keyboard:**
- Every tile is reachable by Tab and activatable by Enter or Space.
- Focus order: tiles in reading order (row-major), then controls toggle, then action buttons, then setup, then panels.
- No keyboard trap. Modal-like states (completion panel) must be Tab-navigable through and Escape-dismissable if applicable.
- Undo, New puzzle, controls toggle, mode select, theme select, colorblind toggle, and copy are all reachable.

**Screen reader:**
- Board region: `role="region"` with `aria-label="Game board"`.
- Tile labels include: row, column, visible layer count, and layer cues. Example: `"Tile row 2, col 3. 2 layers: ring halo, line wave"`.
- Cleared tile: `"Cleared tile row 2, col 3"`.
- Progress meter: `role="progressbar" aria-label="Board cleared" aria-valuenow="62"`.
- Copy action: polite live region announces "Copied" or "Could not copy" on activation.
- Completion: status region announces "Board lifted" when game completes.

**Color and contrast:**
```
--color-ink on --color-paper:         ≥ 9:1 target
--color-ink-muted on --color-paper:   ≥ 4.5:1 required
--color-brand on --color-paper:       ≥ 4.5:1 required (verify #C23B28)
Tile states in grayscale simulation:  active, hint, cleared, broken all distinguishable
```

**Motion:**
- `prefers-reduced-motion: reduce` disables layer-dissolve, completion sweep, counter-pop, and any looping animation.
- State changes (border, opacity) remain at ≤80ms — the state is communicated; only the motion is disabled.
- No auto-playing infinite animation in the idle state.

**Touch:**
- Tile min size: 42×42px, 36px absolute floor on constrained viewports.
- Control buttons: 40×40px, 44px preferred.
- No horizontal scroll at 360px.
- Controls toggle remains reachable above the fold on mobile.

---

## Heuristic Evaluation

Evaluate before each release against Nielsen's 10 heuristics. These are the two highest-risk for Layerloom:

**Visibility of system status:**
The active tile, hint tiles, legal move availability, combo state, and mistake/time pressure must all be readable without reading copy. If a player cannot identify the active tile within 1 second, this heuristic fails.

**Match between system and real world:**
The dissolve animation must match the player's mental model of "removing a layer." If it reads as "tile disappears," the match failed. Test: ask players to describe what happened to the tiles after a valid match. The answer should reference something being removed, not something vanishing.

Self-evaluation checklist:
- Board is first visual priority (squint test: board visible at 50% blur)
- Active tile distinguishable in under 1 second
- Cleared tiles look like empty slots, not disabled buttons
- Hint state looks different from active state in grayscale
- Time pressure visible only in timed modes
- No side panel element competes with the board at desktop width
- Share result readable at 360px width

---

## Usability Test Plan

Participants: 3 regular puzzle players, 2 casual mobile players. Screen via behavior (plays a daily word or logic game) not demographics.

Tasks:
1. Start the daily puzzle. Make the first valid chain.
2. Describe what made the two tiles match.
3. Make an invalid move, then recover using undo.
4. Switch from Classic to Calm mode.
5. Enable colorblind cues. Describe what changed.
6. Complete or fail a short board.
7. Copy the share result.

Observe:
- Time to first click (target: under 8 seconds)
- Time to first **valid** move (target: under 20 seconds)
- Whether players can state the matching rule after 3 moves without prompting
- Whether players misread hint as active state
- Whether players notice the side panel before the board
- Whether the layer dissolve is understood as "a mark was removed" vs "tile disappeared"

Success criteria (from `00-research.md`):
- 80% of first-play users can explain the matching rule after 3 moves
- Median time to first valid move under 20 seconds
- No player mistakes hint state for active state in consecutive sessions
- Share click rate improves vs. baseline

---

## Metrics

Product metrics:
- Daily completion rate by mode
- Median time to first valid move
- Undo rate after invalid moves (high rate → hint system should be surfaced more clearly)
- Share copy rate after completion
- New puzzle starts after completion (replay intent)
- Colorblind cue toggle rate

Quality metrics:
- Lighthouse accessibility score ≥ 90
- Keyboard-only play: complete a Calm board without mouse
- No text overflow at 360, 390, 768, 1280px
- All tile states visually distinguishable in grayscale screenshot

---

## Implementation Validation Commands

```bash
npm test
npm run build
```

Manual viewport checks required before each release:
- 360 × 740 (Android S)
- 390 × 844 (iPhone 14)
- 768 × 1024 (tablet)
- 1280 × 800 (desktop)
- 1440 × 900 (wide desktop)

Play checks per release:
- First valid chain in Calm
- Invalid move → undo recovery in Classic
- No-route state with undo available
- Blitz timer countdown to 0:00
- Grandmaster mistake counter at limit
- Colorblind cue toggle
- Board complete → copy share result
- Keyboard-only: complete 5 tiles in sequence

---

**Quality gates:**
- [ ] Every text-on-background combination has a documented contrast ratio.
- [ ] Tile states pass grayscale simulation for active, hint, cleared, broken.
- [ ] Heuristic evaluation completed on prototype before user testing.
- [ ] All play checks documented as passing before merge.
- [ ] Reduced motion verified: state changes without animation.
