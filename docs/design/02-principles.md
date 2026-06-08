# 02. Principles

These are tradeoffs, not aspirations. Each one says what is being chosen and what is being given up. When two design decisions conflict, the earlier principle wins.

---

## 1. The board earns every pixel of contrast; the chrome earns nothing

The board is the product. All other surfaces exist to support it without competing with it. When the HUD, panels, or status line become visually interesting, the board becomes a detail.

Tradeoff: setup controls and stats look quieter than a comparable dashboard would — they feel deliberately restrained, even sparse. That restraint is the product's confidence, not an oversight.

Grounded in: Daily Solvers stop when the board is unreadable. Pattern Strategists resent chrome that interrupts scan speed. Both archetypes orient to the board first.

---

## 2. State is communicated before style

Every tile state — active, legal, hint, cleared, bridge, decoy, broken, fog — must be distinguishable at 50% opacity, in grayscale, and with color disabled. Visual style is applied on top of legible state, never instead of it.

Tradeoff: tile states cannot all look like variations on "pretty." Some states must look ugly on purpose — the broken state should look wrong, not merely different.

Grounded in: Players who misread hint as active, or cleared as disabled, fail silently. They don't know the rule broke; they think they're playing correctly.

---

## 3. The layer dissolves; the tile does not

The core mechanic is peeling a shared mark from two tiles, not eliminating tiles. The dissolve animation is the teaching mechanic. If a matched layer fades generically, players never understand what they matched.

Tradeoff: the dissolve animation is the most expensive animation in the product. It gets the most engineering attention. Other state transitions are instant or minimal.

Grounded in: Research assumption 1 — players learn the rule through the feedback animation, not through instructions. The dissolve is the instruction.

---

## 4. Pressure reads as fact, not alarm

Timed modes and mistake limits must communicate urgency without turning the interface into a warning panel. Numbers state the situation; visual weight confirms it only at critical thresholds.

Tradeoff: the board does not shake, flash, or pulse when a mistake happens. Players who want dramatic feedback will find Layerloom underreactive. That is intentional.

Grounded in: Pattern Strategists, the demanding players, resent interfaces that interrupt analysis. Daily Solvers are discouraged by punishment aesthetics.

---

## 5. One visual treatment per surface

The board stage has one visual treatment: a warm backlit surface with fine registration lines. Tiles have one treatment: a translucent film with printed marks. Buttons have one treatment: flat with a shadow and a focus ring. No surface stacks treatments — no tile with grain AND glow AND outer ring AND corner mark AND texture overlay.

Tradeoff: the product can look "less rich" than games that pile visual effects. It should look more designed, not more decorated.

Grounded in: "Distinctive, not decorative" is the brand position. The competitive gap identified in research is the absence of craft-object aesthetics in the puzzle game space.

---

## 6. The share result is a printed artifact

The completion state and share output must feel worth posting. Not because they contain sparkles or badges, but because the result text looks like it was designed to exist as a standalone object — compact, distinctive, structured like a proof slip.

Tradeoff: the completion state resists generic game celebration iconography. No confetti shower as the primary reward. The motion is a registration sweep; the artifact is the score slip.

Grounded in: Insight 5 — players share when the output looks designed. Social sharing is a product metric; the share result format is a product decision.

---

## 7. Clarity is the delight

Players love Layerloom because the route becomes readable. Not because the interface performs around them. The signature moment — layer peeling from both tiles simultaneously — is satisfying precisely because it confirms understanding, not because it is visually spectacular.

Tradeoff: the product will not appeal to players who want visual spectacle. It will appeal deeply to players who want to feel clever. Designing for both simultaneously produces neither.

Grounded in: Emotional core: "I can see it now." The feeling is cognitive, not visceral. The design serves that register.

---

| # | Principle | Tradeoff |
|---|---|---|
| 1 | Board earns contrast; chrome earns nothing | Controls look deliberately sparse |
| 2 | State before style | Some states must look intentionally wrong |
| 3 | Layer dissolves, tile does not | Dissolve gets the engineering budget |
| 4 | Pressure reads as fact, not alarm | Underreactive by design |
| 5 | One visual treatment per surface | Less rich-looking than effects-heavy games |
| 6 | Share result is a printed artifact | No generic celebration iconography |
| 7 | Clarity is the delight | Not built for players who want spectacle |

---

**Quality gates:**
- [ ] Every principle makes an explicit tradeoff — not just a goal.
- [ ] No two principles contradict each other.
- [ ] Each principle is falsifiable against a real design decision.
- [ ] Each traces to research findings, archetypes, or observed user behavior.
- [ ] The set can resolve a design conflict without requiring a tie-breaker outside the list.
