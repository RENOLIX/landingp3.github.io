---
version: 1
slug: "index-html"
primary_target: "index.html"
related_targets: ["src/App.jsx","src/styles.css"]
---

## Scope

index.html, the whole Magigoût assortments order page. Visitor mode: Persuade.

## Audience, job, action

Algerian home cooks on a phone, mostly from @magigoutalgerie on Instagram. Job: pick التشكيلة الأولى (1000 دج) or التشكيلة الثانية (1500 دج) and order it for cash on delivery. Action: choose a pack, fill name, phone, wilaya and address, press اطلب الآن.

## Proof and content

The real cut-out packshots (public/packs/), the exact contents of each pack written as Arabic text, both prices, cash on delivery, delivery fee confirmed by phone. No reviews, counters, timers or stock claims.

## Constraints

Structure pinned by the client's sketch: header (centred label; the round mark top right was removed at the client's request), two packs side by side with radio and price, contents lists with arrows, then four fields and the order button. The client asked for drawn arrows pointing to real text, never the photo's baked-in captions. Order reception is not configured yet: the form must say so instead of faking success.

## Direction contract

THESIS: The page is a Magigoût carton opened flat. Every flavour keeps the colour of its own box, so the two assortments read as two swatch columns compared row by row. It refuses the generic COD landing: white product cards, a red order slab, timers and borrowed urgency.

OWN-WORLD: Packaging yellow is the ground of the whole page. The carton's red top flap carries the masthead. Flavour chips are solid carton colours (chicken red, lamb brown, beef green, cheese orange, harira brick, vegetable leaf, garlic-parsley cream, tomato, saffron, smen butter) with white or roast-brown text. The order panel is the carton's white back label, ruled in thin ink. Round carton seals mark the chosen pack. One rounded Arabic sans (Rubik) sets everything from labels to price numerals. Ink is deep roast brown, never grey.

STORY: The visitor sees both assortments as real boxes, reads exactly which boxes and flavours each holds, aligned row by row, taps one, fills four fields and orders, knowing payment is on delivery and the delivery fee is confirmed by phone.

FIRST VIEWPORT: Phone 390 x 844: red flap masthead, white ماجيقو label centred, nothing else (the client had the cash-on-delivery seal removed). Below it on yellow, the two cut-out packs side by side, each with its radio, name and price at display size, and drawn arrows leading down into the first swatch rows. The primary action is the pack choice, in view. Once a pack is chosen and the form is off screen, a bottom bar offers اطلب الآن. Desktop: same order in a centred column, packs larger.

FORM: Le code couleur des saveurs, position 1 on the ordered list, taken as the pick over the assigned leaflet direction. seed:127a4376a96ef8a8. Signature interaction: choosing a pack stamps its radio like a carton seal and lights its chips at full carton colour while the other column recedes to a muted print. Motion grammar: that one stamp, exponential ease-out from a visible default; no scroll-triggered entrances.

FINISH: unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance

## Unresolved

Order destination (Google Sheets, Web3Forms or WhatsApp) to be filled in public/config.js. No logo file: the masthead uses a set-text label, not the brand's script logo.
