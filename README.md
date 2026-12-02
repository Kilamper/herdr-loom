# herdr-loom

A growing set of layouts and mods for [Herdr](https://herdr.dev). Each folder in the root is one entry with its own `RECIPE.md`, so the [gallery](https://herdr.dev/gallery/) and your agent can install it on its own.

## Entries

| Folder | Kind | What it is |
| --- | --- | --- |
| [`fallout/`](fallout/RECIPE.md) | layout | Pip-Boy style layout: phosphor green, Share Tech Mono, six themes. |
| [`loom-options/`](loom-options/RECIPE.md) | mod | One settings window for the layouts and mods of this repo. |

## Install

Copy the folders an entry's `RECIPE.md` lists into `~/.config/herdr-app/` (`layouts/`, `themes/`, `mods/`, `backgrounds/`, `fonts/`), then pick the layout in Settings > Look. Or give the entry's `RECIPE.md` to your agent.

Read each `RECIPE.md` first: `fallout` refers to mods that are not in this repo yet.

## Naming

Mods in this repo are named `loom-<name>`, for example `loom-options`. The prefix keeps their ids from clashing with mods from other authors.

## Adding an entry

1. Make a folder in the root, named after the layout or mod.
2. Put `layouts/`, `themes/` or `mods/<id>/` inside, with the same layout as `~/.config/herdr-app/`.
3. Write a `RECIPE.md` that says what it looks like, how it behaves, what it is built from, what to watch out for, and when it is done.
4. Add a `preview.png`.
5. Add a row to the table above.

The repo's GitHub topics are `herdr-layout` and `herdr-mod`.

## Licence

MIT, see [LICENSE](LICENSE). Share Tech Mono is under the SIL Open Font License. The Fallout names and artwork in `fallout/backgrounds` belong to their owners; check that you may share them before you publish.
