---
name: Magigoût
description: The flavour colour code. A Magigoût carton opened flat, where every flavour keeps the colour of its own box.
colors:
  carton-yellow: "#f5c92b"
  carton-yellow-deep: "#e5b51d"
  yellow-tint: "#fff4c7"
  flap-red: "#b5130e"
  flap-red-deep: "#8c0f0b"
  roast-ink: "#2b1709"
  roast-ink-soft: "#5a3a1f"
  roast-ink-faint: "rgb(43 23 9 / 0.32)"
  roast-line: "#a07a52"
  label-paper: "#fffef8"
  white: "#ffffff"
  placeholder: "#8a6a4a"
  error-field: "#fff6f4"
  alert-fill: "#fff1ec"
  whatsapp: "#1f6b35"
  flavour-chicken: "#b5130e"
  flavour-lamb: "#733919"
  flavour-beef: "#2b6b1e"
  flavour-cheese: "#de8312"
  flavour-harira: "#7e1f12"
  flavour-vegetable: "#6e9f2f"
  flavour-chicken-vegetable: "#c8461a"
  flavour-garlic-parsley: "#f3eedc"
  flavour-tomato: "#d7301b"
  flavour-saffron: "#7b3f8c"
  flavour-smen: "#f7dc6f"
typography:
  display:
    fontFamily: "'Rubik Variable', 'Segoe UI', Tahoma, sans-serif"
    fontSize: "clamp(36px, 10.5vw, 56px)"
    fontWeight: 800
    lineHeight: 1
    letterSpacing: "-0.02em"
    fontFeature: "tnum"
  headline:
    fontFamily: "'Rubik Variable', 'Segoe UI', Tahoma, sans-serif"
    fontSize: "clamp(25px, 6.6vw, 38px)"
    fontWeight: 800
    lineHeight: 1.2
  display-unit:
    fontFamily: "'Rubik Variable', 'Segoe UI', Tahoma, sans-serif"
    fontSize: "18px"
    fontWeight: 700
    lineHeight: 1
  masthead:
    fontFamily: "'Rubik Variable', 'Segoe UI', Tahoma, sans-serif"
    fontSize: "27px"
    fontWeight: 800
    lineHeight: 1.2
  masthead-wide:
    fontFamily: "'Rubik Variable', 'Segoe UI', Tahoma, sans-serif"
    fontSize: "32px"
    fontWeight: 800
    lineHeight: 1.2
  slogan:
    fontFamily: "'Rubik Variable', 'Segoe UI', Tahoma, sans-serif"
    fontSize: "21px"
    fontWeight: 800
  title:
    fontFamily: "'Rubik Variable', 'Segoe UI', Tahoma, sans-serif"
    fontSize: "22px"
    fontWeight: 800
    lineHeight: 1.3
  count:
    fontFamily: "'Rubik Variable', 'Segoe UI', Tahoma, sans-serif"
    fontSize: "27px"
    fontWeight: 800
    lineHeight: 1.1
    fontFeature: "tnum"
  count-wide:
    fontFamily: "'Rubik Variable', 'Segoe UI', Tahoma, sans-serif"
    fontSize: "30px"
    fontWeight: 800
    lineHeight: 1.1
    fontFeature: "tnum"
  action:
    fontFamily: "'Rubik Variable', 'Segoe UI', Tahoma, sans-serif"
    fontSize: "20px"
    fontWeight: 800
  action-compact:
    fontFamily: "'Rubik Variable', 'Segoe UI', Tahoma, sans-serif"
    fontSize: "17px"
    fontWeight: 800
  sticky-price:
    fontFamily: "'Rubik Variable', 'Segoe UI', Tahoma, sans-serif"
    fontSize: "19px"
    fontWeight: 800
    lineHeight: 1.25
  pack-name:
    fontFamily: "'Rubik Variable', 'Segoe UI', Tahoma, sans-serif"
    fontSize: "16px"
    fontWeight: 700
    lineHeight: 1.25
  pack-name-wide:
    fontFamily: "'Rubik Variable', 'Segoe UI', Tahoma, sans-serif"
    fontSize: "19px"
    fontWeight: 700
    lineHeight: 1.25
  body:
    fontFamily: "'Rubik Variable', 'Segoe UI', Tahoma, sans-serif"
    fontSize: "16px"
    fontWeight: 400
    lineHeight: 1.5
  label:
    fontFamily: "'Rubik Variable', 'Segoe UI', Tahoma, sans-serif"
    fontSize: "15.5px"
    fontWeight: 700
    lineHeight: 1.5
  chip:
    fontFamily: "'Rubik Variable', 'Segoe UI', Tahoma, sans-serif"
    fontSize: "14px"
    fontWeight: 600
    lineHeight: 1.3
  seal:
    fontFamily: "'Rubik Variable', 'Segoe UI', Tahoma, sans-serif"
    fontSize: "11.5px"
    fontWeight: 700
    lineHeight: 1.1
  seal-wide:
    fontFamily: "'Rubik Variable', 'Segoe UI', Tahoma, sans-serif"
    fontSize: "12.5px"
    fontWeight: 700
    lineHeight: 1.1
  seal-big:
    fontFamily: "'Rubik Variable', 'Segoe UI', Tahoma, sans-serif"
    fontSize: "16px"
    fontWeight: 800
    lineHeight: 1.1
  seal-big-wide:
    fontFamily: "'Rubik Variable', 'Segoe UI', Tahoma, sans-serif"
    fontSize: "18px"
    fontWeight: 800
    lineHeight: 1.1
