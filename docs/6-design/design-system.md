# Second Look design system

## Purpose

This document defines the visual and interaction system for Second Look. Use it as the source of truth when adding product pages, settings, review history, account areas, or future workflow screens. New pages should feel like the same product even when their content changes.

The product helps senior living and healthcare teams review a screen for UX and accessibility issues. The UI should feel calm, specific, trustworthy, and human. It should never feel like a medical dashboard or a generic AI tool.

## Brand direction

Second Look is an expert second opinion for care experiences. The visual language combines editorial product design with soft healthcare warmth. Use clear typography, warm paper surfaces, deep blue structure, and a small number of expressive accent colors.

The interface should make the next action obvious. Decorative color belongs on surfaces, status markers, and moments of emphasis. It should not compete with the upload flow or the finding content.

## Color tokens

| Token | Value | Use |
|---|---|---|
| `--paper` | `#F7F5EF` | Main page background; warm, low-glare canvas |
| `--paper-2` | `#E8EFE9` | Secondary sections and quiet panels |
| `--ink` | `#17232A` | Primary text, buttons, strong borders |
| `--muted` | `#52616A` | Supporting text and metadata |
| `--line` | `#C7D0C9` | Borders, dividers, input outlines |
| `--blue` | `#173D50` | Brand structure, hero surfaces, deep emphasis |
| `--blue-2` | `#2C6B75` | Links, labels, interactive accents |
| `--mint` | `#A9F0C9` | Primary positive accent and scan signal |
| `--yellow` | `#FFD66F` | Attention, major findings, progress |
| `--coral` | `#FF967D` | Critical findings, danger emphasis, focus accent |
| `--lavender` | `#D9D4FF` | Secondary accent and alternating surfaces |
| `--sky` | `#BDE8F3` | Calm informational accent |
| `--white` | `#FFFEFA` | Cards, inputs, menus, modal surfaces |

Use the palette in this order: ink for text, paper for the canvas, blue for structure, mint for action or progress, yellow/coral for severity, and lavender/sky for secondary variation. Do not use accent colors for long paragraphs or large body-text regions.

### Severity colors

- **Critical:** coral background with ink text.
- **Major:** yellow background with ink text.
- **Minor:** mint background with ink text.

Severity must be paired with a written label. Never communicate severity through color alone.

## Typography

Use Inter for all interface text. Use DM Mono for eyebrow labels, metadata, counters, state labels, and technical references. Load both from Google Fonts in prototypes. A production app can self-host equivalent files.

| Role | Size | Weight | Notes |
|---|---:|---:|---|
| Display | `64–106px` | 800 | Short hero statements; tight letter spacing |
| Page title | `36–62px` | 800 | One clear title per page |
| Section title | `34–60px` | 700–800 | Editorial, compact line height |
| Card title | `17–22px` | 700 | Keep finding titles to two lines where possible |
| Body | `16–18px` | 400–500 | Minimum base size is 16px |
| Metadata | `11–14px` | 500–600 | Use DM Mono for labels and counters |

Headlines use negative letter spacing. Body text uses normal spacing and a line height between 1.45 and 1.6. Keep paragraphs short.

## Spacing and shape

Use a 4px base unit. Common spacing values are 8, 12, 16, 20, 24, 28, 32, 42, 56, and 72px. Use 16–24px inside cards and 28–42px inside main panels.

Use 12px radius for small controls, 16–18px for cards, and 22px for primary panels. Use pill shapes only for buttons, filters, and compact badges. Avoid rounding every element.

Borders are 1px and low contrast. Shadows are soft and wide: `0 20px 55px #173D501F`. Use lift on hover sparingly. A card should move no more than 2–5px.

## Layout rules

The product page uses asymmetrical editorial compositions. The demo uses a focused upload panel and a findings panel that is hidden until the user starts a review. Never show an empty findings column on the initial demo state.

The demo states are: initial upload, loading, error, not sure, and results. The right-side findings area is revealed only after Review is clicked. On mobile, results use a full-screen dialog with a close action. Upload remains the primary task until review begins.

Desktop uses a two-column split after review begins. The upload panel is about 43% wide. Results scroll independently. Mobile uses a single column. The results dialog uses a dimmed backdrop, a rounded inner panel, and its own scroll area.

## Shared navigation

Every page uses a small top navigation with the Second Look wordmark, a contextual link, and a Menu button. The Menu button is at least 44px tall. It opens a compact popover with links to Product page, Try the demo, How it works, and The Five Loads Lens.

The menu must support keyboard use. The Escape key closes it and returns focus to the Menu button. Clicking outside closes it. The active page can be indicated with stronger ink color or a small mint marker.

Future pages should reuse the same menu labels and order. Add new pages below the existing items instead of replacing the core routes.

## Core components

### Button

Buttons are at least 44px tall, use 999px radius, and have a 1px ink border. The primary button uses ink background with paper text. Secondary buttons use a transparent or paper background. Hover moves the button upward 2px and adds a small ink shadow. Press removes the shadow.

### Upload dropzone

The upload zone uses a white-to-mint surface, a dashed border, a 20px radius, and a clear upload icon. It must state file types, size limit, and one-screen constraint. The dropzone and file picker must be keyboard reachable.

### Finding card

Finding cards use a white surface, 1px border, 17px radius, and a collapsible summary row. The summary includes severity, finding title, confidence, and a chevron. Expanded cards reveal Why it matters, Fix, Source, and feedback actions.

### Status panel

Loading uses a visible scan line, a calm animated sheen, a progress indicator, and the message “About 30 seconds to complete this.” Keep motion purposeful. Respect `prefers-reduced-motion`.

### Menu popover

The menu popover is 240px wide on desktop, uses a white surface, 1px border, 18px radius, and a soft shadow. Menu items are 44px or taller and have a clear hover and focus state.

## Motion

Use short ease-out transitions around 180–350ms. Use a scan animation only while the product is doing work. Use reveal motion for page entry and card expansion. Do not animate static empty states.

Every animation must have a reduced-motion fallback:

```css
@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
    scroll-behavior: auto !important;
  }
}
```

## Accessibility rules

Use WCAG 2.2 AA as the baseline. Keep text contrast at 4.5:1 or higher, use at least 16px body text, keep touch targets at least 44×44px, and show a visible focus ring. Use semantic buttons and links. Label every input. Use `aria-live="polite"` for loading and results messages.

Do not rely on color alone for severity, selection, errors, or progress. Keep the interface usable at 320px wide and 200% zoom. Prevent horizontal scrolling.

## Claude Code implementation brief

When adding a new page, start from the existing CSS variables and shared navigation pattern. Preserve the warm paper canvas, deep ink text, blue structure, mint action signal, and coral/yellow severity accents. Use Inter and DM Mono. Keep the first action obvious. Keep empty states quiet. Do not introduce gradients, shadows, or colors that compete with a high-stakes review decision.

For each new route, include a page title, a route entry, a shared Menu link, visible focus states, keyboard behavior, responsive styles, and reduced-motion support. Keep component names and tokens stable so the system can be moved into React or Next.js without redesigning the interface.
