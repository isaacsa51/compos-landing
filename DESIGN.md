# DESIGN.md - Compos landing

Source of truth for the landing page (`index.html`, `site.css`, `tokens.css`). If the CSS drifts from this file, this file wins.

## Context

- Artifact type: marketing/landing page with an embedded product demo (`demo.html`)
- Positioning: a point of sale that keeps selling when the internet drops; made in Mexico for cafes, restaurants and dark kitchens
- Audience: owners of food businesses in Mexico | Primary action: open the guided demo; secondary: contact form
- Adjectives: sharp, reliable, quiet, local
- Mode: black and white. White ground, black bands (hero, the Compos desk, plans recommendation, contact, footer)

## Aesthetic

- Direction: the Dusk layout (product in smoked glass on a dark ground, floating facts around it, white wells for the offers), in black and white with purple for action and cyan for live signals
- Defining trait: every visual is the real Compos UI; nothing is drawn to stand in for the product
- Signature move: the Compos screen in glass at the centre of the hero, four facts floating around it, and a highlighted phrase in each section head (the reference's marker)
- Dusk dials used: product surface = glass; the photograph hour is not used (no licensed photograph of the place); the second signal is cyan, not apricot
- Brand: the Compos logo and symbol are kept as they are (`brand/`); the palette around them changed
- Brand: the Compos logo and symbol are kept as they are (`brand/`); the palette around them changed

## Typography

- Titles: Host Grotesk 700 | Google Fonts | OFL
- Text: DM Sans 400/500/600 | Google Fonts | OFL
- Numbers: JetBrains Mono 500/600 | Google Fonts | OFL. Prices, billing discount, phase counters, the schedule and the FAQ marks use it
- Scale: base 16px; display steps are fluid clamps
- Weights: titles 700 only; text 400, 500 for nav and list items, 600 for emphasis
- Tracking: display -0.02em; body 0
- Measure: leads capped near 60ch

| step | size | line-height | use |
|------|------|-------------|-----|
| display | clamp(44px, 5vw + 16px, 84px) | 1.0 | hero h1 |
| section | clamp(32px, 2.5vw + 16px, 56px) | 1.08 | section h2, footer tagline |
| 2xl | 31px | 1.1 | tile and FAQ heads |
| xl | 25px | 1.2 | prices, card titles |
| lg | 20px | 1.4 | lead, tabs |
| body | 16px | 1.55 | text |
| small | 14px | 1.5 | nav links, meta, tags |

## Color

- Strategy: purple is the one action colour; cyan marks live lines, focus on black and the logo's motto; black and white carry the rest
- Distribution: White 55 / Black 25 / Purple 10 / Cyan 5 / Grey 5
- Palette (role -> value):
  - bg: #FFFFFF (paper), surfaces #F4F4F5 and #E4E4E7
  - fg: #0A0A0B (ink); secondary #3F3F46; muted #63636B (5.9:1 on white)
  - border: #D4D4D8 on white; ink rules on cards
  - accent (purple): #6D28D9, 7.2:1 with white text; deep #5B21B6 on hover; soft #EDE9FE behind current links
  - cyan: #22D3EE on black, the motto, focus and the live LAN line; deep #0E7490 where cyan must sit on white
  - night (black): #0A0A0B, surfaces #151518 and #1F1F24, text #FFFFFF, muted #A1A1AA (7.6:1), rule #2E2E35
  - lavender #C4B5FD: the light purple for text on black where the accent is too dark
  - success #15803D; error #B91C1C on white, #F87171 on black
- No gradients in the palette. The hero's bottom fade runs black to black only.

## Spacing, radius, shadow

- Spacing base: 8px with 2px and 4px half steps; scale 2, 4, 8, 12, 16, 24, 40, 64, 96, 144
- Section gaps: 120 / 144 / 176px
- Radius: 16px cards, 12px inputs and screens, pill for buttons and the nav
- Shadow approach: a 1px ink or rule edge. The one cast shadow sits on the product shot in the pinned features stack

## Layout and composition

- Grid: 12 columns, 1440px container, 64px gutter, 32px column gap
- Section order: hero (black), offline (grey), features (black), extras (grey), devices (black), plans (grey, with a white well for the recommended plan), contact and FAQ (black), footer (grey)
- Hero: centred title, one sentence, two actions, then the real screen in glass with four floating chips; the twelve-screen tilt gallery and the page loader are retired
- Signature layout move: the Funciones section pins the device and swaps screens as the visitor scrolls the list
- Responsive: desktop-first; breakpoints 80rem, 60rem, 40rem

## Components and states

- Buttons: primary filled purple; quiet outline ink (white on black); text links; hover, active, focus-visible, disabled
- Inputs: visible labels above, 48px tall, inline error under the field, the user's input kept
- Tables: comparison table, text left, Compos column on black with an icon and words, not colour alone
- Tabs: feature tabs; the selected tab takes a purple 2px rule and the title weight
- Billing: a segmented pill; the selected side is purple
- Empty, loading, error: page loader waits for fonts and the 12 hero images; form shows a sending state, an error box and a done panel
- Focus ring: 2px outline, offset 2px; purple on white, cyan on black

## Motion

- Durations: 120 / 220 / 420ms
- Easing: out cubic-bezier(0.16, 1, 0.3, 1); in-out cubic-bezier(0.65, 0, 0.35, 1)
- What animates: transform and opacity only, plus colour on hover
- Reveal: one 24px rise at 420ms on content blocks, staggered by 60ms, visible without JS
- Signature motion: the "Semper listo" / "Siempre listo" slogan swap; two floating chips drift; the LAN line moves; the Funciones screens stack when pinned
- Reduced motion: reveals, slogan swap, the chips' drift and the LAN line switch off

## Iconography

- Set: Lucide | 24px grid | stroke 1.75 | round caps and joins
- Icon-only controls carry an aria-label

## Imagery

- Real product screenshots (tablet and phone) and the Compos symbol
- Screens sit in 12px-radius frames with a 1px edge; dark screens on black bands
- Avoid: stock photos, drawn illustrations, gradient blobs

## Accessibility

- Contrast: AA on every text pair; checked values listed above
- Focus: visible outline on every control, not hidden by the fixed nav
- Keyboard: tabs, FAQ, slogan toggle and form fully operable
- Targets: 44px minimum on links and buttons
- Colour independence: the comparison uses icons and words; paid uses a label
- Reduced motion: honoured

## Tokens (source of truth)

Live in `tokens.css`, plain CSS custom properties. Key names: `--font-display` (Host Grotesk), `--font-body` (DM Sans), `--font-mono` (JetBrains Mono), `--color-paper`, `--color-ink`, `--color-accent` (purple), `--color-cyan`, `--color-night`.

## Changelog

- 2026-12-17 (second pass): layout rebuilt on Dusk: glass product hero with floating chips, highlighted phrase in each head, white wells for the offers; the tilt gallery and loader removed; the head data script removed (the demo keeps its own)
- 2026-12-17: full redesign on a black and white base with purple and cyan; JetBrains Mono added for numbers; Host Grotesk titles and DM Sans text kept; content, links, forms and scripts kept as found
- 2026-12-07: body font changed from Asta Sans to DM Sans
- 2026-12-02: first DESIGN.md
