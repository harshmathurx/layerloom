# Layerloom Design System

Layerloom is a daily tile-chain puzzle about reading layered visual signals, choosing a route, and watching the board peel away. This design system defines the complete redesign before implementation.

Read in order:

1. `00-research.md` - Problem, audience, assumptions, research plan
2. `01-structure.md` - Product architecture, flows, content model, wireframes
3. `02-principles.md` - Decision filter for product and visual choices
4. `03-visual-language.md` - Tokens, typography, color, motion, logo
5. `04-voice-and-tone.md` - Copy system and message behavior
6. `05-components.md` - Component specs and interaction states
7. `06-validation.md` - Accessibility, usability, metrics, QA
8. `07-ship.md` - Build plan, roadmap, quality bar

Register:

```
Utility  [ ] Professional [ ] Characterful [x] Theatrical [ ]
```

Layerloom is a game. It needs speed and legibility, but the remembered object is the board itself. The redesign should feel like translucent printed sheets being lifted from a puzzle worktable: tactile, exact, and quietly tense.

Current status:

- These docs are implementation-ready but still contain research assumptions.
- User research has not been conducted yet.
- The React app already supports the core game loop, daily puzzles, modes, themes, stats, sharing, and colorblind cues.
- The redesign should preserve those behaviors and replace the visual and layout system.

