# 07. Ship

## Thesis

Layerloom is a daily pattern puzzle with the aesthetic of a printmaker's proof table. Players clear stacked acetate tiles by finding shared layer marks. The product is defined by one moment: a shared layer dissolving from two tiles simultaneously — the visual confirmation that you saw what was there.

---

## Design–Engineering Contract

Design owns:
- Color and type tokens in `03-visual-language.md`
- Component states and spacing in `05-components.md`
- Copy in `04-voice-and-tone.md`
- Accessibility requirements in `06-validation.md`

Engineering owns:
- Performance of tile rendering and animation
- Generated SVG correctness and layer category logic
- Game state edge cases (lockstep, memory fog, no-route detection)
- Responsive layout implementation
- Browser behavior of native select and checkbox controls

Negotiable:
- Shadow values within ±20% of token values, if hierarchy is preserved
- Animation timing within ±40ms of token values
- Panel breakpoint pixel values, if board-first structure holds

Non-negotiable:
- Board is the first visual element in layout and in focus order
- Color is never the sole state signal
- Tile grid dimensions are stable under hover, focus, and active states
- `prefers-reduced-motion` is honored
- Board remains playable at 360px width
- Fraunces is loaded and used at the heading and display scales
- `--color-brand: #C23B28` is used for the brand mark node, mode accent, and completion kicker

---

## Phase 1: Core Redesign

Scope: replace visual system while game logic is unchanged.

Files:
- `src/styles.css` — full token and layout rewrite per `03-visual-language.md`
- `src/App.tsx` — Fraunces font import, completion panel kicker class
- `src/components/GameHUD.tsx` — brand mark SVG, metric cell fixed widths
- `src/components/Tile.tsx` — tile state classes, layer dissolve motion
- `src/components/CompletionPanel.tsx` — display-scale heading, Fraunces class

Definition of done:
- `npm test` passes
- `npm run build` passes
- Fraunces loads from Google Fonts, game title uses heading scale
- Completion heading uses display scale
- Board stage reads as lightbox amber, not flat white
- Press vermillion appears in brand mark, mode edge, and completion kicker
- Every tile state passes grayscale visual check
- Mobile board 100% width at 360px
- Keyboard focus ring visible on all interactive elements

---

## Phase 2: Polish and Validation

Unlock: Phase 1 ships, manual play checks completed.

- Improve layer dissolve motion to feel more like physical film lift
- Add first-run hint behavior if Phase 1 testing shows rule confusion
- Improve share output format (see `04-voice-and-tone.md`)
- Accessibility audit with screen reader

---

## Phase 3: Product Depth

Candidates:
- Puzzle archive (browse past daily puzzles)
- Mode grouping by intent: Relax / Daily / Challenge / Experimental
- Theme preview tray with palette and motif samples
- Endgame summary with route quality rating
- Board comparison (today vs. best run)

Not candidates now:
- Marketing landing page
- Account system
- Multiplayer
- Decorative illustration system unrelated to tiles
- Tutorial gate before first game

---

## Taste References

| Reference | What we take | What we explicitly do not take |
|---|---|---|
| Wordle | Daily ritual, result sharing, one screen | Word mechanic, grid-check state colors |
| Zach Gage games | Clarity through system, never through explanation | Minimal to the point of opacity |
| Linear | Monospace in unexpected places as personality signal | Dark mode as the default register |
| Stripe | One saturated accent in a restrained field | Financial-domain color connotations |
| Letterpress printing | Registration marks, proof slip form, acetate material | Full skeuomorphism, literal paper textures |

---

## Anti-References

| Anti-reference | Specific pattern | Why it fails |
|---|---|---|
| Match-3 mobile games | Jewel pop, particle burst, screen shake on match | Performs at the expense of clarity; distracts from layer reading |
| Generic SaaS dark mode | Dark background + cyan/teal/amber neon accents | Category default; zero identity; wrong emotional register for a focused puzzle |
| Connections (NYT) | Pastel category cards, color = only state signal | State depends on hue; fails colorblind; nothing physically distinctive |
| Generic puzzle clean | White background, Inter, blue primary, 8px radius | Invisible — describes zero products specifically |

---

## Bravery Budget

Layerloom is at Theatrical register. Three bold choices:

**1. Press vermillion as the primary accent** (`#C23B28`)
- Risk: unfamiliar; no category precedent in puzzle games
- Reward: instantly identifiable; creates real tension with the warm paper palette
- Evidence: absent from every competitor; historically specific to the print/craft domain the product references
- Fallback: if contrast fails at a use case, darken to `#A83324` — never replace with blue

**2. Fraunces as the display typeface**
- Risk: requires a Google Fonts load; unfamiliar to players used to Inter-everything
- Reward: the completion heading at 48px in Fraunces looks like a printed artifact, not a web screen; creates genuine identity at first impression
- Evidence: no puzzle game competitor uses a variable optical-size serif; the type specimen quality communicates craft
- Fallback: if Fraunces fails to load, Georgia is the fallback — still distinctive vs. sans-serif defaults

**3. Lightbox amber as the board surface** (`#FFF4D6`)
- Risk: looks warm rather than "modern"
- Reward: the specific amber of backlit paper is the product's core material metaphor made visible; the board literally glows
- Evidence: the entire "translucent acetate tiles on a proofing lightbox" metaphor collapses if the board surface is flat white
- Fallback: none — this is load-bearing for the identity

---

## Decision Framework

Before shipping any visual change, in priority order:

1. Does it communicate a game state accurately?
2. Does it maintain tile scan speed for the Daily Solver?
3. Does it follow the one-effect-per-surface rule?
4. Does it use only existing tokens?
5. Does it work with `prefers-reduced-motion`?

Sixth question: is this the safe choice or the right choice? If they differ, justify safety.

---

## QA Bar

Before shipping:
- Every UI string follows `04-voice-and-tone.md` — no cheerleading, no "oops"
- Every color value is a token or theme palette value — no magic hex in CSS
- Board and tile dimensions are stable: no layout shift on hover, focus, or active state
- No nested visual card panels
- No text overlap at any tested viewport
- Reduced motion verified: state changes are instant, animations are absent
- Clipboard failure handled with correct copy
- `npm test` and `npm run build` green

---

**Quality gates:**
- [ ] Thesis is two sentences and names the signature moment.
- [ ] Phase 1 scope is specific — named files, named components.
- [ ] Bravery budget has 3 entries with risk, reward, evidence, and fallback.
- [ ] Anti-references name specific visual patterns, not general aesthetics.
- [ ] QA bar is a checklist, not prose.
