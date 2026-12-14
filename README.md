# SEO Sentinel — local edition

Dependency-free GitHub Action for static HTML metadata checks inside an authorized workspace. Checks title, description, single H1, canonical and Open Graph title. It is a lightweight heuristic, not a full SEO audit, remote crawler, broken-link scanner or performance test. No Marketplace billing or automatic fixes are implemented.

Run `node test.js`. In GitHub Actions, set `path` to the generated website folder, `max-urls` to the file limit and `fail-on-error` to the desired behavior. The old remote `url` input is deliberately rejected; this is a breaking change. No external network access is needed.

The historical dist directory and node_modules are not used by the new action.
