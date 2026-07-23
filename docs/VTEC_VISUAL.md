# VTEC explanatory visual (WP‑10 handoff)

The public preview includes an original, CSS/HTML teaching visual in
[`src/components/b16a-dossier.tsx`](../src/components/b16a-dossier.tsx). It is
not a traced or redistributed Honda figure.

## Model shown

- **Low lift:** the outer low-lift profiles operate the valves while the
  center high-lift profile rotates in lost motion.
- **High lift:** hydraulically actuated pins join the three rocker arms so the
  center profile controls the joined group.
- The page presents the reported 4,800–5,200 rpm range as approximate rather
  than as a fixed universal threshold.

## Declared simplifications

- One intake or exhaust trio is shown rather than the complete engine.
- Cam, rocker, pin, and valve geometry is schematic, not to scale.
- The visual teaches the state change; it does not claim to show every oil
  passage, ECU condition, or production tolerance.

## Accessibility and interaction

- Low-lift and high-lift states are native keyboard buttons in a labelled
  fieldset with `aria-pressed` and an explicit operating-state announcement.
- Each state includes a text ledger for valve control and center-profile
  behavior, so the explanation does not depend on motion or color.
- The explanatory note remains visible without interaction.
- Global reduced-motion CSS disables transitions for users who request it.

## Review status

WP‑10 implementation is complete and ready for independent mechanical review
in WP‑13. The visual must not be
treated as release-cleared until its state description is checked against the
registered technical sources and the rights review confirms that no protected
figure has been reproduced.
