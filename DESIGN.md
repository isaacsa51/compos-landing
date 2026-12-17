---
version: alpha
name: Compos landing
description: Landing page for Compos, a point of sale for restaurants, cafeterías and dark kitchens in Mexico that keeps selling when the internet drops. Slogan "Semper listo". Paper ground, ink type, one indigo, night bands, real product screens.
colors:
  primary: "#5537EF"
  on-primary: "#FBFBFE"
  primary-deeper: "#4735C4"
  primary-soft: "#ECECFE"
  secondary: "#B7BBFF"
  focus: "#5B50E0"
  background: "#F8F9FF"
  surface: "#F8F9FF"
  surface-2: "#EFF0F7"
  surface-3: "#E1E2EC"
  on-surface: "#0E0E18"
  on-surface-variant: "#3C3D43"
  muted: "#5F6067"
  outline: "#D7D8E0"
  night: "#0E0E18"
  night-2: "#1D1E23"
  night-3: "#2A2B31"
  on-night: "#F3F3F7"
  on-night-muted: "#B6B7BF"
  night-outline: "#36373E"
  night-field: "#7E7F89"
  success: "#1A7F52"
  success-container: "#C8EBD9"
  error: "#BE2323"
  error-on-night: "#F98F84"
typography:
  display:
    fontFamily: Host Grotesk
    fontSize: 84px
    fontWeight: 700
    lineHeight: 1
    letterSpacing: -0.02em
  headline-section:
    fontFamily: Host Grotesk
    fontSize: 56px
    fontWeight: 700
    lineHeight: 1.05
    letterSpacing: -0.02em
  headline-lg:
    fontFamily: Host Grotesk
    fontSize: 31.25px
    fontWeight: 700
    lineHeight: 1.05
    letterSpacing: -0.02em
  headline-md:
    fontFamily: Host Grotesk
    fontSize: 26px
    fontWeight: 700
    lineHeight: 1.2
    letterSpacing: -0.02em
  price-lg:
    fontFamily: Host Grotesk
    fontSize: 39px
    fontWeight: 700
    lineHeight: 1.2
    letterSpacing: -0.02em
  price-md:
    fontFamily: Host Grotesk
    fontSize: 25px
    fontWeight: 700
    lineHeight: 1.2
    letterSpacing: -0.02em
  lead:
    fontFamily: DM Sans
    fontSize: 22px
    fontWeight: 400
    lineHeight: 1.45
  body-lg:
    fontFamily: DM Sans
    fontSize: 20px
    fontWeight: 600
    lineHeight: 1.4
  body-md:
    fontFamily: DM Sans
    fontSize: 16px
    fontWeight: 400
    lineHeight: 1.55
  label-md:
    fontFamily: DM Sans
    fontSize: 16px
    fontWeight: 600
    lineHeight: 1
  label-sm:
    fontFamily: DM Sans
    fontSize: 14px
    fontWeight: 500
    lineHeight: 1.5
  caption:
    fontFamily: DM Sans
    fontSize: 13px
    fontWeight: 400
    lineHeight: 1.5
rounded:
  md: 12px
  lg: 16px
  xl: 32px
  full: 999px
spacing:
  3xs: 2px
  2xs: 4px
  xs: 8px
  sm: 12px
  md: 16px
  lg: 24px
  xl: 40px
  2xl: 64px
  3xl: 96px
  4xl: 144px
  gutter: 64px
  gap-columns: 32px
  container: 1440px
  section-gap-s: 120px
  section-gap: 144px
  section-gap-l: 176px
  nav-height: 80px
