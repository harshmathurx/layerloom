# 00. Research

## What We Know

Layerloom is a browser puzzle game where players clear a board by selecting tiles that share visible layer attributes. The product already supports:

- Daily deterministic puzzles by date, mode, and theme.
- Generated puzzles for replay.
- Nine modes: Calm, Classic, Expert, Grandmaster, Chaos, Memory Fog, Lockstep, Blitz, Perfect Route.
- Themed visual grammars with palettes, motifs, surfaces, and animation personalities.
- Score, current combo, longest combo, mistakes, timer, stats, and share result.
- Colorblind cues using category, motif, and cue data rather than color alone.

The current UI is functional and playable. The complete redesign must make the board easier to scan, make state changes more satisfying, and give the product a distinctive identity.

## Product Hypothesis

Layerloom is for puzzle players who enjoy pattern recognition more than word trivia or reflex action. The strongest product emotion is "I can see the route now." The interface should support a loop of inspection, commitment, and release.

Emotional core:

```
Focus  ->  Read  ->  Commit  ->  Peel  ->  Share
```

The board is the product. Side panels and setup controls support the board; they should never visually compete with it.

## Register

Layerloom should use the Characterful register.

```
Density:       Sparse ...xxxx.. Dense
Expression:    Quiet ....xxxx. Loud
Risk:          Safe  .....xxx. Bold
Convention:    Novel ..xxxx... Familiar
```

Implications:

- Navigation and controls remain conventional.
- Tiles, board surface, progress, completion, and share result carry the product identity.
- The primary domain artifact is the layered translucent puzzle tile.
- Motion is part of meaning: selecting, matching, dissolving, and completing should all communicate game state.

## Audiences

### Daily Solver

Plays one puzzle per day, wants a satisfying finish, compares streaks and score. Needs immediate clarity, short sessions, and a share output that feels worth posting.

Jobs:

- Start the daily puzzle without setup friction.
- Understand the current valid chain.
- Recover from one mistake without feeling punished by UI opacity.
- Share a compact result.

### Pattern Strategist

Explores hard modes, studies board metrics, optimizes combo routes. Needs dense but legible information and reliable feedback.

Jobs:

- Compare difficulty modes quickly.
- Inspect subtle layer similarities.
- Understand why a tile is active, hinted, cleared, decoy, or bridge.
- Trust that the interface is not hiding critical information.

### Casual Explorer

Changes themes, plays relaxed modes, enjoys the visual craft. Needs inviting defaults and low pressure.

Jobs:

- Try a puzzle with no explanation wall.
- See that color is decorative, not the only signal.
- Discover themes without leaving the board.

## Research Assumptions To Validate

These are assumptions, not facts:

- Players can learn the rule through board feedback faster than through instructions.
- The current mode list is too long for first-run players unless grouped by intent.
- The most valuable stat in-session is current combo; lifetime stats are secondary.
- Theme identity matters most after the first game, not before.
- Hints should look like affordances on the tile surface, not generic outlines.
- Share text should be compact enough for social posting but expressive enough to feel branded.

## Competitive And Adjacent Landscape

The useful comparisons are not visual clones. They are product behaviors:

- Wordle: daily ritual, result sharing, restrained screen count.
- Zach Gage-style puzzles: clarity through minimal but characterful systems.
- Pattern matching games: visual scanning, fast state feedback, low explanation burden.
- Craft/material interfaces: tactile states, surfaces, layers, and physical metaphors.

Position:

Layerloom should not look like a mobile match-3 game, a generic board game, or a dashboard. It should look like a precise tabletop puzzle made from stacked printed films.

## Research Plan

Phase 1, before broad release:

- 5 moderated first-play sessions, 20 minutes each.
- 3 experienced puzzle players, 2 casual players.
- Tasks: complete Calm, switch to Classic, identify why a move is valid, enable colorblind cues, copy share result.
- Capture: time to first valid move, invalid moves before comprehension, moments of hesitation, verbal rule explanation.

Phase 2, after redesign prototype:

- Unmoderated mobile test at 360px and 390px widths.
- Compare old and new first-run comprehension.
- Heatmap or clickstream: tile selection order, setup interactions, share clicks.
- Accessibility audit: keyboard-only play, screen reader labels, reduced motion.

Success criteria:

- 80% of first-play users can explain the matching rule after 3 moves.
- Median time to first move under 12 seconds.
- No critical keyboard trap or unreadable tile state.
- Colorblind mode preserves all route information.
- Share click rate improves after completion.

