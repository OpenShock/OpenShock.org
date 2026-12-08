# OpenShock Landing Page

Just the Landing Page at [OpenShock.org](https://openshock.org)

Built with svelte kit

Took some inspiration from [Hoppscotch landing page](https://hoppscotch.com)

## Contributing

How to run the project locally:

- `git submodule update --init` (or clone with `--recurse-submodules`): the shared UI lives in `packages/svelte-core`
- `pnpm i`
- `pnpm dev`

UI text lives in `messages/{locale}.json` (English in `en.json` is the source) and is compiled by [Paraglide](https://inlang.com/m/gerre34r/library-inlang-paraglideJs). Run `pnpm i18n:compile` after editing it outside the dev server. Every page is prerendered once per locale: English at `/`, the others under `/{locale}/`.

Dev server should now be serving at `http://localhost:5173`

## Security

Found a security vulnerability? **Please do not open a public issue.** Report it privately as described in the [OpenShock security policy](https://github.com/OpenShock/.github/blob/master/SECURITY.md).

## Sponsor

You can support the OpenShock dev team here: [Sponsor OpenShock](https://github.com/sponsors/OpenShock)
