# DESIGN.md - Compos landing

Source of truth for the landing page (`index.html`, `site.css`, `tokens.css`). The brand board (`brand/brand-board.html`) sets the palette and fonts; this file records how the site uses them. If the CSS drifts from this file, this file wins.

## Context (from discovery)

- Artifact type: marketing/landing page with an embedded product demo (`demo.html`)
- Positioning: utilitarian, warm (a tool for small food businesses, not enterprise)
- Audience: owners of cafes, restaurants and dark kitchens in Mexico | Primary action: open the guided demo; secondary: contact form
- Adjectives: reliable, calm, quick, local, straightforward
- Visual word translations:
  - reliable -> one primary colour, real product screens, no decorative effects
  - calm -> paper ground, generous section gaps, one dark band per page region
  - quick -> short copy, motion under 300ms except the hero scroll story
  - local -> Spanish copy, MXN prices, Mexican customers named
  - straightforward -> plain headlines, visible pricing, ticket-edge device instead of illustrations
- Aesthetic essence: receipt, counter, ready
- Single-minded proposition: a point of sale that keeps selling when the internet drops
- References: admire Square and Toast for showing the real product; avoid generic SaaS hero plus three cards
- Mode: light with dark bands (hero, contact, recommended plan) | Density: airy (marketing)
- Constraints: static HTML on Cloudflare Workers, WCAG 2.2 AA, keep the hero scroll effect

## Aesthetic

- Direction: bespoke, "ticket on a counter": paper ground, ink type, one indigo
- Defining trait: every visual is the real Compos UI; nothing is drawn to stand in for the product
- Signature move: the hero gallery of real screens that straightens from 75 degrees to flat as you scroll, closed by a receipt zigzag tear into the page

## Typography

- Display: Host Grotesk 700 | Google Fonts | OFL
- Body: DM Sans 400/500/600 | Google Fonts | OFL
- Mono: none on the landing
- Scale: ratio 1.25 Major Third, base 16px; display steps are fluid clamps

| step | size | line-height | use |
|------|------|-------------|-----|
| display | clamp(44px, 5vw + 16px, 84px) | 1.0 | hero h1 |
| section | clamp(32px, 2.5vw + 16px, 56px) | 1.08 | section h2, footer tagline |
| 2xl | 31px | 1.1 | tile and FAQ heads |
| xl | 25px | 1.2 | prices, card titles |
| lg | 20px | 1.4 | lead, tabs |
| body | 16px | 1.55 | text |
| small | 14px | 1.5 | nav links, meta, chips |

- Weights: display 700 only; body 400, 500 for nav and list items, 600 for inline emphasis
- Tracking: display -0.02em; body 0
- Measure: leads capped near 60ch

## Color

- Strategy: indigo is in the crowded AI band, but it is the logo colour and the client's choice, so it is kept to one hue at one value. Green is reserved for paid and done, never for actions.
- Distribution: Paper 60 / Ink 22 / Action Indigo 13 / Lavender 3 / Compos Green 2
- Palette (role -> value):
  - bg: #F8F9FF (Paper)
  - surface: oklch(95.6% 0.009 280) (paper-2), oklch(91.5% 0.014 280) (paper-3)
  - fg: #0E0E18 (Ink)
  - muted: oklch(36% 0.012 280) secondary text, oklch(49% 0.012 280) meta
  - border: oklch(88.5% 0.01 280)
  - accent: #5537EF (Action Indigo), 6.29:1 on Paper
  - accent-fg: oklch(99% 0.004 280), 6.61:1 on accent
  - secondary: #B7BBFF (Lavender), text and focus on dark only
  - success: #1A7F52 (Compos Green), tint #C8EBD9 (Mint) behind Ink text
  - error: oklch(52% 0.19 27); on dark oklch(76% 0.13 27)
- Dark bands: night #0E0E18, night-2 oklch(23.5% 0.01 280), night-3 oklch(29% 0.012 280), ink oklch(96.5% 0.005 280), rule oklch(34% 0.012 280)

## Spacing, radius, shadow

- Spacing base: 8px with 2px and 4px half steps; scale 2, 4, 8, 12, 16, 24, 40, 64, 96, 144
- Section gaps: 120 / 144 / 176px
- Radius: 16px cards, 12px inputs and screens, pill for buttons and tags
- Shadow approach: defined edge (1px rule). The one cast shadow sits on the product shot in the pinned features stack

## Layout and composition

