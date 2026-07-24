# Responsive and cross-browser review

The public surface uses two deliberate breakpoints:

- `900px`: the dossier and catalog collapse wide two-column sections, and the
  browse grid moves to two columns.
- `620px`: navigation becomes compact, learning cards stack, catalog entries
  become one column, and source/application rows simplify without removing
  their evidence links.

Interactive controls use a minimum 44px target. The layout uses fluid `clamp`
type and spacing, avoids viewport-locked panels, and includes a reduced-motion
override.

Release review matrix:

- Chromium desktop and mobile emulation.
- Safari 17+ desktop and iOS Safari.
- Firefox 120+ desktop.

Verify the home route, `/browse`, search/filter controls, source drawer, lesson
buttons, skip links, and social metadata route at each target width. No public
content should depend on hover or color alone.