components:
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    typography: "{typography.label-md}"
    rounded: "{rounded.full}"
    height: 48px
    padding: 0 24px
  button-primary-hover:
    backgroundColor: "{colors.primary-deeper}"
  button-quiet:
    backgroundColor: transparent
    textColor: "{colors.on-surface}"
    typography: "{typography.label-md}"
    rounded: "{rounded.full}"
    height: 48px
    padding: 0 24px
  button-quiet-hover:
    backgroundColor: "{colors.surface-2}"
  button-quiet-on-night:
    backgroundColor: transparent
    textColor: "{colors.on-night}"
    rounded: "{rounded.full}"
    height: 48px
  button-quiet-on-night-hover:
    backgroundColor: "{colors.night-2}"
  button-sm:
    typography: "{typography.label-sm}"
    rounded: "{rounded.full}"
    height: 44px
    padding: 0 16px
  nav-pill:
    backgroundColor: "{colors.surface}"
    rounded: "{rounded.full}"
    height: 64px
    padding: 8px 8px 8px 24px
  nav-pill-on-night:
    backgroundColor: "{colors.night-2}"
    textColor: "{colors.on-night}"
  nav-link:
    textColor: "{colors.on-surface-variant}"
    typography: "{typography.label-sm}"
    rounded: "{rounded.full}"
    height: 44px
    padding: 0 12px
  nav-link-hover:
    backgroundColor: "{colors.surface-2}"
    textColor: "{colors.on-surface}"
  nav-link-active:
    backgroundColor: "{colors.secondary}"
    textColor: "{colors.primary-deeper}"
  tier-card:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.on-surface}"
    rounded: "{rounded.lg}"
    padding: 40px
  tier-card-recommended:
    backgroundColor: "{colors.night}"
    textColor: "{colors.on-night}"
    rounded: "{rounded.lg}"
    padding: 40px
  tier-price:
    textColor: "{colors.on-surface}"
    typography: "{typography.price-lg}"
  tier-price-recommended:
    textColor: "{colors.secondary}"
    typography: "{typography.price-lg}"
  plan-extended:
    backgroundColor: "{colors.surface-2}"
    textColor: "{colors.on-surface}"
    rounded: "{rounded.lg}"
    padding: 64px
  plan-extended-price:
    textColor: "{colors.primary}"
    typography: "{typography.price-md}"
  billing-switch:
    backgroundColor: "{colors.surface}"
    rounded: "{rounded.full}"
    padding: 2px
  billing-option:
    textColor: "{colors.on-surface}"
    typography: "{typography.label-md}"
    rounded: "{rounded.full}"
    height: 44px
    padding: 0 24px
  billing-option-selected:
    backgroundColor: "{colors.night}"
    textColor: "{colors.on-night}"
  tag-soon:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    typography: "{typography.label-sm}"
    rounded: "{rounded.full}"
    padding: 4px 12px
  tag-recommended:
    backgroundColor: "{colors.night-3}"
    textColor: "{colors.on-night}"
    typography: "{typography.label-sm}"
    rounded: "{rounded.full}"
    padding: 4px 12px
  versus-cell-compos:
    backgroundColor: "{colors.primary-soft}"
    textColor: "{colors.on-surface}"
    typography: "{typography.body-lg}"
    rounded: "{rounded.lg}"
    padding: 24px
  feature-tab:
    textColor: "{colors.on-surface-variant}"
    typography: "{typography.body-lg}"
    height: 56px
    padding: 0 16px
  feature-tab-selected:
    textColor: "{colors.on-surface}"
  more-card:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.on-surface}"
    rounded: "{rounded.lg}"
    padding: 40px
  more-card-night:
    backgroundColor: "{colors.night}"
    textColor: "{colors.on-night}"
    rounded: "{rounded.lg}"
    padding: 40px
  more-extra-chip:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.on-surface}"
    typography: "{typography.label-sm}"
    rounded: "{rounded.md}"
    height: 44px
    padding: 0 16px
  phase-chip:
    backgroundColor: transparent
    textColor: "{colors.on-surface}"
    rounded: "{rounded.full}"
    height: 44px
    padding: 0 16px
  phase-chip-hover:
    backgroundColor: "{colors.primary-soft}"
  input-field:
    backgroundColor: "{colors.night-2}"
    textColor: "{colors.on-night}"
    typography: "{typography.body-md}"
    rounded: "{rounded.md}"
    height: 48px
    padding: 12px 16px
  form-error:
    backgroundColor: "{colors.night-3}"
    textColor: "{colors.on-night}"
    typography: "{typography.label-sm}"
    rounded: "{rounded.md}"
    padding: 12px 16px
  tooltip:
    backgroundColor: "{colors.night}"
    textColor: "{colors.on-night}"
    typography: "{typography.label-sm}"
    rounded: "{rounded.lg}"
    padding: 12px 16px
    width: 300px
  screen-frame:
    backgroundColor: "{colors.night}"
    rounded: "{rounded.md}"
  phone-frame:
    backgroundColor: "{colors.night}"
    rounded: "{rounded.xl}"
    width: 280px
  skip-link:
    backgroundColor: "{colors.on-surface}"
    textColor: "{colors.background}"
    rounded: "{rounded.full}"
    padding: 8px 16px
