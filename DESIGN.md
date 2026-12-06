# Design: Sonrisa Clara

Category standard for a dental clinic, played straight. Craft bar: the best clinics in Lima.

## Color
Restrained, with one dark anchor and one accent.
- Navy `--marino` #0a2b4c: hero, reviews band, header CTA. Lighter navy #123d68 for cards on navy.
- Aqua `--aqua` #2fd3c0: only on navy (primary hero button, icons). Never as text on white.
- Teal `--teal` #0b6e65: actions and accents on light surfaces (primary button, step numbers, labels). 6.1:1 on white.
- Ink #0f1c2e for text, #475467 for secondary text. Grounds: #f6f8fb page, #eaf3f7 tinted bands, white cards.
- WhatsApp green #166534 only on the floating button.
- Dark mode follows the system setting by default; a sun/moon button in the header lets the visitor choose and the choice is saved in localStorage. theme.js (loaded in <head>, before the CSS) sets data-tema on <html> to avoid a flash; without JS the page follows prefers-color-scheme and the button is hidden. Role tokens switch: page #0b1524, surface #112033, tint #0f2236, text #e8eef5, secondary #a9b7c8, accents on dark #5fe3d2, navy-as-text #cfe1f3. Navy bands, the teal buttons and the aqua accents stay. Photos dim slightly; the header CTA turns teal. Always use role tokens (--superficie, --texto, --texto-suave, --marino-texto, --acento-texto, --banda-oscura), never --blanco or --tinta for surfaces or body text.

## Type
- Display: Instrument Serif 400 for h1, h2, service names, prices, the featured review and step numbers. Italic only in the hero headline accent and the step numbers.
- Text and UI: Plus Jakarta Sans 400/500/600/700, body 17px, line-height 1.65. h3 in sans 700 except service names.
- Scale: hero clamp(3rem→5.5rem), section titles clamp(2.5rem→4rem), featured price clamp(3.5rem→5.5rem).
- Prices are always the largest element in their block, in the serif.

## Shape and space
- Radii 10 / 16 / 24 px; buttons are pills.
- Section padding clamp(64px→112px); max width 1180px.
- Touch targets ≥44px; main buttons 52px.

## Components
- Hero: navy with soft radial light. Right side, the reception photo (rounded, revealed with a clip-path wipe on load) with the "Agenda tu evaluación" card overlapping its lower left: live open/closed status from the published hours (Lima time), weekly schedule, address, WhatsApp button.
- Photos: WebP in assets/ (hero 1200 px, others 800 px), explicit width/height, lazy except the hero. Services intro pairs the heading with the diagnosis photo; the team section shows the specialist photo; the location card opens with the treatment-room photo.
- Services bento: Limpieza and Blanqueamiento small, Ortodoncia large navy feature, Implantes full-width tinted row. Each has serif name, duration, description, serif price and a pill "Reservar" that preselects the form.
- Reviews: editorial on navy; one large serif pull quote, two smaller quotes between hairlines.
- Team, FAQ: hairline lists, no boxes. Steps: serif italic numbers over a navy rule.
- Map: facade with soft radial tint; Google iframe only after click, with a note that Google may set cookies.
- Privacy page (privacidad.html): same header (brand + theme button) and footer, single 720px reading column, serif headings. Linked from the footer, under the form and from the map facade.

## Motion
- Focal moment: the hero photo wipes in from the right and the agenda card rises over it (once, on load).
- Sections and list items fade up gently when scrolled into view, with a short stagger inside lists. Content is visible by default; hiding only happens when JS runs and the visitor has not asked for reduced motion.
- The floating WhatsApp button hides while the hero is on screen.
- All motion off under prefers-reduced-motion.

## Constraints
Vanilla HTML/CSS/JS, self-hosted fonts, strict CSP (no inline styles or scripts), noindex, demo notice always visible.
