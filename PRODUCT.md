# Product
<!-- impeccable:product-schema 1 -->

## Platform
web

## Stack
Static HTML, CSS and vanilla JavaScript. Fonts self-hosted in `fonts/`. Deployed to Cloudflare Workers from GitHub on push. Strict CSP in `_headers`: no inline styles or scripts, fonts and styles from the site itself only, Google allowed only as the map iframe.

## Users
People in Lima looking for a dentist: they want to know what a treatment costs and how long it takes, then book without calling. They browse mostly on their phones and reach out by WhatsApp.

## Product Purpose
Demonstration landing page for a fictitious clinic, Clínica Dental Sonrisa Clara (San Isidro, Lima). It is built as if the clinic were real, so that small-business owners can see the result they would get. Success is a patient who checks prices and then opens WhatsApp with a ready-made message.

## Positioning
Prices and durations are visible before contact, and booking happens in WhatsApp with the treatment already chosen.

## Operating Context
Visitors arrive from social media links (TikTok, LinkedIn, Facebook, WhatsApp). The form does not send data anywhere: it builds a WhatsApp message.

## Capabilities and Constraints
- Primary path: see prices, then WhatsApp. Floating WhatsApp button and form both open WhatsApp.
- Must keep: the four treatments with price and duration (Limpieza Dental S/ 120, 45 min; Ortodoncia desde S/ 180 al mes; Blanqueamiento S/ 280, 1 hora; Implantes desde S/ 1,400), the three example reviews, the four FAQs, the map loaded on demand.
- Must keep the demo notice, `noindex`, and fictitious data clearly labeled (COP 00000, placeholder phone).

## Evidence on Hand
Stock reference photos in `assets/` (reception, digital diagnosis, specialist at work, treatment room), credited in the footer as stock; the people shown are not the clinic's patients or staff. No real patients, testimonials, credentials or results. Reviews are examples and must stay labeled as such. Do not invent statistics, awards, years of experience or patient counts.

## Product Principles
- Price first: the visitor knows the cost before writing.
- One way to book: WhatsApp, with the message prepared.
- Honest demo: nothing fictitious is presented as real.

## Accessibility & Inclusion
WCAG AA. Keyboard-usable modal and menu, visible labels, reduced-motion support.

## Brand Commitments
- Visual direction: the dental-clinic category standard, played straight (chosen by the user over rolled directions). Craft bar: the best dental clinics in Lima, executed better.
