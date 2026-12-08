# Brand Guidelines v2.0

> Last updated: 2026-11-14
> Status: Draft (BSCS Group Project)
> Visual direction based on the "Forbidden Flavours" food e-commerce reference: red, black, and white, condensed display type, food photography first.

## Quick Reference

| Element | Value |
|---------|-------|
| Business Name | Britt's Resto |
| Tagline | Turo mo lang. (Just point.) |
| Primary Color | #E1251B |
| Secondary Color | #000000 |
| Primary Font | Anton (display), Archivo (body) |
| Voice | Direct, Warm, Proudly Filipino |

---

## 0. Brand Core

| Item | Definition |
|------|------------|
| **Business Name** | Britt's Resto |
| **Business Type** | Home-style Filipino restaurant: dine-in, take-out, and delivery |
| **Business Description** | A carinderia that grew into a 40-seat restaurant in Sta. Mesa, Manila. Serves adobo, sisig, sinigang, lechon kawali, grilled dishes, and native desserts, cooked fresh every morning. |
| **Target Market** | College students, young workers, and families aged 16 to 45 who want a filling, home-cooked meal for ₱85 to ₱150. |
| **Products** | Rice meals, sharing platters, grill and snacks, desserts, and drinks |
| **Services** | Table reservations, private events up to 40 guests, online ordering, pick-up, delivery within 3 km, party trays |
| **Mission** | Serve fresh, filling, home-style Filipino food at prices that students and working families can pay every day. |
| **Vision** | Be the restaurant that every barangay in Sta. Mesa calls its own kitchen. |

---

## 1. Color Palette

### Primary Colors

| Name | Hex | RGB | Usage |
|------|-----|-----|-------|
| Sauce Red | #E1251B | rgb(225,37,27) | Hero, promos, and contact backgrounds (with white grid), prices, flags |
| Sauce Dark | #A8140C | rgb(168,20,12) | Sauce drip, red text on white |

### Secondary Colors

| Name | Hex | RGB | Usage |
|------|-----|-----|-------|
| Black | #000000 | rgb(0,0,0) | Text, borders, buttons, about section |
| White | #FFFFFF | rgb(255,255,255) | Page background, text on red and black |

### Neutral Palette

| Name | Hex | RGB | Usage |
|------|-----|-----|-------|
| Background | #FFFFFF | rgb(255,255,255) | Page background |
| Surface | #F2F2EF | rgb(242,242,239) | Booking section |
| Text Primary | #000000 | rgb(0,0,0) | Body text |
| Text Secondary | #5C5C5C | rgb(92,92,92) | Descriptions, notes |
| Border | #000000 | rgb(0,0,0) | 2px card and input borders |

### Pattern

Red sections use a white grid: 1px lines at 28% opacity, every 56px. Use it only on Sauce Red.

### Accessibility

- Black on white: 21:1 (AAA)
- White on Sauce Red: 4.6:1 (AA for all text sizes)
- Sauce Dark on white: 7.6:1 (AAA)

---

## 2. Typography

```css
--font-heading: 'Anton', Impact, sans-serif;   /* always uppercase */
--font-body: 'Archivo', system-ui, sans-serif;
```

| Element | Size (Desktop) | Size (Mobile) | Weight | Line Height |
|---------|----------------|---------------|--------|-------------|
| Hero headline | up to 304px (19vw) | 24vw | 400 | 0.82 |
| H2 section title | 120px | 48px | 400 | 0.92 |
| H3 card title | 24px | 24px | 400 | 1.0 |
| Body | 16px | 16px | 400 | 1.55 |
| Small | 14px | 14px | 400 | 1.5 |

Headlines are huge and fill the width. Body text stays small and plain.

---

## 3. Logo Usage

The logo is a wordmark: "BRITT'S" in Anton, with the apostrophe in Sauce Red, followed by "RESTO" in smaller red letters. A sauce drip hangs from the apostrophe in the full logo.

| Variant | File | Use Case |
|---------|------|----------|
| Horizontal | assets/logo/britts-logo-horizontal.svg | Website header, menus, receipts |
| On red | assets/logo/britts-logo-on-red.svg | Red backgrounds, bags, stickers |
| Mono | assets/logo/britts-logo-mono.svg | Stamps, single-color print |
| Icon | assets/logo/britts-logo-icon.svg | Favicon, social media profile |

- Clear space: the height of the letter "S" on all sides
- Minimum size: 100px wide for the wordmark, 24px for the icon
- Don't stretch, outline, or recolor the wordmark outside red, black, and white

---

## 4. Voice & Tone

| Trait | We Are | We Are Not |
|-------|--------|------------|
| Direct | Short sentences, exact prices | Vague promises |
| Warm | Friendly, like family | Overly formal |
| Proudly Filipino | Simple Filipino words people know ("Kain na", "Turo mo lang") | Heavy slang |

| Context | Example |
|---------|---------|
| Hero | "Turo mo lang." |
| Promo | "₱89. Any rice meal under ₱100, plus iced tea." |
| Error | "Add at least one dish to your tray first." |
| Success | "Order placed. It will be ready for pick-up in 15 minutes." |

---

## 5. Photography

- Close, top-down or 45-degree shots of real Filipino dishes
- Natural light, saturated food colors, dark or wooden tables
- People shown through hands and sharing (boodle fight, serving), not posed portraits
- Current photos are free Unsplash photos. Replace them with your own photos when possible.

---

## 6. Motion

Motion is used in one page-load moment and in response to clicks. Nothing moves on its own except the dish ticker.

| Element | Motion |
|---------|--------|
| Hero (on load) | Headline rises from a mask, the photo frame lands at a tilt, then red sauce pours down into the frame |
| Dish ticker | Scrolls slowly under the hero |
| Menu filter | Cards fade up in a short stagger |
| Add to tray | Button changes to "Added", tray count bumps |
| Photos | Slight zoom on hover |
| FAQs | Plus sign turns into a close sign |

All motion turns off when the visitor sets "reduce motion" on their device.

---

## 7. Design Components

| Component | Spec |
|-----------|------|
| Primary button | Black, white bold text, pill shape; turns red on hover |
| Secondary button | White fill on red sections |
| Cards | White, 2px black border, 6px radius, photo on top |
| Inputs | 2px black border, 6px radius |
| Price | Anton, black on white or red on white |

---

## Changelog

| Version | Date | Changes |
|---------|------|---------|
| 1.0 | 2026-11-14 | Tomato and cream draft |
| 2.0 | 2026-11-14 | New red, black, and white direction based on the user's reference; real food photos; wordmark logo |
