import { jsxs as u, jsx as r } from "react/jsx-runtime";
import { useState as y, useRef as R, useCallback as k, useEffect as P } from "react";
import { createRoot as L } from "react-dom/client";
import { useChatLauncher as $, useNotify as D } from "@kirocrew/app-sdk";
const v = [
  { k: "1", word: "yes" },
  { k: "2", word: "repeat" },
  { k: "3", word: "next task" },
  { k: "4", word: "slower" },
  { k: "5", word: "where am I" },
  { k: "6", word: "what changed" },
  { k: "7", word: "read code" },
  { k: "8", word: "speak rule" },
  { k: "9", word: "stop" },
  { k: "*", word: "back" },
  { k: "0", word: "help" },
  { k: "#", word: "confirm" }
], I = "booth-operator";
function C(a, o = 1) {
  const l = window.speechSynthesis;
  if (!l) return;
  l.cancel();
  const i = new SpeechSynthesisUtterance(a);
  i.lang = "en-IN", i.rate = o, l.speak(i);
}
function W() {
  const a = $(), o = D(), [l, i] = y(""), [m, f] = y(null), [c, T] = y([]), [b, N] = y("Lift the line: press any key."), [d, x] = y(1), w = R(b), S = R(null), n = k(
    (e) => {
      w.current = e, N(e), C(e, d);
    },
    [d]
  ), p = k(
    (e) => {
      a({ agent: I, message: e }), o("Sent to the booth operator.");
    },
    [a, o]
  ), g = k(
    (e) => {
      var t, h;
      switch (e) {
        case "8":
          n("Type or dictate your rule, then press 1 to lock it."), (t = S.current) == null || t.focus();
          return;
        case "1":
        case "#":
          return m ? (T((s) => [...s, m]), p(`Lock this spoken rule as a test, then confirm in one line: "${m}"`), f(null), n("Rule locked. The operator cannot edit it. Press 3 to build.")) : n("Nothing to approve.");
        case "3":
          return c.length ? (p("Run the next task. Build until every locked rule passes, then run the screen-free check. Report in two short lines."), n("The operator is working. Press 9 to stop.")) : n("No rule yet. Press 8 and say what done means.");
        case "9":
          return (h = window.speechSynthesis) == null || h.cancel(), n("Stopped.");
        case "2":
          return C(w.current, d);
        case "4": {
          const s = d === 1 ? 0.85 : d === 0.85 ? 0.7 : 1;
          return x(s), n(s === 1 ? "Normal speed." : "Slower.");
        }
        case "5":
          return n(`${c.length} rule${c.length === 1 ? "" : "s"} locked.`);
        case "6":
          return p("What changed since my last task? One sentence under 20 words.");
        case "7":
          return p("Read the code you changed, one line at a time, symbols spoken by name.");
        case "0":
          return n("1 yes. 2 repeat. 3 build. 4 slower. 5 where. 6 changed. 7 read code. 8 rule. 9 stop.");
        case "*":
          return f(null), n("Back.");
      }
    },
    [p, c.length, m, d, n]
  );
  return P(() => {
    const e = (t) => {
      var s;
      if (((s = t.target) == null ? void 0 : s.tagName) === "INPUT") return;
      const h = t.key === "Enter" && t.code === "NumpadEnter" ? "#" : t.key;
      v.some((E) => E.k === h) && (t.preventDefault(), g(h));
    };
    return window.addEventListener("keydown", e), () => window.removeEventListener("keydown", e);
  }, [g]), /* @__PURE__ */ u("main", { style: { maxWidth: 520, margin: "0 auto", padding: 16, fontFamily: "system-ui, sans-serif" }, "aria-labelledby": "cb-title", children: [
    /* @__PURE__ */ u("header", { style: { background: "#111", color: "#ffd84d", borderRadius: 10, padding: 12, textAlign: "center" }, children: [
      /* @__PURE__ */ u("h1", { id: "cb-title", style: { margin: 0, fontFamily: "ui-monospace, monospace", letterSpacing: 2 }, children: [
        "STD · ISD · PCO ",
        /* @__PURE__ */ r("span", { style: { color: "#fff" }, children: "CODE" })
      ] }),
      /* @__PURE__ */ r("p", { style: { margin: "4px 0 0", color: "#ddd" }, children: "Speak the rule. The rule decides." })
    ] }),
    /* @__PURE__ */ r("p", { "aria-live": "polite", style: { background: "#111", color: "#fff", padding: 12, borderRadius: 8, minHeight: 48 }, children: b }),
    /* @__PURE__ */ u(
      "form",
      {
        onSubmit: (e) => {
          e.preventDefault();
          const t = l.trim();
          t && (f(t), i(""), n(`You said: ${t}. Press 1 to lock it.`));
        },
        style: { display: "grid", gridTemplateColumns: "1fr auto", gap: 6 },
        children: [
          /* @__PURE__ */ r("label", { htmlFor: "cb-rule", style: { gridColumn: "1 / -1", fontWeight: 600 }, children: 'Your "done" rule' }),
          /* @__PURE__ */ r("input", { id: "cb-rule", ref: S, value: l, onChange: (e) => i(e.target.value), placeholder: "When I press 2 the app repeats the last answer", style: { padding: 8 } }),
          /* @__PURE__ */ r("button", { type: "submit", children: "Read back" })
        ]
      }
    ),
    /* @__PURE__ */ r("div", { role: "group", "aria-label": "Keypad", style: { display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 8, marginTop: 12 }, children: v.map(({ k: e, word: t }) => /* @__PURE__ */ u("button", { type: "button", "aria-label": `${e === "*" ? "star" : e === "#" ? "hash" : e}, ${t}`, onClick: () => g(e), style: { padding: 12, fontSize: 24, borderRadius: 10, background: "#262626", color: "#fff", border: "2px solid #000" }, children: [
      /* @__PURE__ */ r("span", { "aria-hidden": "true", children: e }),
      /* @__PURE__ */ r("small", { "aria-hidden": "true", style: { display: "block", fontSize: 12, color: "#bbb" }, children: t })
    ] }, e)) }),
    /* @__PURE__ */ u("section", { "aria-labelledby": "cb-rules", style: { marginTop: 12 }, children: [
      /* @__PURE__ */ r("h2", { id: "cb-rules", style: { fontSize: 16 }, children: "Locked rules" }),
      c.length ? /* @__PURE__ */ r("ol", { children: c.map((e, t) => /* @__PURE__ */ r("li", { children: e }, t)) }) : /* @__PURE__ */ r("p", { children: "None yet. Press 8." })
    ] })
  ] });
}
function O(a) {
  const o = L(a);
  return o.render(/* @__PURE__ */ r(W, {})), () => o.unmount();
}
export {
  W as default,
  O as mount
};
