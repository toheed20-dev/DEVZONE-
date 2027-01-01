"use client";
import { useState } from "react";
import { topics } from "./topics";
import { dateKey } from "./useProgress";

export function Calendar({ done }: { done: Record<string, string> }) {
  const today = new Date();
  const [month, setMonth] = useState(new Date(today.getFullYear(), today.getMonth(), 1));
  const [selected, setSelected] = useState(dateKey(today));
  const y = month.getFullYear();
  const m = month.getMonth();
  const onDay = (key: string) => topics.filter((t) => done[t.slug] === key);
  const button = "rounded-md border border-line px-3 py-1 hover:bg-ink";

  return (
    <aside aria-label="Learning calendar" className="self-start rounded-lg border border-line bg-surface p-4">
      <div className="flex items-center justify-between">
        <button type="button" aria-label="Previous month" className={button} onClick={() => setMonth(new Date(y, m - 1, 1))}>‹</button>
        <h2 className="font-semibold">{month.toLocaleDateString("en-GB", { month: "long", year: "numeric" })}</h2>
        <button type="button" aria-label="Next month" className={button} onClick={() => setMonth(new Date(y, m + 1, 1))}>›</button>
      </div>
      <div className="mt-4 grid grid-cols-7 gap-1 text-center text-sm">
        {["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"].map((d) => <span key={d} className="text-muted">{d}</span>)}
        {Array.from({ length: month.getDay() }, (_, i) => <span key={`blank-${i}`} />)}
        {Array.from({ length: new Date(y, m + 1, 0).getDate() }, (_, i) => {
          const key = dateKey(new Date(y, m, i + 1));
          const n = onDay(key).length;
          return (
            <button
              key={key}
              type="button"
              data-date={key}
              aria-pressed={selected === key}
              aria-label={`${key}, ${n} topics completed`}
              onClick={() => setSelected(key)}
              className={`rounded-md border py-1.5 ${selected === key ? "border-accent" : "border-transparent"} ${n ? "bg-fix/20 text-fix" : ""}`}
            >
              {i + 1}
            </button>
          );
        })}
      </div>
      <div aria-live="polite" className="mt-4 border-t border-line pt-3 text-sm">
        <p className="text-muted">Completed on {selected}</p>
        {onDay(selected).length ? (
          <ul>{onDay(selected).map((t) => <li key={t.slug}>{t.name}</li>)}</ul>
        ) : <p>Nothing recorded.</p>}
      </div>
    </aside>
  );
}
