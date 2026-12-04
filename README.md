# Cross-Cultural Differences in Campus

The site is a dependency-free HTML, CSS and JavaScript build. Open `index.html` in a current version of Chrome to run it locally.

## Recording

Use a 16:9 browser window at 1920 by 1080 or 1440 by 900. Hide browser controls and scroll through the page while narrating. The chart bars animate upward the first time the statistics section enters the viewport.

On desktop, the statistics chart stays pinned as the page scrolls into the analysis state. The two highlighted groups, Individualism and Long-term Orientation, lift out of the full chart and reassemble as the smaller chart beside the analysis text. Mobile layouts keep the two states in normal document flow without the flight animation.

Keyboard interactions:

- Tab moves through the chart bars and reveals the numeric tooltip.
- The top navigation jumps to each major section.
- Reduced-motion preferences disable continuous and entrance motion.

## Files

- `index.html` contains the narrative structure and the local SVG scene graphics.
- `styles.css` contains the visual system, responsive layout and animation states.
- `app.js` renders the grouped bar chart, accessibility table and scroll-triggered effects.
- `assets/hofstede-country-comparison.png` is the supplied data reference.

The chart values are stored at the top of `app.js`. Change the `dimensions` array to update the data.
