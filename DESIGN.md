---
name: Magigoût
description: A Magigoût carton opened flat. Yellow ground, red flap, two packs with their contents written out under drawn arrows, and the white back label as the order form.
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
  list-count:
    fontFamily: "'Rubik Variable', 'Segoe UI', Tahoma, sans-serif"
    fontSize: "22px"
    fontWeight: 800
    lineHeight: 1.3
    fontFeature: "tnum"
  list-count-wide:
    fontFamily: "'Rubik Variable', 'Segoe UI', Tahoma, sans-serif"
    fontSize: "27px"
    fontWeight: 800
    lineHeight: 1.3
    fontFeature: "tnum"
  list-item:
    fontFamily: "'Rubik Variable', 'Segoe UI', Tahoma, sans-serif"
    fontSize: "16px"
    fontWeight: 700
    lineHeight: 1.3
  list-item-wide:
    fontFamily: "'Rubik Variable', 'Segoe UI', Tahoma, sans-serif"
    fontSize: "17px"
    fontWeight: 700
    lineHeight: 1.3
  list-unit:
    fontFamily: "'Rubik Variable', 'Segoe UI', Tahoma, sans-serif"
    fontSize: "14px"
    fontWeight: 500
    lineHeight: 1.5
  list-flavours:
    fontFamily: "'Rubik Variable', 'Segoe UI', Tahoma, sans-serif"
    fontSize: "15px"
    fontWeight: 600
    lineHeight: 1.45
  list-flavours-wide:
    fontFamily: "'Rubik Variable', 'Segoe UI', Tahoma, sans-serif"
    fontSize: "16px"
    fontWeight: 600
    lineHeight: 1.45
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
  error:
    fontFamily: "'Rubik Variable', 'Segoe UI', Tahoma, sans-serif"
    fontSize: "14px"
    fontWeight: 600
    lineHeight: 1.5
  masthead-latin:
    fontFamily: "'Rubik Variable', 'Segoe UI', Tahoma, sans-serif"
    fontSize: "11px"
    fontWeight: 600
    lineHeight: 1
    letterSpacing: "0.08em"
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
  input-field:
    backgroundColor: "{colors.white}"
    textColor: "{colors.roast-ink}"
    typography: "{typography.body}"
    rounded: "{rounded.field}"
    padding: "12px 14px"
    height: "52px"
  input-field-error:
    backgroundColor: "{colors.error-field}"
  alert:
    backgroundColor: "{colors.alert-fill}"
    textColor: "{colors.flap-red-deep}"
    rounded: "{rounded.field}"
    padding: "12px 14px"
  option-card:
    backgroundColor: "{colors.white}"
    textColor: "{colors.roast-ink}"
    rounded: "{rounded.field}"
    padding: "10px"
  option-card-on:
    backgroundColor: "{colors.yellow-tint}"
  contents-item:
    textColor: "{colors.roast-ink}"
    typography: "{typography.list-item}"
    padding: "10px 4px 11px"
  contents-unit:
    textColor: "{colors.roast-ink-soft}"
    typography: "{typography.list-unit}"
  contents-flavours:
    textColor: "{colors.flap-red-deep}"
    typography: "{typography.list-flavours}"
  contents-receded:
    textColor: "{colors.roast-ink-soft}"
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
---

# Design System: Magigoût

## Overview

**Creative North Star: "The Carton Opened Flat"**

The page is a Magigoût box unfolded onto the table. Packaging yellow is the ground of everything, the box's red top flap carries the masthead, and the white back label becomes the order form. The two packs stand side by side as cut-out packshots, and a drawn arrow under each points down to that pack's contents, written out as a plain list: how many boxes of what, how many units per box, and which flavours.

The system is warm, dense and direct, built for a phone held in one hand. One rounded Arabic sans sets everything from the masthead label to the price numerals, always heavy where it matters (800 for prices, counts and titles). Ink is roast brown, never grey. Surfaces are flat colour with printed details (dashed rules, round radio seals) and only soft, low shadows that lift real objects: the packshots, the paper label, the red button. The page is right to left Arabic (`lang="ar" dir="rtl"`) throughout.