rounded:
  pill: "999px"
  field: "14px"
  button: "16px"
  bar: "18px"
  pack: "22px"
  panel: "24px"
  seal: "50%"
spacing:
  hair: "4px"
  xs: "6px"
  sm: "8px"
  gutter: "10px"
  md: "14px"
  lg: "16px"
  stack: "18px"
  xl: "24px"
  gutter-wide: "28px"
  panel-wide: "32px"
  section: "40px"
components:
  button-order:
    backgroundColor: "{colors.flap-red}"
    textColor: "{colors.white}"
    typography: "{typography.action}"
    rounded: "{rounded.button}"
    padding: "0 22px"
    height: "58px"
    width: "100%"
  button-order-hover:
    backgroundColor: "{colors.flap-red-deep}"
  button-order-small:
    backgroundColor: "{colors.flap-red}"
    textColor: "{colors.white}"
    typography: "{typography.action-compact}"
    rounded: "{rounded.button}"
    padding: "0 22px"
    height: "48px"
  button-ghost:
    backgroundColor: "transparent"
    textColor: "{colors.roast-ink}"
    typography: "{typography.action-compact}"
    rounded: "{rounded.button}"
    height: "50px"
    width: "100%"
  button-whatsapp:
    backgroundColor: "{colors.whatsapp}"
    textColor: "{colors.white}"
    typography: "{typography.action}"
    rounded: "{rounded.button}"
    padding: "0 22px"
    height: "58px"
    width: "100%"
  input-field-error:
    backgroundColor: "{colors.error-field}"
  alert:
    backgroundColor: "{colors.alert-fill}"
    textColor: "{colors.flap-red-deep}"
    rounded: "{rounded.field}"
    padding: "12px 14px"
  input-field:
    backgroundColor: "{colors.white}"
    textColor: "{colors.roast-ink}"
    typography: "{typography.body}"
    rounded: "{rounded.field}"
    padding: "12px 14px"
    height: "52px"
  option-card:
    backgroundColor: "{colors.white}"
    textColor: "{colors.roast-ink}"
    rounded: "{rounded.field}"
    padding: "10px"
  option-card-on:
    backgroundColor: "{colors.yellow-tint}"
  flavour-chip:
    typography: "{typography.chip}"
    rounded: "{rounded.pill}"
    padding: "3px 11px 5px"
  radio-seal:
    backgroundColor: "{colors.label-paper}"
    rounded: "{rounded.seal}"
    size: "26px"
  radio-seal-on:
    backgroundColor: "{colors.flap-red}"
    textColor: "{colors.white}"
  order-panel:
    backgroundColor: "{colors.label-paper}"
    textColor: "{colors.roast-ink}"
    rounded: "{rounded.panel}"
    padding: "18px 16px 20px"
  sticky-bar:
    backgroundColor: "{colors.roast-ink}"
    textColor: "{colors.white}"
    rounded: "{rounded.bar}"
    padding: "8px"
  carton-seal:
    backgroundColor: "{colors.carton-yellow}"
    textColor: "{colors.flap-red-deep}"
    typography: "{typography.seal}"
    rounded: "{rounded.seal}"
    size: "86px"
