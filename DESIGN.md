---
name: Tortie.sh
description: After Hours pairs a sunset pixel skyline with a real Mac workspace.
colors:
  canvas: "#140e21"
  sidebar: "#1f172e"
  surface: "#2e223d"
  border: "#3c2c48"
  border-strong: "#685572"
  text-primary: "#fff8ee"
  text-secondary: "#e5d9e6"
  text-muted: "#bcabc5"
  action: "#ffd0b8"
  action-hover: "#ffe4d4"
  action-ink: "#2b1229"
  link: "#ffb29f"
  attention: "#f6cc69"
typography:
  display:
    fontFamily: "Source Serif 4, Georgia, serif"
    fontSize: "clamp(57px, 6.5vw, 104px)"
    fontWeight: 520
    lineHeight: 1.02
    letterSpacing: "-0.04em"
  headline:
    fontFamily: "Source Serif 4, Georgia, serif"
    fontSize: "clamp(37px, 4.25vw, 61px)"
    fontWeight: 460
    lineHeight: 1.02
    letterSpacing: "-0.035em"
  body:
    fontFamily: "Manrope, system-ui, sans-serif"
    fontSize: "16px"
    fontWeight: 480
    lineHeight: 1.6
rounded:
  sm: "4px"
  md: "8px"
  lg: "10px"
  action: "26px"
spacing:
  xs: "4px"
  sm: "8px"
  md: "16px"
  lg: "24px"
  xl: "48px"
components:
  button-primary:
    backgroundColor: "{colors.action}"
    textColor: "{colors.action-ink}"
    rounded: "{rounded.action}"
    padding: "12px 22px"
    height: "50px"
  button-secondary:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.text-primary}"
    rounded: "{rounded.action}"
    padding: "12px 22px"
    height: "50px"
---

# Tortie.sh · After Hours

## Overview

Tortie keeps coding sessions running beyond the app window. The homepage follows the blue-seamed cat from a rooftop at sunset to a quiet window after midnight. The product stays recognizable throughout. Use the actual Mac screenshot, recordings and interactive demo with sample projects. Leave the product renderer and its colors intact.

## Colors

The web palette lives in `src/styles/site.css`. Apply cream and lavender type over plum surfaces, peach to navigation and actions, and amber to limited support or attention. Use one filled download action for macOS in each action group. Keep the iPhone link secondary. The app and its embedded demos retain the graphite tokens in `src/styles/tokens.css`.

## Typography

Use locally hosted Source Serif 4 for headings, including true italic emphasis on “continues.” Use Manrope for prose and controls, the system monospace for code, and system sans for the TORTIE.sh wordmark. Preserve the cat mark, the 600 weight and .06em tracking on TORTIE and the 400 weight and .02em tracking on .sh. Maintain generous line spacing and a readable line length in long guides.

## Layout

The home mast overlays the sky until scroll. The promise, platform choices and demo are centered. Keep both the sun and cat clear of the window. On small screens, stack the copy, full skyline and app window without stretching the illustration. The five feature recordings share a filmstrip with explicit controls. A small rooftop route tracks the original five fit-check questions. Follow with three resource rows, the late-night download scene and the site footer.

Documentation keeps its searchable section rail and in-page navigation. The comparison keeps real tables, anchored row labels and product headers. At 320px, only the matrix, long code, data tables and the filmstrip can scroll horizontally.

## Elevation & Depth

Stars, reflections and the horizon move independently of the real product window. Keep parallax modest and suspend it outside the viewport. Respect reduced motion and expose a motion control. Never move or distort captured product pixels to simulate app activity.

## Shapes

Use rounded primary actions, compact radii on operating controls, and one-pixel borders to separate surfaces. Preserve the square edges of pixel art and the app's native window geometry.

## Components

- Keep Compare, Docs, Changelog, GitHub and the direct Mac download in the shared navigation. Use a disclosure at narrow widths.
- Open the live demo from the poster or its play label. Provide close, full screen where supported, and small-screen zoom. Keep the poster available whenever the dialog is closed.
- Let readers select, swipe, play, pause and enlarge the original recordings. Support keyboard navigation, deep links and direct access to every feature.
- Preserve documented, limited, absent, unknown and inapplicable values. Make evidence and review dates accessible without hover. Keep the comparison key, category navigation and shortlist available in full screen.
- Use visible focus, descriptive alternative text, touch-sized actions and a keyboard exit for each overlay.