The one moment of motion is the stamp: choosing a pack presses its radio like a carton seal, and the other pack recedes, its photo faded and its list in soft roast. Nothing enters on scroll.

**Key Characteristics:**
- Carton yellow ground, red flap masthead, white paper label for the form.
- Each pack's contents written as text under a drawn arrow: bold count and item, units, flavours in deep red.
- One typeface, Rubik Variable, self-hosted; weight does the hierarchy.
- Roast-brown ink at every text and focus level; red is a reserved signal.
- The chosen pack stays at full strength, the other recedes to soft roast.
- One authored motion, the stamp; everything else is short colour and opacity.

## Colors

A packaging palette: saturated carton yellow and flap red, roast-brown ink and warm paper.

### Primary
- **Carton Yellow** (`carton-yellow`): the ground of the whole page, behind the packs, the contents lists and the sticky bar's price. The page has no white or grey background anywhere outside the paper label.
- **Deep Carton Yellow** (`carton-yellow-deep`): the footer band and the scrollbar track; the yellow one fold further down the box.

### Secondary
- **Flap Red** (`flap-red`): the masthead flap, the اطلب الآن button, the selected radio stamp, the sent stamp, error borders, text selection, the caret and the native accent colour.
- **Deep Flap Red** (`flap-red-deep`): the red at text weight. Prices on the paper label, the flavour line of each contents item, error text, the footer slogan, the flap's bottom fold (5px), and the button's hover and sending state.

### Neutral
- **Roast Ink** (`roast-ink`): all primary text, the contents counts and items, field and panel borders, the order header rule, focus rings, the radio ring at rest, the drawn arrows and the sticky bar's body.
- **Soft Roast** (`roast-ink-soft`): secondary text (subtitles, units per box, summary terms, footer text) and every text in the receded pack, its flavour line included.
- **Faint Roast** (`roast-ink-faint`): the 2px dashed rules between contents items and above the footer, used only on yellow surfaces.
- **Roast Line** (`roast-line`): the solid rule and control edge on the paper label: unselected option cards, the dashed summary and recap borders. About 3.9:1 on white, so it is for edges, never text.
- **Label Paper** (`label-paper`): the order panel and the unselected radio fill. Inputs and option cards sit on pure white inside it.
- **Yellow Tint** (`yellow-tint`): the selected option card on the paper label.

### State and Utility
- **Roast Placeholder** (`placeholder`): placeholder text in fields, a lighter roast that still reads on white.
- **Error Field Blush** (`error-field`): the fill of a field in error, under its red border.
- **Alert Blush** (`alert-fill`): the fill of the form-level alert block, with a red border and deep-red text.
- **WhatsApp Green** (`whatsapp`): only the full-width WhatsApp hand-off button, shown when orders are routed through WhatsApp and the visitor must send the message to finish. It is the one colour outside the carton palette, and it belongs to that channel alone.

### Named Rules
**The Reserved Red Rule.** Red marks six things only: the masthead flap, prices on the paper label, the flavour line in the contents lists (deep red, text weight), the اطلب الآن button, the selected radio stamp, and errors. Headers are ink on paper over an ink rule. Red never marks focus.

**The Roast Ink Rule.** Text, rules and focus are roast brown at three strengths (ink, soft, faint). No neutral grey enters the page.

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
- **List Count** (800, 22px; **List Count Wide** 27px from 720px, tabular): the bold box count that opens each contents item.
- **List Item** (700, 16px, 1.3; **List Item Wide** 17px from 720px): the item after the count, in ink.
- **List Unit** (500, 14px): the units per box, in soft roast.
- **List Flavours** (600, 15px, 1.45, balanced wrap; **List Flavours Wide** 16px from 720px): the flavours joined with "، ", in deep flap red.
- **Action** (800, 20px): the order and WhatsApp buttons. **Action Compact** (800, 17px) sets the sticky bar button and the ghost button.
- **Sticky Price** (800, 19px): the chosen pack's price in carton yellow on the sticky bar.
- **Body** (400, 16px, 1.5): running text and field values. Fields stay at 16px so phones never zoom.
- **Label** (700, 15.5px): field labels and legends.
- **Pack Name** (700, 16px; **Pack Name Wide** 19px from 720px): the name beside each pack's radio seal.
- **Error** (600, 14px): field error messages in deep red. The cash-on-delivery line is 14.5px/500 in soft roast.
- The small Latin name under the masthead label is 11px/600 at 0.08em.

