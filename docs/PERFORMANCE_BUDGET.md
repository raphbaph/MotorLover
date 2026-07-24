# Performance budget

The first public route is intentionally static and should stay within these
launch budgets on a production build:

- JavaScript transferred: 160 kB compressed for the home route.
- CSS transferred: 45 kB compressed.
- Above-the-fold DOM nodes: 350.
- No blocking third-party scripts.
- All public routes prerender successfully before release.

Run `npm run typecheck`, `npm test`, and `npm run build` for every release. If a
future asset or data source exceeds these budgets, record the exception and the
mitigation in the release packet instead of silently accepting the regression.
