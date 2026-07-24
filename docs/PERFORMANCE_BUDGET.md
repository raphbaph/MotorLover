# Performance budget

The first public route is intentionally static and should stay within these
launch budgets on a production build:

- JavaScript transferred: 160 kB compressed for the home route.
- CSS transferred: 45 kB compressed.
- Above-the-fold DOM nodes: 350.
- No blocking third-party scripts.
- All public routes prerender successfully before release.

Current production-build measurement (2026-07-24): the home route's client
bundle is approximately 76 kB gzip JavaScript and 8 kB gzip CSS. The generated
Open Graph route is server-rendered separately and is not part of the home
interaction bundle.

Run `npm run typecheck`, `npm test`, and `npm run build` for every release. If a
future asset or data source exceeds these budgets, record the exception and the
mitigation in the release packet instead of silently accepting the regression.
