"use client";
import Link from "next/link";
import { Calendar } from "./Calendar";
import { lessons } from "./lessons";
import { topics } from "./topics";
import { useProgress } from "./useProgress";

export function Dashboard() {
  const { ready, done } = useProgress();
  if (!ready) return <p className="py-16 text-muted">Loading your progress…</p>;
  const count = topics.filter((t) => done[t.slug]).length;

  return (
    <div className="py-12">
      <h1 className="text-3xl font-semibold">Learn DSA</h1>
      <p className="mt-2 text-muted">{count} of {topics.length} topics completed</p>
      <progress aria-label="Overall progress" value={count} max={topics.length} className="mt-3 h-2 w-full accent-accent" />
      <div className="mt-10 grid gap-10 lg:grid-cols-[1fr_20rem]">
        <div>
          {[...new Set(topics.map((t) => t.category))].map((category) => (
            <section key={category} className="mb-8">
              <h2 className="mb-3 text-xl font-semibold">{category}</h2>
              <ul className="border-t border-line">
                {topics.filter((t) => t.category === category).map((t) => (
                  <li key={t.slug} className="border-b border-line">
                    <Link href={`/learn/${t.slug}`} className="flex justify-between gap-4 px-2 py-4 hover:bg-surface">
                      <span>
                        {t.name}
                        {!lessons[t.slug] && <span className="block text-sm text-muted">Lesson not written yet</span>}
                      </span>
                      <span className={`text-sm ${done[t.slug] ? "text-fix" : "text-muted"}`}>
                        {done[t.slug] ? "✓ Completed" : "Not completed"}
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>
        <Calendar done={done} />
      </div>
    </div>
  );
}
