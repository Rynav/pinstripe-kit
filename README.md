# Pinstripe Kit

> [!WARNING]
> **This is straight-up AI slop.** AI generated this project, and no human has reviewed any of the code. Read the source and test it in your own app before using it in production.

15 React components inspired by [Apple’s early 2000s websites](PLAN.md). Glossy blue buttons, silver tabs, recessed search fields, pinstriped panels and a working Hot News bar.

[Install](#install) · [Component list](#components) · [Try Aqua Music](#run-the-demos) · [MIT license](LICENSE)

![Pinstripe Kit catalog with interactive Aqua controls and a white iMac G4](docs/pinstripe-kit.png)

## Install

Start with React 19, TypeScript, Tailwind CSS 4 and [shadcn/ui](https://ui.shadcn.com/docs/installation). If your app doesn't have a `components.json` yet, run `npx shadcn@latest init` first.

Add just the button and its theme from the [GitHub registry](https://ui.shadcn.com/docs/registry/github).

```sh
npx shadcn@latest add Rynav/pinstripe-kit/button
```

```tsx
import { Button } from "@/components/ui/pinstripe-button"

export function Actions() {
  return (
    <div className="flex items-center gap-3">
      <Button variant="secondary" type="reset">Reset</Button>
      <Button type="submit">Save Changes</Button>
    </div>
  )
}
```

Or install the complete collection in one command.

```sh
npx shadcn@latest add Rynav/pinstripe-kit/all
```

The CLI copies editable source into your configured UI directory and installs its dependencies. The `pinstripe-` filenames let these components live alongside the standard shadcn controls. The collection includes a shared `pinstripe.tsx` entry point for imports such as `import { Button, Card } from "@/components/ui/pinstripe"`. Adjust the alias if yours differs.

## Components

Replace `button` in the first command with any item below. Each component imports the shared stylesheet. Search Field also installs Input.

| Category | Registry items |
| --- | --- |
| Actions | `button`, `toggle-group` |
| Forms | `input`, `search-field`, `checkbox`, `radio-group`, `select`, `switch`, `slider` |
| Layout | `card`, `site-nav`, `tabs` |
| Feedback | `dialog`, `progress`, `news-bar` |

See the [component source](src/components/ui), [example code](src/demos.tsx) and [registry manifest](registry.json). Give controls accessible labels and include a DialogTitle and DialogDescription in each dialog.

## Customize the theme

The [stylesheet](src/components/ui/pinstripe.css) uses Tailwind’s components layer. Pass utility classes through `className` or change the shared CSS variables. To try a graphite finish, add this to your global CSS.

```css
:root {
  --psk-glass: linear-gradient(#edf4fa, #c3d1db 46%, #93a6b8 51%, #deecf8);
  --psk-edge: #657789;
}
```

The CLI installs a local copy. Review changes before overwriting edited files, especially the shared stylesheet.

## Run the demos

Use Node.js 24 and npm to run the catalog from a checkout.

```sh
git clone https://github.com/Rynav/pinstripe-kit.git
cd pinstripe-kit
npm ci
npm run dev
```

- Open [the catalog](http://localhost:5173/). Press Command K or Control K to search. Each code button opens a working example with its install command and React source.
- Open [Aqua Music](http://localhost:5173/music/) to try all 15 components together. Browse nine fictional albums, listen to 20 instrumental tracks and create playlists saved in local browser storage.

![Aqua Music showing the Pacific Drive album, new releases, charts and audio player](docs/aqua-music.png)

The demo images and recordings stay in the catalog. Installing a component only fetches the files listed in its registry item.

## Contributing

Use [Conventional Commits](https://www.conventionalcommits.org/en/v1.0.0/), for example `fix(slider): restore keyboard focus`. Coding agents should read [AGENTS.md](AGENTS.md) before making changes.

Edit the [components](src/components/ui) and [registry](registry.json) together. Run `npm run registry` to refresh local JSON endpoints under `public/r/`. The GitHub registry reads the root manifest directly.

```sh
npm run build
npx playwright install chromium
npm test
```

The build checks TypeScript, validates the registry and creates the demo site in `dist/`. The browser tests cover the catalog and music store. The installation test uses the shadcn CLI in a temporary project and needs network access.

## License

[MIT](LICENSE). Pinstripe Kit is an independent project with no affiliation with Apple.
