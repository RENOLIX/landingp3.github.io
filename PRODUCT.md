# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Stack

React + Vite (user's choice, 2026-12-21). Published on GitHub Pages from the repository RENOLIX/landingp3.github.io through a GitHub Actions workflow, like the user's other React sites (yayou.github.io).

## Users

Algerian home cooks, usually the person who shops and cooks for the family, who follow Magigoût on Instagram (@magigoutalgerie) or reach the page from its posts and ads. Almost always on a phone. They compare the two assortments, pick one and order for cash on delivery.

## Product Purpose

A one-page order page for two Magigoût assortments (التشكيلات): choose a pack, fill in the Arabic order form, receive the pack at home or at a delivery desk and pay on delivery. Success = completed order forms.

## Positioning

Magigoût (ماجيقو) is an Algerian seasoning brand: bouillon powder in sachets (chicken, lamb, beef, cheese, vegetables, chicken and vegetables), bouillon cubes in tubs and tablets (beef, chicken, harira, garlic and parsley, tomato, saffron, smen) and harira soup sachets. The assortments bundle several boxes and flavours at one fixed price, sold directly by the brand with delivery to the door.

## Operating Context

- Before this page, the brand took assortment orders on WhatsApp with home delivery ("توصلكم حق للدار").
- Cash on delivery, confirmed by the user (2026-12-21). Delivery fees follow the user's NutriGum shop (2026-12-22): one home and one desk price per wilaya, in src/data/delivery.js. Wilayas 54 and 56 have no rate there: the fee is confirmed by phone.
- Wilaya list: the 58 wilayas, as on the user's other Algerian landing pages.

## Capabilities and Constraints

- Two packs at fixed prices:
  - التشكيلة الأولى, 1000 DA: 3 boxes of Magigoût sachets (30 sachets per box) in chicken, lamb and beef; 2 boxes of sachets (15 sachets per box) in cheese and harira.
  - التشكيلة الثانية, 1500 DA: 2 boxes of sachets (30 per box) in chicken and lamb; 3 boxes of sachets (15 per box) in cheese, vegetables, chicken and vegetables; 2 tubs of cubes (22 cubes per tub) in beef and chicken; 6 tablets of cubes in harira, garlic and parsley, tomato, saffron, smen and chicken; 1 Magigoût harira sachet.
- Page structure pinned by the client's sketch (2026-12-21): a header (title, round mark at the top right), the two packs side by side (cut-out product photo, radio choice, price, contents list), then the order form (pack choice, name, phone, wilaya, address) and a "Commander" button.
- The order form also asks for the commune (dropdown filled from the wilaya, 1541 communes) and home or desk delivery, and shows the total (client request, 2026-12-22). The address is optional and only asked for home delivery.
- Form and page copy in Modern Standard Arabic, never Darija (client request, 2026-12-22), right to left.
- Order destination undecided ("on verra après", 2026-12-21). Until one is configured, the form must never tell a visitor that the order was sent.

## Brand Commitments

- Name: Magigoût, written ماجيقو in Arabic.
- Slogan used by the brand: "ماجيقو.. سر بنة زمان". It is Darija, so it is not shown on this page.
- Packaging: one colour per flavour (chicken red and yellow, lamb brown, beef green, cheese orange, harira red), red Magigoût script wordmark, round red logo. Logo in use: the white flag with the blue and red wordmark, public/logo.svg (vector redraw traced from the client's Instagram profile picture).
- Voice on this page: Modern Standard Arabic, plain and direct. (The brand's Instagram speaks Darija.)

## Evidence on Hand

- Two Instagram slides from @magigoutalgerie (التشكيلة الأولى and التشكيلة الثانية) with prices and contents; the product photos on the page are cut out from these screenshots, so they are about 900 px wide at best.
- The client's hand-drawn sketch of the page.
- Absent, never to be invented: high-resolution product photos, reviews or testimonials, order counts, stock or deadline claims.

## Product Principles

- The pack choice is the decision: both packs comparable at a glance, every box and flavour spelled out.
- The order stays one thumb movement away on a phone.
- An order is reported as sent only when a configured destination received it.
- Prices are unambiguous at every mention: 1000 دج and 1500 دج.