---

# Compos landing

Source of truth: `tokens.css`, `base.css` and `site.css`, used by `index.html`. Every value in the front matter comes from those files. Where the CSS writes a colour in OKLCH, the front matter gives its sRGB hex. If this file and the CSS disagree, fix the file to match the CSS.

## Overview

Compos is a point of sale for small food businesses in Mexico: cafeterías, restaurants and dark kitchens. Its promise is that it keeps selling when the internet drops. The page should feel like a ticket on a counter. That means a paper ground, ink type, one indigo for actions and night bands for the hero, the contact form and the recommended plan.

- Personality: reliable, calm, quick, local, straightforward. It is a tool for the counter, not enterprise software.
- Language: Spanish copy, prices in MXN with IVA included.
- Every visual is the real Compos UI, shown as tablet and phone screenshots or live iframes of `demo.html`. Nothing is drawn to stand in for the product.
- Signature: the hero is a gallery of twelve real screens in three columns. It starts tilted (`rotateX(75deg)`, `scale(1.2)`) and straightens to flat as you scroll, with parallax per column. It ends in a receipt zigzag tear (24px × 12px teeth) into the paper page.
- The hero slogan is a button that swaps "Semper listo" and "Siempre listo" in lavender inside the h1.
- Mode: light page with dark night bands. Density: airy, as a marketing page.

## Colors

The palette is paper, ink and one indigo, plus a set of night colours for the dark bands.

