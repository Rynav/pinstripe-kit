# Working on Pinstripe Kit

Pinstripe Kit is a shadcn registry for React 19, TypeScript and Tailwind CSS 4. Users copy editable source from GitHub. Keep the root package private and distribute components through `registry.json`.

AI generated this project. No human has reviewed the code. Keep the warning visible in the README and catalog. Only change the review status when a maintainer confirms what a human reviewed. Report automated checks separately.

## Changing a component

1. Read the component in `src/components/ui/` and its entry in `registry.json`. Check the corresponding demo in `src/demos.tsx` before changing the API.
2. Keep the `pinstripe-` filename prefix and `psk-` CSS prefix to avoid collisions. Put shared theme rules in `src/components/ui/pinstripe.css`. Keep the MIT notice intact. Catalog styles belong in `src/index.css` and music store styles in `src/music/music.css`.
3. Keep each registry item independently installable. Include its required files, shared CSS and dependencies. For new components, update the `all` item, exports in `src/components/ui/pinstripe.tsx`, README list and test counts. Keep demo code and media out of registry installs.
4. Add a named demo function in `src/demos.tsx` and register it in `src/catalog.ts`. Import directly from the individual component modules. The catalog derives copyable snippets and install commands from those imports.
5. Preserve Radix keyboard behavior, visible focus, accessible names and disabled states. Check changed controls at desktop and phone widths. For visual changes, compare against the references in `PLAN.md`.

## Verification

Use Node.js 24 and `npm ci` for a fresh checkout. Run `npm run dev` for the catalog at `/` and the Aqua Music demo at `/music/`.

- Run `npm run build` to type-check, validate the registry and build both pages. Run `npm run registry` to refresh local registry files while the dev server is running.
- Install Chromium once with `npx playwright install chromium`. Run `npm test` for the full suite. The installation tests need network access and use a temporary consumer project.
- For a focused check, run `npx playwright test tests/catalog.spec.ts`, `tests/music.spec.ts` or `tests/install.spec.ts`. Report which checks ran, failures and any skipped checks.

## Commits

Use Conventional Commits in the form `type(scope): short imperative summary`. The scope is optional. Use `feat` for new behavior, `fix` for bugs, `docs` for documentation, `test` for tests and `chore` for maintenance. Mark breaking changes with `!` and explain the migration in the commit body.

- `feat(registry): add a segmented control`
- `fix(dialog): return focus to the trigger on close`
- `docs: clarify the installation steps`

Inspect the diff and run `git diff --check` before committing. Stage only files related to the task. Leave generated `public/r/`, `dist/`, local `release/` files and test results out of commits.
