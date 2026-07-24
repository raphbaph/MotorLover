# Accessibility review

The launch surface is reviewed against the following checks:

- Skip links reach the primary content on the dossier and browse routes.
- Every interactive lesson control is a keyboard-focusable button with a
  pressed, selected, or live state where applicable.
- Search and filter controls have visible labels and preserve focus styling.
- Reduced-motion users receive the `prefers-reduced-motion` CSS path.
- Evidence and status labels are written as text, not color alone.
- Responsive layouts keep content and source links available at narrow widths.

The interactive contracts and build are covered by the test suite; a browser
screen-reader pass remains part of cross-browser launch review.
