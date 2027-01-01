"use client";
import { useMemo, useSyncExternalStore } from "react";

// Stored shape: { "arrays": "2027-01-01" }. One record drives progress AND calendar.
const KEY = "devzone.learn.v1";
const CHANGED = "devzone-progress";

function read(): string {
  try { return localStorage.getItem(KEY) ?? "{}"; } catch { return "{}"; }
}
function parse(raw: string): Record<string, string> {
  try {
    const data: unknown = JSON.parse(raw);
    if (!data || typeof data !== "object" || Array.isArray(data)) return {};
    return Object.fromEntries(
      Object.entries(data).filter((e): e is [string, string] => typeof e[1] === "string" && /^\d{4}-\d{2}-\d{2}$/.test(e[1])),
    );
  } catch { return {}; }
}
function subscribe(notify: () => void) {
  window.addEventListener("storage", notify); // other tabs
  window.addEventListener(CHANGED, notify); // this tab
  return () => {
    window.removeEventListener("storage", notify);
    window.removeEventListener(CHANGED, notify);
  };
}
// Local date, not UTC, so late-night study lands on the right day.
export const dateKey = (d: Date) =>
  `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;

export function useProgress() {
  // The server snapshot is null, so server HTML and first client render match.
  const raw = useSyncExternalStore<string | null>(subscribe, read, () => null);
  const done = useMemo(() => parse(raw ?? "{}"), [raw]);

  function toggle(slug: string) {
    const next = parse(read());
    if (next[slug]) delete next[slug];
    else next[slug] = dateKey(new Date());
    try {
      localStorage.setItem(KEY, JSON.stringify(next));
      window.dispatchEvent(new Event(CHANGED));
    } catch {
      window.alert("Progress couldn’t be saved. Check that browser storage is allowed.");
    }
  }
  return { ready: raw !== null, done, toggle };
}
