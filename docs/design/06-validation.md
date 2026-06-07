# 06. Validation

## Accessibility Requirements

Keyboard:

- Every tile can be reached and selected by keyboard.
- Focus order follows visual board order, then setup, run, share.
- Undo, new puzzle, selects, toggle, and copy are reachable.
- No keyboard trap.

Screen reader:

- Board has an accessible label.
- Tile labels include row, column, layer count, and visible cues.
- Progress uses a progressbar or clear live label.
- Copy success/failure uses a polite live region.

Color and contrast:

- Text and controls meet WCAG AA.
- Active, hint, bridge, decoy, cleared, locked, complete states remain distinguishable in grayscale.
- Colorblind cues are not optional for correctness; the setting enhances visual density.

Motion:

- Honor `prefers-reduced-motion`.
- Reduced motion preserves state changes without pulses or sweeps.
- No infinite animation should distract from tile inspection.

Touch:

- Interactive controls should be at least 38px, preferably 44px when space permits.
- Mobile board remains playable at 360px width.
- No horizontal scrolling.

## Usability Test Plan

Participants:

- 3 regular puzzle players.
- 2 casual mobile game players.

Tasks:

1. Start the daily puzzle and make the first valid chain.
2. Explain what makes two tiles match.
3. Switch from Classic to Calm.
4. Enable colorblind cues and describe what changed.
5. Complete or fail a short board.
6. Copy share result.

Observe:

- Time to first click.
- Time to first valid move.
- Misreads of hint, active, bridge, and cleared states.
- Whether players notice the side panel before the board.
- Whether completion feels satisfying without being noisy.

## Metrics

Product metrics:

- Daily completion rate.
- Median time to first valid move.
- Completion rate by mode.
- Share copy rate after completion.
- New puzzle starts after completion.
- Colorblind cue toggle rate.
- Undo rate after invalid moves.

Quality metrics:

- Lighthouse accessibility score.
- Keyboard-only completion path verified.
- Mobile visual regression at 360, 390, 768, 1280 widths.
- No text overflow in controls or metrics.
- Build and test pass.

## Heuristic Evaluation

Use this checklist before shipping:

- The board is the first visual priority.
- Player can identify active tile in under 1 second.
- Player can identify cleared tiles without mistaking them for disabled UI.
- Hint state does not look like selection state.
- Time pressure does not dominate untimed modes.
- Theme palettes do not reduce readability.
- Side panels do not become nested cards.
- Share result remains readable at mobile width.
- Reduced motion still communicates matched layers.

## Implementation Validation

Commands:

```bash
npm test
npm run build
```

Manual viewport checks:

- 360 x 740
- 390 x 844
- 768 x 1024
- 1280 x 800
- 1440 x 900

Play checks:

- Make a valid chain in Calm.
- Make invalid move in Classic.
- Trigger no-route state with undo available.
- Test Blitz timer display.
- Test Grandmaster mistake counter.
- Toggle colorblind cues.
- Complete a board and copy result.

