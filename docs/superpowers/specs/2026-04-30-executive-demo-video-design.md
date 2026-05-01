# Executive Demo Video Design

## Goal

Create a classy 54-second Remotion marketing/how-to video for Data Analyst Reporter that can be previewed in Remotion Studio and rendered as a 1920x1080 video.

## Approved Direction

The approved direction is Executive Demo: a polished product-led promo that sells the outcome while showing enough app behavior to work as a concise walkthrough.

## Storyboard

1. Opening Problem, 0-8 seconds: introduce the core message, "Your business data should tell you what to do next."
2. Dashboard Reveal, 8-19 seconds: show revenue, margin, orders, inventory risk, charts, and report controls in one dashboard-inspired interface.
3. Insight Moments, 19-32 seconds: animate plain-English recommendations and emphasize watch items such as slow-moving inventory and expense pressure.
4. How It Works, 32-44 seconds: show three steps: choose a business, upload CSVs, export a polished PDF.
5. Close, 44-54 seconds: logo lockup and final line, "Clear reports for better local business decisions."

## Visual Treatment

- Use the app's indigo/violet brand, dark premium opening, clean dashboard surfaces, and restrained accent colors for sales, expenses, insights, and inventory.
- Use animated UI mockups rather than recorded browser footage so the video remains stable and renderable without a running app server.
- Use existing SVG brand assets where practical.
- Avoid unsupported claims, fake testimonials, or invented customer outcomes.

## Implementation Notes

- Add a Remotion entrypoint under `src/remotion`.
- Keep animation driven by Remotion frame values, not CSS animations or transitions.
- Add package scripts for Remotion Studio, still rendering, and full rendering.
- Verify with TypeScript/build checks and a low-scale still render after dependencies are installed.