- Grid: 12 columns, 1440px container, 64px gutter, 32px column gap
- Spacing rhythm: 8 to 16px inside groups, 64 to 96px between blocks, 120px+ between sections
- Signature layout move: the Funciones section pins the device and swaps screens as the visitor scrolls the list
- Other moves: sticky heading column beside the offline comparison; bento of unequal tiles for "Y ademas"; ruled five-cell device strip
- Density: airy | Scanning: Z on the hero, F below
- Responsive: desktop-first; breakpoints 80rem, 60rem, 40rem

## Components and states

- Buttons: primary filled Action Indigo, quiet outlined, text links; hover, active, focus-visible, disabled
- Inputs: visible labels above, 48px tall, inline error under the field, the user's input kept
- Tables: comparison table, text left, Compos column highlighted with an icon and words, not colour alone
- Tabs: feature tabs keep the same weight when selected; the 2px rule and ink colour mark the selection
- Empty, loading, error: page loader waits for fonts and the 12 hero images; form shows a sending state, an error box and a done panel
- Focus ring: 2px outline, offset 2px; Lavender on dark bands

## Motion

- Durations: 120 / 220 / 420ms
- Easing: out cubic-bezier(0.16, 1, 0.3, 1); in-out cubic-bezier(0.65, 0, 0.35, 1)
- What animates: transform and opacity only, plus colour on hover
- Reveal: one 24px rise at 420ms on content blocks, staggered by 60ms, visible without JS
- Signature motion: the hero gallery tilt and the "Semper listo" / "Siempre listo" slogan swap
- Reduced motion: reveals, slogan swap and loader pulse switch off; the gallery shows flat

## Iconography

- Set: Lucide | 24px grid | stroke 1.75 to match DM Sans | round caps and joins
- Icon-only controls carry an aria-label

## Imagery and illustration

- Mode: real product screenshots (tablet and phone) and the Compos symbol
- Rules: screens sit in 12px-radius frames with a 1px rule; dark screens on dark bands
- Avoid: stock photos of people at counters, drawn illustrations, gradient blobs
- Text over image: none; copy never sits on a screenshot

## Accessibility

- Contrast: AA on every text pair, checked on the brand board
- Focus: visible outline on every control, not hidden by the fixed nav
- Keyboard: tabs, FAQ, slogan toggle and form fully operable
- Targets: 44px minimum on links and buttons
- Colour independence: comparison uses icons and words, paid uses a label
- Reduced motion: honoured

## Tokens (source of truth)

Live in `tokens.css`, plain CSS custom properties.

```css
:root {
  --font-display: "Host Grotesk", ui-sans-serif, system-ui, sans-serif;
  --font-body: "DM Sans", ui-sans-serif, system-ui, sans-serif;
  --display-weight: 700; --tracking-display: -0.02em;
  --color-paper: #F8F9FF; --color-ink: #0E0E18; --color-accent: #5537EF;
  --color-lavender: #B7BBFF; --color-success: #1A7F52; --color-mint: #C8EBD9;
  --radius-card: 16px; --radius-input: 12px; --radius-pill: 999px;
  --dur-micro: 120ms; --dur-short: 220ms; --dur-long: 420ms;
  --ease-out: cubic-bezier(0.16, 1, 0.3, 1);
}
```

- Adapter: plain CSS

## Cards and surfaces

- Cards: 1px rule, 16px radius, 40px padding, no shadow | one dark card per group (recommended plan, data promise tile) | no cards inside cards

## Slop audit

- Date: 2026-12-02 | Result: fixed 4 tells
- Fixed:
  - display tracking loosened from -0.03em to -0.02em
  - selected feature tab no longer turns bold, so it does not shift the layout
  - Lucide stroke set to 1.75 instead of the default 2
  - reveal shortened from 800ms to 420ms with a 60ms stagger
- Kept on purpose:
  - indigo accent: it is the logo colour and the client's choice
  - frosted fixed nav: it separates the nav from the content scrolling under it
  - 32px phone-frame radius: it draws a device, not a card
  - outline focus ring instead of box-shadow: it stays visible in Windows high-contrast mode
- Rendered check, 1440px and 375px: no console errors, no horizontal scroll, no target under 24px, no text under 12px

## Changelog

- 2026-12-07: body font changed from Asta Sans to DM Sans (brand board, tokens, site.css)
- 2026-12-02: first DESIGN.md. Host Grotesk Bold and Asta Sans, five-colour palette from the brand board, slop audit with 4 fixes