### Named Rules
**The One Face Rule.** Rubik sets every word and numeral. Hierarchy comes from weight (500 to 800) and size, never from a second family.

**The Heavy Number Rule.** Prices and counts are 800 with tabular numerals; their units and items are smaller and lighter beside them.

## Layout

A single centred column, max 760px, padded 12px on phones and 24px from 720px. The two packs, the arrows and the two contents lists share one two-column structure (1fr 1fr, 10px gap, 28px from 720px), so each list sits directly under its own pack and arrow. Each list is a centred stack of items, padded 10px 4px 11px, separated by 2px dashed faint-roast rules; each list runs to its own length. The order panel follows in the same column (30px above, 44px wide) with 18px between fields, padded 18px 16px 20px and 26px 32px 28px wide. A fixed sticky bar (max 560px, 10px from the edges plus safe area) carries the chosen pack and اطلب الآن once the form is off screen. The footer is a full-width deep-yellow band with 96px bottom padding to clear the bar. Spacing is a tight 4/6/8/10/14/16 rhythm with 24 to 40px between major blocks. One breakpoint (720px) enlarges type and gaps; the layout never reflows to a different structure.

## Elevation & Depth

Depth comes from flat stacked materials (yellow ground, red flap, paper label) with soft, low, warm shadows that only sit under real objects. No hard offset shadows, no glass, no grey shadows.

### Shadow Vocabulary
- **Flap fold** (`box-shadow: 0 8px 16px -10px rgb(74 8 4 / 0.6)`): under the masthead flap.
- **Flap label** (`box-shadow: inset 0 0 0 2px #b5130e, 0 0 0 3px #fff, 0 6px 12px -6px rgb(74 8 4 / 0.7)`): the red-in-white ring and contact shadow of the masthead label.
- **Packshot** (`filter: drop-shadow(0 8px 9px rgb(90 50 0 / 0.3))`): under the cut-out packs; 0.16 when receded.
- **Paper label** (`box-shadow: 0 22px 40px -26px rgb(74 40 0 / 0.8)`): under the order panel.
- **Red button** (`box-shadow: 0 12px 20px -12px rgb(140 15 11 / 0.9)`): under the full-width order button.
- **Sticky bar** (`box-shadow: 0 16px 30px -14px rgb(43 23 9 / 0.85)`).

### Named Rules
**The Tinted Shadow Rule.** Every shadow is tinted from the surface above it (red-brown under red, roast under paper and ink) with a negative spread so it stays a contact shadow.

## Shapes

Rounded carton forms. The masthead label and the button's price pill are full pills (999px). Controls are softly rounded (14px fields and options, 16px buttons, 18px sticky bar); the paper label (24px) and pack tiles (22px) are the largest radii. Radios and the sent stamp are perfect circles. Printed details recur: dashed rules between contents items, dashed recap and summary borders, and the round radio seals that stamp the chosen pack. Borders are heavy and solid (2px ink on fields and the panel, 2.5px on radios). Arrows and icons are drawn inline SVG in one stroke weight.

## Components

### Buttons
Big, red and thumb-sized.
- **Shape:** gently rounded (16px).
- **Order (primary):** flap red, white 20px/800 text, 58px tall, full width, with the price in a translucent white pill (rgb(255 255 255 / 0.18)) beside the label.
- **Hover / Active / Busy:** hover deepens to flap-red-deep in 0.18s; active presses `translateY(1px) scale(0.99)`; sending keeps the deep red, shows a spinner and the progress cursor.
- **Ghost:** transparent, 2px roast-ink border, 50px tall, 17px; used for the secondary WhatsApp contact after a confirmed send.
- **WhatsApp:** WhatsApp green, white 20px/800 text, 58px tall, full width; only for the WhatsApp hand-off step.
- **Link button:** roast-ink 700 underlined text for "start over".

