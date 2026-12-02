# Fallout

A Herdr layout in the style of the Pip-Boy terminal from Fallout: phosphor green on near-black, a monospace UI font, a Vault-Tec background behind the terminal panes, and six colour themes.

![Fallout layout](layouts/Fallout.svg)

## What you see

A window with no title bar, split into a sidebar and a work column. Dividers are 2px lines in the theme's `border` colour.

- **Sidebar**, 268px wide, fixed. From top to bottom: a 46px brand strip, the spaces list (takes the remaining height), a 150px usage block, and a 97px footer with the sidebar controls.
- **Tab bar**, 42px high, across the top of the work column.
- **Terminal area**, in the middle of the work column. Panes have square corners, a 2px border, and a 2px accent-coloured border when focused. The pane background is `backgrounds/vault-tec.png`, scaled to cover. Each pane has a 30px header on top, always visible, with close, split and zoom buttons. Terminal text is drawn at 70% opacity so the background shows through.
- **Side panel**, 368px, hidden until opened, on the right. It resizes between 280px and 900px. It stacks these views: Files, Changes (git graph above, changed files or commit details below), Repos, To-do, Jira and Prompts.
- **Status bar**, 28px, along the bottom of the work column, with a Pip-Boy style readout (day, date and time).

Font is Share Tech Mono, 16px, weight 400, line height 1.1, for both the terminal and the UI.

## Themes

Set in the layout as `pip-boy`. The folder ships three themes, each with a light variant, and a matching background image for each in `backgrounds/`:

| Theme | Look |
| --- | --- |
| `pip-boy` (default) | phosphor green on near-black |
| `vault-tec` | navy and blue |
| `nuke-cola` | dark brown with orange |
| each of the above plus `-light` | light variants (pale green, pale blue, pale orange) |

## Built from

Files to copy into `~/.config/herdr-app/`:

- `layouts/Fallout.json` and `layouts/Fallout.svg`
- `themes/*.json` (six themes)
- `backgrounds/*.png`
- `fonts/ShareTechMono-Regular.ttf` (SIL Open Font License, see `fonts/OFL.txt`)

Mods the layout refers to by id. All of them use `"place": "none"`, so the layout places them:

| Slot | Mod id |
| --- | --- |
| brand strip | `workspace-chrome` |
| spaces list | `over9k` |
| usage block | `over9k-usage` |
| sidebar footer | `over9k-footer` |
| tab bar | `over9k-tabs` |
| pane header | `pane` |
| status bar | `pipboy-status` |
| panel: Files | `over9k-files` |
| panel: Changes | `git-graph`, `over9k-changes` |
| panel: Repos | `repos` |
| panel: To-do | `over9k-todos` |
| panel: Jira | `over9k-jira` |
| panel: Prompts | `over9k-prompts` |

The terminal context menu is `over9k-menu`.

**These mods are not included in this folder.** Without them, the layout loads but those areas stay empty or fail. Install them from their own sources, or edit `layouts/Fallout.json` and replace each `"mod"` with one you have. The Repos, To-do, Jira and Prompts panels are the ones tied to one person's setup (Obsidian, Jira and a fixed repos folder). Remove their children from `panel-body` if you do not use them.

## Using other people's mods

Any mod can fill a slot, but three things decide whether it looks right next to this layout. Change them in the mod's own files, not in the layout.

1. **Colours.** Use the theme tokens, not fixed hex values. In the mods listed above, colours come from `theme()` (`t.background`, `t.chrome`, `t.border`, `t.accent`, `t.foreground`, `t.muted`, `t.hover`, `t.selected`), so they follow the active Fallout theme and switch with it. Replace any literal `"#rrggbb"` in the mod with the closest token.
2. **Corners.** The layout is square-cornered. Change every `.rounded(N)` in the mod to `.rounded(0)`. Keep borders as `.border_1()` with `t.border`, so panels line up with the 2px dividers.
3. **Font.** Do not set a font in the mod. Terminal text in a mod should use `settings().font_family`. UI text inherits `ui_font` from the layout, which is Share Tech Mono. Remove any fixed `font_family(...)` that names another font.

A mod with `"place": "none"` is placed by the layout through a `"mod"` entry. A mod with its own `place` and `size` in `mod.json` docks itself instead, so check which one it is before adding it.

These rules were taken from how the mods in this setup are written. They have not been tested against mods from other authors.

## Watch out

- The layout does not run on its own. It needs the mods above.
- Keys such as `ctrl-tab` call `over9k.switcher` and `over9k-menu`, which come from the over9k mods. Use your own `keys.json` if you do not install them.
- The pane background changes with the theme only if a mod rewrites the `"image"` path in `Fallout.json`. Otherwise it stays on `backgrounds/vault-tec.png`.
- Share Tech Mono is bundled so the layout looks the same everywhere. Install the font on the system if Herdr does not pick it up from the folder.

## Done when

- Herdr lists "Fallout" under Settings > Look and the window switches to it without errors.
- Sidebar, tab bar, panes with headers and the status bar are all visible.
- Panes show the Vault-Tec background and a green focus border.
- Switching theme in Settings changes colours, and the terminal text stays readable (minimum contrast 4.5).
- The side panel opens at 368px and switches between its views.
