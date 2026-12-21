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

Structure pinned by the client's sketch: header (centred label; the round cash-on-delivery seal was removed at the client's request), two packs side by side with radio and price, a drawn arrow under each pointing to that pack's written contents list, then four fields and the order button. The client asked for drawn arrows pointing to real text, never the photo's baked-in captions, and replaced the row-by-row swatch comparison (flavour-colour chips, empty cells, print-tint receding, totals row) with plain text lists. Order reception is not configured yet: the form must say so instead of faking success.

## Direction contract

THESIS: The page is a Magigoût carton opened flat: one carton-yellow page under a red flap, two packs side by side, a drawn arrow under each leading down to that pack's contents written out in plain text, and the carton's white back label as the order form. It refuses the generic COD landing: white product cards, a red order slab, timers and borrowed urgency. The client replaced the earlier flavour-swatch comparison with these plain lists.

OWN-WORLD: Packaging yellow is the ground of the whole page. The carton's red top flap carries the masthead, holding only the centred white ماجيقو label. Each pack's contents are a centred list on the yellow: a bold count and item in roast ink, the units per box in soft roast, the flavours in deep flap red, items split by dashed faint-ink rules. The order panel is the carton's white back label, ruled in thin ink. Round carton seals mark the chosen pack. One rounded Arabic sans (Rubik) sets everything from labels to price numerals. Ink is deep roast brown, never grey.

STORY: The visitor sees both assortments as real boxes, follows each drawn arrow down to a written list of exactly which boxes, how many units and which flavours that pack holds, taps one, fills four fields on the white back label and orders, knowing payment is on delivery and the delivery fee is confirmed by phone.

FIRST VIEWPORT: Phone 390 x 844: red flap masthead, white ماجيقو label centred, nothing else. Below it on the one carton-yellow page, the two cut-out packs side by side, each with its radio, name and price at display size, and a drawn arrow under each leading down into the first items of its written contents list. The primary action is the pack choice, in view. Once a pack is chosen and the form is off screen, a bottom bar offers اطلب الآن. Desktop: same order in a centred column, packs larger.

FORM: Le code couleur des saveurs, position 1 on the ordered list, taken as the pick over the assigned leaflet direction. seed:127a4376a96ef8a8. Signature interaction: choosing a pack stamps its radio like a carton seal while the other pack recedes: its photo fades and its contents list turns soft roast. The client replaced the swatch comparison this direction began with by plain written lists. Motion grammar: that one stamp, exponential ease-out from a visible default; no scroll-triggered entrances.

FINISH: unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance

## Unresolved

Order destination (Google Sheets, Web3Forms or WhatsApp) to be filled in public/config.js. No logo file: the masthead uses a set-text label, not the brand's script logo.
