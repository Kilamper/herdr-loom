# Loom options

One settings window for the layouts and mods of herdr-loom. Each layout or mod registers its own switches, and this mod lists them in one place.

## What you see

An overlay window, 640 by 480, with a dark popover background. The title "Loom options" and "Esc" are at the top. Below them, a column on the left lists every registered layout or mod, and the switches of the selected one are on the right. A switch is a small square toggle with a label and, under it, a dim note. With nothing registered, the window says "No layout or mod has registered options yet."

## How it behaves

- Esc closes the window.
- Clicking a name on the left shows that entry's switches. The first one is shown by default.
- Clicking a switch turns it on or off and saves it right away.
- The list refreshes once a second, so entries appear as their mods start.
- Values are kept in shared state `loom.options` and in `loom-options.json` in the app folder, so they survive a restart.

A layout or mod joins the list by calling `register`:

```js
register("fallout", {
  title: "Fallout",
  options: [{ key: "squareCorners", label: "Square corners", note: "Boxes have no rounded corners.", default: true }],
});
```

It reads its values with `values("fallout")`, which returns `{ squareCorners: true }` until the user changes it. Both functions are exported from `mods/loom-options/main.js`. If a mod cannot import from another mod, copy the two functions into it. They only use `shared` and `setShared` from `herdr`.

## Built from

- `mods/loom-options/mod.json` with `"place": "none"` and an `overlay` of 640 by 480.
- `mods/loom-options/main.js`, the view and the two functions above.
- `mods/loom-options/jsconfig.json`, editor settings.

Open it with `run("mod.open", { name: "loom-options" })`, or bind a key in `keys.json`, for example `"ctrl-shift-,": "mod.open:loom-options"`.

## Watch out

- Only on/off switches exist so far. There are no pickers for fonts or colours.
- Nothing registers by itself. Until a layout or mod calls `register`, the window is empty.
- The registry is kept in memory. It fills again each time Herdr starts and the mods run.
- Saving the file needs `writeTextFile` and `appHome` from `herdr`. If they fail, the values last until Herdr closes.
- This is a first version and it has not been run in Herdr yet.

## Done when

- `loom-options` opens from the key or the command and Esc closes it.
- A mod that calls `register` shows up in the list with its switches.
- Turning a switch on and off changes what `values` returns.
- After restarting Herdr, the switch keeps its value.