---

# Design System: Magigoût

## Overview

**Creative North Star: "The Carton Opened Flat"**

The page is a Magigoût box unfolded onto the table. Packaging yellow is the ground of everything, the box's red top flap carries the masthead, and the white back label becomes the order form. Each flavour keeps the colour of its own carton, so a pack's contents read as a column of colour swatches and two packs compare row by row like two print proofs side by side.

The system is warm, dense and direct, built for a phone held in one hand. One rounded Arabic sans sets everything from the seal text to the price numerals, always heavy where it matters (800 for prices, counts and titles). Ink is roast brown, never grey. Surfaces are flat colour with printed details (dashed rules, a rotated round seal, pill chips) and only soft, low shadows that lift real objects: the packshots, the paper label, the red button. The page is right to left Arabic (`lang="ar" dir="rtl"`) throughout.

The one moment of motion is the stamp: choosing a pack presses its radio like a carton seal, lights that column's chips at full carton colour, and lets the other column recede to a faded print. Nothing enters on scroll.

**Key Characteristics:**
- Carton yellow ground, red flap masthead, white paper label for the form.
- One colour per flavour, taken from the real boxes, as solid pill chips.
- One typeface, Rubik Variable, self-hosted; weight does the hierarchy.
- Roast-brown ink at every text and focus level; red is a reserved signal.
- The chosen column is lit, the other recedes as a print tint.
- One authored motion, the stamp; everything else is short colour and opacity.

## Colors

A packaging palette: saturated carton yellow and flap red, roast-brown ink, warm paper, and a fixed set of flavour colours lifted from the boxes.

### Primary
- **Carton Yellow** (`carton-yellow`): the ground of the whole page, behind the packs, the swatch rows and the sticky bar's price. The page has no white or grey background anywhere outside the paper label.
- **Deep Carton Yellow** (`carton-yellow-deep`): the footer band and the scrollbar track; the yellow one fold further down the box.

### Secondary
- **Flap Red** (`flap-red`): the masthead flap, the اطلب الآن button, the selected radio stamp, the sent stamp, error borders, text selection and the native accent colour.
- **Deep Flap Red** (`flap-red-deep`): the red at text weight. Prices on the paper label and in the totals row, error text, the seal lettering and dashed ring, the footer slogan, the flap's bottom fold (5px), and the button's hover and sending state.

