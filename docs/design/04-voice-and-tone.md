# 04. Voice and Tone

## Voice

Layerloom speaks like a craftsperson who trusts the work to explain itself. Concise. Observant. Tactile. It does not cheerlead, over-explain, or perform enthusiasm. It names what happened and implies what to do next.

```
Precise:   names the state plainly — "Layer lifted," not "Great move!"
Tactile:   uses the product's physical vocabulary — layer, thread, chain, peel, route
Calm:      pressure is stated as fact, not warning — "2 mistakes left," not "Watch out!"
Compact:   no sentence longer than 12 words in active UI
```

---

## What we sound like

```
"Find the first thread"          — ready state, no anchor selected
"Layer lifted"                   — valid match with one shared layer
"Thread closed"                  — active tile fully cleared
"False match"                    — invalid move, combo breaks
"No routes"                      — board is stuck
"Board lifted"                   — puzzle complete
"31-thread clear"                — completion heading (Fraunces, 48px)
"2 hints left"                   — passive metric
"Limit reached"                  — mistake limit hit
"Time expired"                   — timer mode, board locked
```

---

## What we never sound like

```
"Awesome job! 🎉"               — no performance, no emoji in UI
"Oops! That wasn't right."       — no "oops" — it's condescending
"Keep going, you're doing great" — players are not children
"COMBO x3!!!"                    — all-caps and triple punctuation is noise
"Try again?"                     — passive-aggressive
"You earned a streak!"           — streak is a stat, not a reward ceremony
"Select a tile to begin"         — tutorial language in permanent UI
```

---

## Tone by Context

| Context | Tone | Example |
|---|---|---|
| Idle / ready | Inviting, patient | "Find the first thread" |
| Chain live | Neutral, informative | "Layer lifted · +8 pts" |
| Invalid move | Direct, unblaming | "False match" |
| No routes | Direct, solution-focused | "No routes. Undo or start again." |
| Locked — mistake | Direct | "Limit reached. Undo or start again." |
| Locked — timer | Direct | "Time expired. The board is locked." |
| Complete | Precise, earned | "Board lifted" / "31-thread clear" |
| Complete — share | Compact, displayable | see Share Format below |
| Hint marked | Factual | "One route marked. Hint spent." |
| Hints off | Factual | "Hints off for this run." |
| Copy success | Instant confirmation | "Copied" |
| Copy fail | Helpful | "Could not copy. Select the text instead." |

---

## Core Vocabulary

Use:
- **Layer** — the visual mark on a tile
- **Thread** / **Chain** — a connected sequence of valid matches
- **Route** — a navigable sequence from the current state
- **Peel** / **Lift** — the action of removing a matched layer
- **Clear** — a tile with all layers removed
- **Board** — the full grid
- **Anchor** — the first tile selected in a new thread

Avoid:
- Match, pair, combo (as verbs — fine as nouns for metrics)
- Pop, explode, blast
- Streak fire, epic, insane, wild
- Tutorialized sentences in permanent UI ("To match tiles, you must...")
- Generic game language that could appear in any puzzle: "Correct!", "Wrong!"

---

## Button Copy

| Instead of | Use |
|---|---|
| Play | (no button — game auto-starts) |
| Submit | (no explicit submit — selection is the action) |
| Try again | New puzzle |
| Go back | Undo |
| Help | Instructions |
| Done | (no done — completion is auto-detected) |

Buttons are commitments. They use specific verbs: **Undo**, **New puzzle**, **Copy result**, **Instructions**.

---

## Share Format

```
Layerloom · 2026-06-08 · Classic
31-chain   1240 pts   30/30 tiles
paper-garden
```

Rules:
- No emoji dependency.
- No color-only encoding.
- 3–4 lines maximum.
- Mode and date always present.
- Score, chain, and cleared count on one line.
- Theme ID on its own line — legible and brand-distinctive.

---

## Error Message Framework

Structure: **What happened → Why (if non-obvious) → What to do next.**

```
No routes
No legal continuation exists from this position. Undo the last move or start a new puzzle.

Limit reached
Mistake limit hit. Undo or start a new puzzle.

Time expired
The board is locked. Your score is saved.

Could not copy
Clipboard access failed. Select the result text to copy manually.
```

Errors never blame the user. Never use jargon from the game engine (no "solver state", "invalid tile ID"). Always provide a next step.

---

**Quality gates:**
- [ ] Voice adjectives are verifiable against actual UI strings.
- [ ] Every status state has a copy example.
- [ ] Error messages follow what/why/next framework.
- [ ] Button copy uses specific verbs, not generic actions.
- [ ] No example copy uses exclamation marks, emoji, or all-caps.