- **Primary (#5537EF, Action Indigo):** the only action colour. It fills the primary button, the "En desarrollo" tag, the selected feature-tab rule, the LAN hub and the loader bar. Contrast is 6.29:1 on paper. Hover and the active nav text use **primary-deeper (#4735C4)**.
- **Primary-soft (#ECECFE):** a tint behind the Compos column of the comparison table, the LAN nodes and the phase chips on hover.
- **Secondary (#B7BBFF, Lavender):** used only on night bands. It covers the slogan, the recommended plan's price, the focus ring on dark backgrounds and the active nav link on dark (mixed at 22 %). On paper, the active nav link mixes lavender 50 % with paper.
- **Background / surface (#F8F9FF, Paper):** the page ground and the card fill. **Surface-2 (#EFF0F7)** fills alternating sections (Funciones, Equipos), the Extendido plan and quiet-button hover. **Surface-3 (#E1E2EC)** is the desk behind the pinned feature screens and the extras card.
- **On-surface (#0E0E18, Ink):** headings and body. **On-surface-variant (#3C3D43)** is for leads, secondary text and nav links. **Muted (#5F6067)** is for meta, table cells on the other side, the phase counters and the quiet-button border.
- **Outline (#D7D8E0):** every 1px rule, card border and list divider.
- **Night (#0E0E18):** hero, delivery and contact bands, the recommended plan, the night tile in the bento grid, tooltips and the loader. The night set:
  - night-2 #1D1E23: input fields and the nav pill on dark.
  - night-3 #2A2B31: the form error box, the "Recomendado" tag and nav-link hover on dark.
  - on-night #F3F3F7: text.
  - on-night-muted #B6B7BF: secondary text.
  - night-outline #36373E: rules.
  - night-field #7E7F89: input and quiet-button borders.
- **Success (#1A7F52, Compos Green) and success-container (#C8EBD9, Mint):** reserved for paid and done, never for actions.
- **Error (#BE2323)** marks the crossed-out cloud in the LAN diagram. On night it is **#F98F84**, used for invalid fields.
- **Focus (#5B50E0):** the 2px focus ring on paper. On night bands the ring is lavender.
- Selection uses the accent at 22 %. The scrim is night at 72 %.

## Typography

There are two families, loaded from Google Fonts: **Host Grotesk 700** for display, **DM Sans 400/500/600** for everything else. The landing uses no mono face.

- All headings (h1–h3) use Host Grotesk 700 with tracking −0.02em, `text-wrap: balance` and no font synthesis.
- The display sizes are fluid clamps. The front matter lists their maximums:
  - display (hero h1): `clamp(2.75rem, 5vw + 1rem, 5.25rem)`, line-height 1.
  - section (h2): `clamp(2rem, 2.5vw + 1rem, 3.5rem)`, line-height 1.05, at most 30ch wide.
  - title (h3): `clamp(1.25rem, 0.75vw + 0.875rem, 1.625rem)`, line-height 1.2, at most 40ch wide.
  - lead: `clamp(1.125rem, 0.35vw + 1rem, 1.375rem)`, line-height 1.45, at most 52ch wide, in on-surface-variant.
- The fixed scale is a Major Third (×1.25) from a 16px base: xs 13, sm 14, md 16, lg 20, xl 25, 2xl 31.25, 3xl 39px.
- **Prices** are set in the display face. The tier price is 39px with tabular figures. The unit after it ("MXN al mes") drops to DM Sans 400 at 16px.
- **Body text** is 16px at line-height 1.55. Unclassed paragraphs are at most 65ch wide and use `text-wrap: pretty`.
- **Weights:** 600 for buttons, list heads, FAQ summaries and emphasis. 500 for nav links. 400 for running text. Selected tabs never turn bold, so the layout doesn't shift.

## Layout

- **Container:** 1440px max width with a 64px gutter. The gutter is 24px under 60rem and 16px under 40rem.
- **Grid:** 12 columns with a 32px column gap (16px under 40rem). The main splits are 5/7 (delivery, contact, Extendido), 4/8 (the sticky head beside the comparison), 3/9 (feature tabs beside screens) and 6/5 (split heads).
- **Spacing scale:** base 8px with half steps: 2, 4, 8, 12, 16, 24, 40, 64, 96, 144. Use 8–16px inside groups, 64–96px between blocks, and 120 / 144 / 176px between sections. Under 60rem those become 80 / 96 / 120px; under 40rem, 56 / 72 / 96px.
- **Nav:** a frosted pill fixed 12px from the top, 64px tall. It holds the wordmark on the left, four section links and the demo button on the right. Its background is paper at 78 % with a 14px blur, and it switches to night when over a dark band.
- **Moves:**
  - The comparison section keeps its heading column sticky.
  - Funciones pins and stacks the feature screens like sheets laid on a desk, lit from the left.
  - "Y además" is a 12-column bento: three cards of span 4, then a night card (columns 1–7) beside the extras (columns 8–12).
  - "Equipos" is a strip of four cells ruled by 1px lines.
  - The plans are two tiers side by side, then full-width bands for the equipment bundle and Extendido.
  - The flow section is a list of numbered rows (01, 02 …) with chips.
- **Breakpoints:** desktop first, at 80rem, 60rem and 40rem. Under 60rem every composition stacks, the nav links hide, and the comparison table becomes cards with a label on each.

## Elevation & Depth

Depth comes from 1px rules and from changing the surface (paper → paper-2 → paper-3 → night), not from shadows. `--shadow-card` is `none`.

There are two cast shadows:
- The hero gallery screens: `0 18px 36px -18px` in night at 55 %.
- The pinned feature screenshot, as a stock sheet on a desk: an inset top highlight, a 0.5px edge, and `14px 12px 28px -10px` in shade at 38 %, so the shadow falls right.

The nav pill uses `backdrop-filter: blur(14px)`. Z layers go from base 1 to tooltip 600; the sticky nav is 300.

## Shapes

- **Radius:** 16px (`rounded.lg`) for cards, tiers, plan bands and tooltips. 12px (`rounded.md`) for inputs, screen frames, the error box and extras chips. 32px (`rounded.xl`) for the phone frame only. Pill (`rounded.full`) for buttons, nav, tags, the billing switch, phase chips and the skip link.
- **Rules:** 1px everywhere. Feature tabs use a 2px rule on the left, or on the bottom under 60rem.
- **Icons:** Lucide on a 24px grid, stroke 1.75, round caps and joins. They are 1.15em inline, 28px in cards and in the gear strip, and 18px in the extras chips.
- **Receipt tear:** the zigzag that ends the hero, made from the same teeth as the logo's ticket.

## Components

- **Buttons:**
  - Pill, 48px tall, 24px side padding, DM Sans 600 16px.
  - Primary is filled indigo and turns primary-deeper on hover.
  - Quiet is transparent with a muted border and turns paper-2 on hover. On night bands it uses a night-field border and turns night-2 on hover.
  - Small is 44px tall with 16px padding at 14px.
  - Active state moves down 1px. Disabled is 55 % opacity. Busy shows the progress cursor.
- **Nav links:** 44px tall pills in label-sm. Hover turns them paper-2. The current link gets a lavender tint and primary-deeper text at weight 600.
- **Plan tiers:**
  - 40px padding, a 1px rule, 16px radius. The order is: h3 at 31px, a "para quién" line, the price at 39px, the annual line, the included list with 1px dividers, and the button.
  - The recommended tier is night with a lavender price and a "Recomendado" tag on night-3.
  - Full-width plan bands (Extendido and the equipment bundle) are paper-2 with 64px padding. They split 5/7: the intro on one side, a two-column grid of ruled cases on the other.
- **Billing switch:** two radios styled as a segmented pill. The selected option is filled night. The "−20 %" note is indigo, or lavender when selected. Prices swap with `:has()` and no script.
- **Comparison table:** text aligned left. The Compos column is filled primary-soft with the larger body-lg text, a check icon and words. It never relies on colour alone.
- **Feature tabs:** a vertical list, 56px rows at 20px, with a 2px left rule that turns indigo when selected. The text goes from on-surface-variant to ink.
- **Tags:** "En desarrollo" is an indigo pill with a hammer icon. "Recomendado" is a night-3 pill.
- **Form (contact, on night):**
  - Labels sit above the field.
  - Fields are 48px tall on night-2 with a night-field border and a 12px radius. The textarea is 112px tall.
  - Invalid fields get an error-on-night border. Errors show in a night-3 box.
  - After sending, a "done" panel replaces the form.
- **FAQ:** `details` rows at least 64px tall, separated by 1px rules. A "+" rotates 45° when open.
- **Tooltip:** a night box 300px wide with a 16px radius, shown on hover or focus of `.has-tip`.
- **Screens:** product shots in 12px frames with a 1px inset rule at a 1194:834 ratio. Phones use a 32px radius at 390:844.
- **Loader:** a night overlay with the Compos mark pulsing (1.6s) and a 160 × 4px indigo progress bar. It only appears while `html.loading` is set.

### Motion

- **Durations:** 120ms (micro), 220ms (short) and 420ms (long).
- **Easing:** out `cubic-bezier(0.16, 1, 0.3, 1)`; in `cubic-bezier(0.7, 0, 0.84, 0)`; in-out `cubic-bezier(0.65, 0, 0.35, 1)`.
- **Reveal:** blocks rise 64px and settle from scale 0.96, tied to `view()` scroll. Where that isn't supported, they rise 24px at 420ms, staggered by 60ms.
- **LAN links:** dashed lines in the diagram flow continuously, at 1.2s per cycle.
- Only transform, opacity and colour animate.
- **Reduced motion:** turns off reveals, the slogan swap, the gallery tilt (the gallery shows flat), the pinned stack, the LAN flow and the loader pulse.

## Do's and Don'ts

- Do show the real Compos screens. Don't use stock photos, drawn illustrations or gradient blobs.
- Do keep indigo as the single action colour, at one value. Don't use green for buttons; it means paid or done.
- Do use lavender only on night bands.
- Do separate with 1px rules and surface steps. Don't add card shadows or put cards inside cards.
- Do give each page region at most one dark element: a night band, the recommended tier, or the night bento tile.
- Do keep copy in Spanish, prices in MXN with IVA included, and plain headlines.
- Do make every link and button at least 44px tall, and show a 2px focus ring offset by 2px. The ring is lavender on night.
- Don't place text over a screenshot.
- Don't turn a selected tab bold or let any state shift the layout.
- Don't animate layout properties; animate transform and opacity only.
