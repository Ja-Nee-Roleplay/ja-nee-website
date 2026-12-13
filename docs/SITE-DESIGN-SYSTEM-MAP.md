# Ja-Nee Website Design System Map

This review was completed before implementation changes. It records the current structure and behavior of the parts involved in the requested design updates.

## App structure

- `src/main.jsx` is the browser entry point. It sets page metadata from Site Config, applies the configured theme variables, installs the project CSS files, and mounts the React app.
- `src/App.jsx` decides whether the launch screen or the main single-page site is visible. The launch screen is currently enabled in message mode. It mounts the roaming mascot only while the launch screen is active; the normal site does not currently mount that mascot.
- `src/config/siteConfig.js` is the editable Site Config. It is a JavaScript settings object, not a browser-based admin panel. `src/config/siteTheme.js` maps its theme and layout values to CSS custom properties.
- `src/utils/siteHelpers.js` resolves local assets. Files under `src/assets/` are bundled and fingerprinted; paths that are not found there fall back to the public asset path with esbuild's configured base path.

## Launch screen and brand

- `src/components/LaunchScreen.jsx` renders the announcement, optional countdown, candle, and configured links. The copy, launch timing, and independent launch logo path come from `siteConfig.launch` and `siteConfig.copy.launch`.
- `src/components/Brand.jsx` already reads the logo path, alt text, size, and position from `siteConfig.branding`. The launch screen does not currently render a logo.
- `src/styles/presentation.css` owns the launch screen layout, candle illustration, responsive card, and launch link styling. Its dark evergreen backdrop, warm gold highlights, and glass-like card match the site's editorial visual direction.

## Mascot and appearance assets

- `src/components/RoamingMascot.jsx` schedules occasional mascot visits, chooses actions by their configured weights, picks speech, and moves the character in and out of view. It selects an action pose from `siteConfig.mascot.actionSprites` and uses the configured front and left/right walking images for other phases.
- The current action set is made of individual transparent PNG poses in `public/assets/mascot/`. The walking-in-place effect, idle bob, speech bubble, and optional gesture overlays are CSS in `src/styles/presentation.css`; the current images are not a frame-by-frame animation sheet.
- The supplied festive WebP is kept as the source sheet, with each pose extracted to its own transparent image under `public/assets/mascot/themes/festive/poses/`. The poses cross the assumed grid boundaries, so the browser must display the isolated files instead of slicing the sheet into equal cells. The sheet does not include a walk cycle, so the existing CSS walking motion remains the walking behavior.
- Roast and point pose objects can define a normalized `targetPoint` on the image. `RoamingMascot` aligns that point to the live candle-flame or link bounds and chooses a facing direction that fits the viewport.

## Custom cursor

- `src/components/CustomCursor.jsx` activates only for fine mouse pointers, preloads the four cursor states, switches artwork for text fields, links, and controls, and positions the image with a GPU-friendly transform.
- Cursor size and hotspots are configured in `siteConfig.cursor`. The current 160×160 source images render at 40×40 CSS pixels. Pointer `clientX`/`clientY` values are already in CSS pixels, so browsers account for zoom and device scale; multiplying those coordinates by `devicePixelRatio` would misalign the cursor.
- `src/styles/global.css` defines the fixed cursor layer and hides the system cursor only while the custom cursor is active. `src/styles/brand-overrides.css` disables cursor transitions so it can follow pointer movement directly.

## Styling and asset pipeline

- The live page imports `src/styles/global.css`, `src/styles/brand-overrides.css`, and `src/styles/presentation.css` in that order. These files provide global tokens and layout, brand-specific corrections, and the larger page/launch/mascot presentation rules.
- `src/config/siteTheme.js` exposes Site Config colors, typography, spacing, and effects as CSS variables. Responsive rules and reduced-motion handling are in the CSS files.
- esbuild copies `public/` assets into the production output and keeps their relative paths. `assetUrl()` adds the configured base path, so assets can work at a domain root or repository/subfolder path.
- `index.html` contains metadata placeholders that `scripts/build-cpanel.mjs` fills from Site Config. The cPanel packaging script generates the optional PHP status endpoint from the same config; it is unrelated to the requested visual changes.

## Design conventions to preserve

- Keep content and brand settings in Site Config, local artwork under `public/assets/` or `src/assets/`, component behavior in its dedicated React component, and visual rules in the presentation stylesheets.
- Preserve the responsive dark editorial palette, readable contrast, keyboard focus styles, pointer-safe overlays, and reduced-motion behavior.
- Keep the original mascot assets and their existing action mapping available when adding seasonal appearance variants.

## Implemented configuration additions

- The launch card reads its own `public/assets/logos/launch-screen/launch-logo.png` file through `launch.logo`, so it can be replaced independently of `branding.logo`. Its alternate text and display size are configurable in the same launch group.
- `seasonal.snow.enabled` controls the decorative site-wide snow overlay. It uses individually animated SVG snowflakes in two size/depth groups, ignores pointer input, and continues falling even for visitors who prefer reduced motion.
- `mascot.appearance` selects `festive` or `original`. Appearance overrides are merged into the original sprite configuration, so the previous PNG set remains available and unconfigured poses keep a useful fallback.
- The festive appearance maps each pose to an individual transparent image. Configured width ratios preserve the pose proportions, and image bounds no longer clip wider artwork while walking. Keep future seasonal pose files in their own `public/assets/mascot/themes/<theme>/poses/` folder and map them through `appearanceModes`; if a source sheet has overlapping artwork, extract each pose before adding it.
- Cursor movement now samples coalesced raw pointer updates when the browser supports them, then applies only the latest position on the next display frame. Pointer coordinates and configured size remain in CSS pixels, which keeps device scaling correct.