### Contents List
Plain written contents under each pack's arrow (`.contents` > `ul.list[data-pack]` > `li.list__item`).
- **Item:** three centred lines: the count (List Count, 800, tabular) and item (List Item, 700) in ink; the units per box (List Unit) in soft roast, omitted when the item has none; the flavours joined with "، " (List Flavours) in deep flap red.
- **Rules:** 2px dashed faint-roast rule between items, none above the first.
- **State:** before a choice, both lists are at full strength. Once a pack is chosen, the other pack's list turns soft roast throughout, flavour line included.

### Cards / Containers
- **Order panel (the white back label):** label-paper, 2px roast-ink border, 24px radius, paper-label shadow, header in 22px/800 ink over a 2px ink rule.
- **Option cards:** white, 2px roast-line border, 14px radius, radio seal plus name and deep-red price; selected becomes ink-bordered on yellow tint; in error, red-bordered.
- **Summary and recap:** dashed roast-line borders, terms in soft roast, values in 700 ink.

### Inputs / Fields
- **Style:** white, 2px roast-ink border, 14px radius, 52px minimum height, 16px text, placeholder in Roast Placeholder. The select carries a drawn chevron on the inline-end side.
- **Focus:** 3px roast-ink outline, 2px offset.
- **Error:** red border, Error Field Blush fill, and a deep-red 14px/600 message with an alert icon below the field. Form-level problems use a red-bordered alert block on Alert Blush.

### Navigation
None. The masthead flap is the only header: a red band with a centred white pill label (ring of red inside white) holding ماجيقو and the small Latin name, nothing else.

### Radio Seal (signature)
A 26px circle with a 2.5px ink ring on paper. Selecting it fills it flap red with a deep-red ring and stamps a white check in: `stamp` keyframes from `scale(1.6) rotate(-16deg)` to none, 0.34s on the exponential ease-out (`cubic-bezier(0.16, 1, 0.3, 1)`), transform only, from a visible state. The sent confirmation reuses the same stamp at 64px (0.42s).

### Pack Tile and Receded Pack (signature)
Each pack is a whole-tile radio: cut-out packshot, radio seal, name, display price. Once a choice exists, the other tile's photo fades to opacity .62 and saturate .25, and its name, price and contents list turn soft roast, in 0.28s colour and opacity transitions. On hover-capable devices a packshot lifts 4px and a receded one recovers most of its colour.

### Sticky Order Bar
A roast-ink bar with the pack name, its price in carton yellow and a small red اطلب الآن button. It slides up in 0.36s on the ease-out once a pack is chosen and the form is off screen, and is inert while hidden.

## Do's and Don'ts

### Do:
- **Do** keep carton yellow as the page ground and the paper label as the only white surface.
- **Do** write each pack's contents as text under its own drawn arrow: bold count and item in ink, units in soft roast, flavours in deep red joined with "، ".
- **Do** recede the unchosen pack: opacity .62 and saturate .25 on its photo, soft-roast text on its name, price and whole list.
- **Do** keep focus rings roast ink (3px, 3px offset; 2px offset on fields).
- **Do** set prices and counts at 800 with tabular numerals, units smaller beside them.
- **Do** keep the stamp the one authored motion: transform only, from a visible state, on `cubic-bezier(0.16, 1, 0.3, 1)`; other changes are 0.15 to 0.36s colour, opacity and position transitions, and reduced motion collapses them all.
- **Do** write Arabic right to left, with phone numbers isolated (`bdi`, `dir="ltr"` inputs aligned right).

### Don't:
- **Don't** use red for headers, focus, decoration or anything outside the six reserved uses.
- **Don't** use neutral grey for text, borders or shadows; use the roast-ink strengths.
- **Don't** use roast-line for text; it is an edge colour at about 3.9:1.
- **Don't** use faint roast on the paper label; it belongs to yellow surfaces.
- **Don't** add a second typeface or a system display face.
- **Don't** add scroll-triggered entrances, timers, counters or urgency devices.
- **Don't** use white product cards or a grey page; the packs sit directly on yellow.
- **Don't** point arrows at the photo's baked-in captions; they lead to the written list.
