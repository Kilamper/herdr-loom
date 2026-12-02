// Loom options: one overlay to configure every layout and mod of herdr-loom.
//
// How a layout or mod shows up here: at start-up it registers its options with
//   register("<id>", { title: "Fallout", options: [{ key, label, note, default }] })
// (see register() below, copy it into the mod), and reads its values with
//   values("<id>")  ->  { key: value }
// Values live in shared "loom.options" and in a file in the app folder, so they
// survive a restart. Only switches (true / false) are drawn so far.
// Open it with run("mod.open", { name: "loom-options" }) or from a key in keys.json.

import { View, div } from "gpui-kit";
import { v_flex, h_flex } from "gpui-base";
import { props, closeOverlay, theme, shared, setShared, appHome, readTextFile, writeTextFile } from "herdr";

const FILE = () => `${appHome().replaceAll("\\", "/")}/loom-options.json`;

// For other mods: add this id and its options to the registry.
export function register(id, schema) {
  setShared("loom.registry", { ...(shared("loom.registry") ?? {}), [id]: schema });
}

// The saved values of one id, with each option's default filled in.
export function values(id) {
  const defaults = Object.fromEntries((shared("loom.registry")?.[id]?.options ?? []).map((o) => [o.key, o.default]));
  return { ...defaults, ...(shared("loom.options")?.[id] ?? {}) };
}

export default class LoomOptions extends View {
  init(_props, cx) {
    this.handle = cx.focus_handle();
    this.handle.focus();
    this.id = null; // the registered id being shown; the first one until picked
    if (!shared("loom.options")) {
      readTextFile(FILE()).then((text) => {
        let saved = {};
        try { saved = JSON.parse(text ?? "{}"); } catch {}
        setShared("loom.options", saved);
        cx.notify();
      }).catch(() => null);
    }
    // The registry fills in as mods start, so look again now and then.
    cx.timer.every(1000, (cx) => cx.notify());
  }

  set(id, key, value, cx) {
    const all = { ...(shared("loom.options") ?? {}) };
    all[id] = { ...(all[id] ?? {}), [key]: value };
    setShared("loom.options", all);
    writeTextFile(FILE(), JSON.stringify(all, null, 2)).catch(() => null);
    cx.notify();
  }

  row(t, id, opt, cx) {
    const on = Boolean(values(id)[opt.key]);
    return h_flex().id(`row-${id}-${opt.key}`).gap(12).py(8).items_center().cursor_pointer()
      .on_click((_e, cx) => this.set(id, opt.key, !on, cx))
      .child(div().w(36).h(18).flex_none().rounded(0).border_1().border_color(on ? t.accent : t.border).bg(on ? t.accent : t.input)
        .child(div().w(14).h(12).mt(2).ml(on ? 20 : 2).rounded(0).bg(t.foreground)))
      .child(v_flex().flex_1().min_w(0).child(div().child(opt.label))
        .when(Boolean(opt.note), (el) => el.child(div().text_size(11).text_color(t.dim).child(opt.note))));
  }

  render(cx) {
    const t = theme();
    const registry = shared("loom.registry") ?? {};
    const ids = Object.keys(registry);
    const id = ids.includes(this.id) ? this.id : ids[0];
    const nav = ids.map((k) => div().id(`nav-${k}`).px(10).h(28).flex().items_center().rounded(0).cursor_pointer()
      .text_color(k === id ? t.foreground : t.dim).when(k === id, (el) => el.bg(t.raised))
      .hover((s) => s.text_color(t.foreground)).on_click((_e, cx) => { this.id = k; cx.notify(); })
      .child(registry[k].title ?? k));
    return v_flex().id("loom-options").track_focus(this.handle)
      .on_key_down((e, cx) => { if (e.key === "escape") { closeOverlay(props().overlay); cx.stop_propagation(); } })
      .size_full().min_h(0).p(18).bg(t.popover).text_size(12.8).text_color(t.foreground)
      .child(h_flex().items_center().gap(8)
        .child(div().flex_1().text_size(15).font_semibold().child("Loom options"))
        .child(div().text_size(11).text_color(t.dim).child("Esc")))
      .child(h_flex().flex_1().min_h(0).pt(14).gap(18).items_start()
        .child(v_flex().w(150).flex_none().children(nav))
        .child(v_flex().id(`body-${id}`).flex_1().min_w(0).h_full().overflow_y_scrollbar()
          .when(!id, (el) => el.child(div().text_color(t.dim).child("No layout or mod has registered options yet.")))
          .children(id ? (registry[id].options ?? []).map((o) => this.row(t, id, o, cx)) : [])));
  }
}
