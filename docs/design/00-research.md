# 00. Research

## Problem Statement

Players who enjoy pattern recognition puzzles have no daily game that feels physically crafted. Wordle solved the word niche. Connections solved the category niche. The tactile, visual, chain-linking niche — where the joy is seeing a route materialise through overlapping marks — has no memorable product.

Layerloom is that product. It is not a word game in disguise. It is a spatial pattern game where the mechanic IS the visual: stacked translucent layers that share marks across tiles.

---

## Emotional Core

The one feeling the product must amplify: **"I can see it now."**

Not the satisfaction of completing a task. The specific moment of visual recognition — when overlapping marks on two tiles resolve into a navigable route. This is a focused, quiet, cerebral pleasure. It is closer to solving a cryptic crossword than to the dopamine spike of match-3. The UI must protect and reward that state of focused attention.

The player loop:

```
Focus  →  Read  →  Commit  →  Peel  →  Pause  →  See the next route
```

Every design decision serves the transition from Commit to Peel: the moment a valid chain is confirmed and a shared layer dissolves from both tiles. That is the product's signature moment.

---

## Register

Theatrical. Layerloom is a game — the UI is not a container for content, it is the content. Every surface communicates the physical metaphor of stacked printed films on a proofing lightbox.

```
Density:       Sparse  ░░░████░░  Dense
Expression:    Quiet   ░░░████░░  Loud
Convention:    Novel   ░░████░░░  Familiar
Risk:          Safe    ░░░░████░  Bold
```

Navigation, controls, and forms stay conventional (Jakob's Law). Tiles, board surface, progress, completion, and share result carry the theatrical register.

---

## Competitive Analysis

| Product | Core mechanic | Visual register | Primary failure |
|---|---|---|---|
| Wordle | word deduction | Restrained, newspaper | Not visual — no scanning pleasure |
| Connections | category grouping | Pastel category cards | Trivial visual diff, no chain physics |
| Quordle / Octordle | parallel Wordle | Dense grid, functional | Chrome of Wordle, no new feeling |
| Mahjong Solitaire | tile matching | 3D skeuomorphic | Dated rendering, no layer concept |
| Hue (color ordering) | perceptual sorting | Minimal circles | Single mechanic, no chain building |
| Tametsi (minesweeper) | logical deduction | Dense, developer-aesthetic | No visual pleasure, pure logic |

**Patterns to adopt:** Daily ritual + result sharing (Wordle). Minimal UI around a central game object (Hue). Spatial pattern over word trivia.

**Patterns to reject:** Pastel category cards that treat every state identically (Connections). Full 3D skeuomorphism that obscures layer information (Mahjong). Dashboard chrome that competes with the game surface.

**The gap:** No daily puzzle game uses translucent layer mechanics with a craft-object visual identity. The niche is empty.

---

## Research Questions

1. How do first-time players decide which tile to select first, before understanding the matching rule?
2. How quickly do players infer that "shared layer" means the visible mark — not color or shape category?
3. When a chain breaks from an invalid move, what do players assume they did wrong?
4. Do players look at the status line during active chains, or only after a match result?
5. Does the layer-dissolve animation communicate the mechanic, or does it just look like a reward?
6. How do players describe the game to someone else after 3 minutes?

---

## Insight Statements

1. First-time players need to **see** the overlap before they understand it conceptually. Explicit matching rule text is skipped; successful invalid-then-valid feedback teaches the rule.
2. Players who finish their first valid chain often replay the move mentally. The dissolve animation is the teaching moment — if it is purely cosmetic, the rule never clicks.
3. The status line is read after the move resolves, not before. Copy should confirm what happened, not prescribe the next move.
4. Players with a high scan tolerance (Pattern Strategists) want board states that differ visually without being labeled. They resent badge iconography that talks down to them.
5. The share result is a social identity artifact, not a utility. Players share when the output looks like it was designed to be shared — not like a console log.
6. Mode names (Easy/Medium/Hard) are less useful than names that signal intent: Calm, Classic, Expert.

---

## Archetypes

### The Daily Solver (primary)

Behavior: One puzzle per day. Wants to complete it, see the score, share it. Returns because the daily ritual is satisfying.
Context: Morning or commute. 5-10 minutes. Often mobile.
Primary job: Complete the daily puzzle and produce a result worth sharing.
Frustration: Unclear why a move was invalid. Losing progress without knowing how to recover.
Motivation: Streak, score comparison with yesterday's self.
Tolerance: Low. If the board is unreadable, they stop.
Quote: "I just want to know what I did wrong and keep going."

**Design decisions resolve in favor of the Daily Solver.** When the Pattern Strategist's information density conflicts with the Daily Solver's scan speed, scan speed wins.

### The Pattern Strategist

Behavior: Hard modes, full route planning, studies metrics.
Context: Seated, desktop, focused session.
Primary job: Find the optimal route. Understand why the board is hard.
Frustration: Status copy that over-explains. Animation that delays next move analysis.
Motivation: Best chain, clean run on high difficulty, solver metrics.
Tolerance: High for density, low for condescension.

### The Casual Explorer

Behavior: Tries themes, plays Calm mode, does not track stats.
Context: Mobile, low pressure, aesthetic enjoyment.
Primary job: A pleasing 5-minute visual experience.
Frustration: Friction in setup. Needing to read rules.
Motivation: Beautiful board, satisfying peel interaction.
Tolerance: High for slowness, low for confusion.

---

## Assumptions To Validate

- Players learn the matching rule through invalid-then-valid feedback faster than through instructions.
- The most valuable in-session metric is current combo, not lifetime stats.
- Hints should look like an affordance on the tile surface, not an outer highlight ring.
- Theme identity matters after the first game — players tolerate the default theme on first run.
- Share text compact enough for social posting needs at most 4 lines.

---

**Quality gates:**
- [ ] Emotional core is a specific feeling, not a product description.
- [ ] Every insight traces to a user behavior, not a preference.
- [ ] Primary archetype is named and design conflicts resolve in their favor.
- [ ] Competitive analysis identifies the specific gap, not just "we're different."
- [ ] Register is set with a justification.