### Tertiary: the flavour colour code
Each flavour chip is filled with its carton colour, with text chosen for at least 4.5:1: **Chicken** (`flavour-chicken`, white text), **Lamb** (`flavour-lamb`, white), **Beef** (`flavour-beef`, white), **Cheese** (`flavour-cheese`, roast ink), **Harira** (`flavour-harira`, white), **Vegetable** (`flavour-vegetable`, text #1e2a0c), **Chicken and vegetable** (`flavour-chicken-vegetable`, white), **Garlic and parsley** (`flavour-garlic-parsley`, beef-green text and border), **Tomato** (`flavour-tomato`, white), **Saffron** (`flavour-saffron`, white), **Smen** (`flavour-smen`, roast-ink text and border). The source of truth is `src/data/flavours.js`; a new flavour takes its colour from its own box and a text colour that clears 4.5:1.

### Neutral
- **Roast Ink** (`roast-ink`): all primary text, field and panel borders, the order header rule, focus rings, the radio ring at rest, the drawn arrows and the sticky bar's body.
- **Soft Roast** (`roast-ink-soft`): secondary text (subtitles, units, summary terms, footer text) and every text in the receded column.
- **Faint Roast** (`roast-ink-faint`): dashed rules and empty-cell outlines, used only on yellow surfaces.
- **Roast Line** (`roast-line`): the solid rule and control edge on the paper label: unselected option cards, the dashed summary and recap borders. About 3.9:1 on white, so it is for edges, never text.
- **Label Paper** (`label-paper`): the order panel and the unselected radio fill. Inputs and option cards sit on pure white inside it.
- **Yellow Tint** (`yellow-tint`): the selected option card on the paper label.

### State and Utility
- **Roast Placeholder** (`placeholder`): placeholder text in fields, a lighter roast that still reads on white.
- **Error Field Blush** (`error-field`): the fill of a field in error, under its red border.
- **Alert Blush** (`alert-fill`): the fill of the form-level alert block, with a red border and deep-red text.
- **WhatsApp Green** (`whatsapp`): only the full-width WhatsApp hand-off button, shown when orders are routed through WhatsApp and the visitor must send the message to finish. It is the one colour outside the carton palette, and it belongs to that channel alone.

### Named Rules
**The Reserved Red Rule.** Red marks five things only: the masthead flap, prices on the paper label, the اطلب الآن button, the selected radio stamp, and errors. Headers are ink on paper over an ink rule. Red never marks focus.

**The Roast Ink Rule.** Text, rules and focus are roast brown at three strengths (ink, soft, faint). No neutral grey enters the page.

**The Print Tint Rule.** A receded chip is `color-mix(in srgb, <chip colour> 22%, carton-yellow)` with a border at 75% chip colour and soft-roast text. 22% is a ceiling set by contrast: harira at 22% is the floor case at about 4.54:1 against 14px soft-roast labels. A stronger tint requires a darker label.

## Typography

**Display Font:** Rubik Variable (with Segoe UI, Tahoma, sans-serif)
**Body Font:** Rubik Variable
**Label Font:** Rubik Variable

**Character:** One rounded sans for the whole carton, self-hosted through `@fontsource-variable/rubik`. Its round Arabic forms match the friendly box lettering, and heavy weights (800) carry prices and counts like printed pack numerals.

### Hierarchy
- **Display** (800, clamp(36px, 10.5vw, 56px), line-height 1, -0.02em, tabular numerals): pack prices only, with the دج unit beside them in **Display Unit** (700, 18px).
- **Headline** (800, clamp(25px, 6.6vw, 38px), 1.2, balanced wrap): the single page heading.
- **Masthead** (800, 27px; **Masthead Wide** 32px from 720px): the set-text name on the flap label.
- **Slogan** (800, 21px): the footer slogan in deep red.
- **Title** (800, 22px, 1.3): the order panel header and the sent confirmation.
- **Count** (800, 27px; **Count Wide** 30px from 720px, tabular): the box counts in each swatch cell, with the count word at 15px/600.
- **Action** (800, 20px): the order and WhatsApp buttons. **Action Compact** (800, 17px) sets the sticky bar button and the ghost button.
- **Sticky Price** (800, 19px): the chosen pack's price in carton yellow on the sticky bar.
- **Body** (400, 16px, 1.5): running text and field values. Fields stay at 16px so phones never zoom.
- **Label** (700, 15.5px): field labels and legends; row heads at 15px.
- **Pack Name** (700, 16px; **Pack Name Wide** 19px from 720px): the name beside each pack's radio seal.
- **Chip** (600, 14px, 15px from 720px): flavour chips, errors and the cash-on-delivery line.
- **Seal** (700, 11.5px; **Seal Wide** 12.5px from 720px): the small line of the cash-on-delivery seal. **Seal Big** (800, 16px; **Seal Big Wide** 18px from 720px) sets its first word. The small Latin name under the masthead label is 11px/600 at 0.08em.

### Named Rules
**The One Face Rule.** Rubik sets every word and numeral. Hierarchy comes from weight (500 to 800) and size, never from a second family.

**The Heavy Number Rule.** Prices and counts are 800 with tabular numerals; their units are smaller and lighter beside them.

## Layout

A single centred column, max 760px, padded 12px on phones and 24px from 720px. The two packs and every contents row share one two-column grid (1fr 1fr, 10px gap, 28px from 720px), so a row of swatches lines up across both packs. Rows are separated by 2px dashed faint-roast rules. The order panel follows in the same column (30px above, 44px wide) with 18px between fields, padded 18px 16px 20px and 26px 32px 28px wide. A fixed sticky bar (max 560px, 10px from the edges plus safe area) carries the chosen pack and اطلب الآن once the form is off screen. The footer is a full-width deep-yellow band with 96px bottom padding to clear the bar. Spacing is a tight 4/6/8/10/14/16 rhythm with 24 to 40px between major blocks. One breakpoint (720px) enlarges type and gaps; the layout never reflows to a different structure.

## Elevation & Depth

Depth comes from flat stacked materials (yellow ground, red flap, paper label) with soft, low, warm shadows that only sit under real objects. No hard offset shadows, no glass, no grey shadows.

### Shadow Vocabulary
- **Flap fold** (`box-shadow: 0 8px 16px -10px rgb(74 8 4 / 0.6)`): under the masthead flap.
- **Packshot** (`filter: drop-shadow(0 8px 9px rgb(90 50 0 / 0.3))`): under the cut-out packs; 0.16 when receded.
- **Paper label** (`box-shadow: 0 22px 40px -26px rgb(74 40 0 / 0.8)`): under the order panel.
- **Red button** (`box-shadow: 0 12px 20px -12px rgb(140 15 11 / 0.9)`): under the full-width order button.
- **Sticky bar** (`box-shadow: 0 16px 30px -14px rgb(43 23 9 / 0.85)`).

### Named Rules
**The Tinted Shadow Rule.** Every shadow is tinted from the surface above it (red-brown under red, roast under paper and ink) with a negative spread so it stays a contact shadow.

## Shapes

Rounded carton forms. Chips, price pills and the masthead label are full pills (999px). Controls are softly rounded (14px fields and options, 16px buttons, 18px sticky bar); the paper label (24px) and pack tiles (22px) are the largest radii. Seals and radios are perfect circles. Printed details recur: dashed rules between rows, dashed recap and summary borders, a dashed ring inside the cash-on-delivery seal, and the seal itself rotated -10deg like a sticker. Borders are heavy and solid (2px ink on fields and the panel, 2.5px on radios, 1.5px on chips). Arrows and icons are drawn inline SVG in one stroke weight.

## Components

### Buttons
Big, red and thumb-sized.
- **Shape:** gently rounded (16px).
- **Order (primary):** flap red, white 20px/800 text, 58px tall, full width, with the price in a translucent white pill (rgb(255 255 255 / 0.18)) beside the label.
- **Hover / Active / Busy:** hover deepens to flap-red-deep in 0.18s; active presses `translateY(1px) scale(0.99)`; sending keeps the deep red, shows a spinner and the progress cursor.
- **Ghost:** transparent, 2px roast-ink border, 50px tall, 17px; used for the secondary WhatsApp contact after a confirmed send.
- **WhatsApp:** WhatsApp green, white 20px/800 text, 58px tall, full width; only for the WhatsApp hand-off step.
- **Link button:** roast-ink 700 underlined text for "start over".

### Chips
- **Style:** pill, carton colour fill, matching border (or the flavour's line colour for the light garlic-parsley and smen), 14px/600 text.
- **State:** in the chosen or undecided column, full carton colour. In the receded column, a print tint (see the Print Tint Rule). Empty cells show "ما كاينش" in a dashed faint-roast pill.

### Cards / Containers
- **Order panel (the white back label):** label-paper, 2px roast-ink border, 24px radius, paper-label shadow, header in 22px/800 ink over a 2px ink rule.
- **Option cards:** white, 2px roast-line border, 14px radius, radio seal plus name and deep-red price; selected becomes ink-bordered on yellow tint; in error, red-bordered.
- **Summary and recap:** dashed roast-line borders, terms in soft roast, values in 700 ink.

### Inputs / Fields
- **Style:** white, 2px roast-ink border, 14px radius, 52px minimum height, 16px text, placeholder in Roast Placeholder. The select carries a drawn chevron on the inline-end side.
- **Focus:** 3px roast-ink outline, 2px offset.
- **Error:** red border, Error Field Blush fill, and a deep-red 14px/600 message with an alert icon below the field. Form-level problems use a red-bordered alert block on Alert Blush.

### Navigation
None. The masthead flap is the only header: a red band with a centred white pill label (ring of red inside white) and the cash-on-delivery seal at the inline start.

### Radio Seal (signature)
A 26px circle with a 2.5px ink ring on paper. Selecting it fills it flap red with a deep-red ring and stamps a white check in: `stamp` keyframes from `scale(1.6) rotate(-16deg)` to none, 0.34s on the exponential ease-out (`cubic-bezier(0.16, 1, 0.3, 1)`), transform only, from a visible state. The sent confirmation reuses the same stamp at 64px (0.42s).

### Pack Tile and Receded Column (signature)
Each pack is a whole-tile radio: cut-out packshot, radio seal, name, display price. Once a choice exists, the other tile's photo fades to opacity .62 and saturate .25, its name, price and cells turn soft roast, and its chips become print tints, all in 0.28s colour and opacity transitions. On hover-capable devices a packshot lifts 4px and a receded one recovers most of its colour.

### Sticky Order Bar
A roast-ink bar with the pack name, its price in carton yellow and a small red اطلب الآن button. It slides up in 0.36s on the ease-out once a pack is chosen and the form is off screen, and is inert while hidden.

## Do's and Don'ts

### Do:
- **Do** keep carton yellow as the page ground and the paper label as the only white surface.
- **Do** give every flavour its own carton colour and a text colour that clears 4.5:1; keep the colours in `src/data/flavours.js`.
- **Do** recede the unchosen option as a print: opacity .62 and saturate .25 on photos, soft-roast text, chips at 22% tint with a 75% border.
- **Do** keep focus rings roast ink (3px, 3px offset; 2px offset on fields).
- **Do** set prices and counts at 800 with tabular numerals, units smaller beside them.
- **Do** keep the stamp the one authored motion: transform only, from a visible state, on `cubic-bezier(0.16, 1, 0.3, 1)`; other changes are 0.15 to 0.36s colour, opacity and position transitions, and reduced motion collapses them all.
- **Do** write Arabic right to left, with phone numbers isolated (`bdi`, `dir="ltr"` inputs aligned right).

### Don't:
- **Don't** use red for headers, focus, decoration or anything outside the five reserved uses.
- **Don't** use neutral grey for text, borders or shadows; use the roast-ink strengths.
- **Don't** raise the receded chip tint above 22% without darkening its label.
- **Don't** use roast-line for text; it is an edge colour at about 3.9:1.
- **Don't** use faint roast on the paper label; it belongs to yellow surfaces.
- **Don't** add a second typeface or a system display face.
- **Don't** add scroll-triggered entrances, timers, counters or urgency devices.
- **Don't** use white product cards or a grey page; the packs sit directly on yellow.
