"use client";
import Link from "next/link";
import { useState } from "react";
import { CodeBlock } from "./CodeBlock";
import { languages, lessons, type Language, type Problem, type Algorithm } from "./lessons";
import { useProgress } from "./useProgress";

function LanguageTabs({ value, onChange }: { value: Language; onChange: (l: Language) => void }) {
  return (
    <div className="my-3 flex gap-2" role="group" aria-label="Code language">
      {languages.map((l) => (
        <button key={l} type="button" aria-pressed={l === value} onClick={() => onChange(l)}
          className={`rounded-md border border-line px-3 py-1.5 text-sm ${l === value ? "bg-surface text-text" : "text-muted"}`}>
          {l}
        </button>
      ))}
    </div>
  );
}

// Each problem owns its language and visibility, so one never affects another.
function ProblemSection({ problem: p }: { problem: Problem }) {
  const [language, setLanguage] = useState<Language>("Python");
  const [open, setOpen] = useState(false);

  return (
    <section className="mt-10 border-t border-line pt-6">
      <h2 className="text-xl font-semibold">{p.level}: {p.title}</h2>
      <p className="mt-2">{p.statement}</p>
      {p.format && <p className="mt-2 text-sm">{p.format}</p>}
      <p className="mt-2 font-mono text-sm">{p.example}</p>
      <p className="mt-2 whitespace-pre-line text-muted">{p.approach}</p>
      <p className="mt-1 text-sm text-muted">{p.complexity}</p>
      <button type="button" aria-expanded={open} onClick={() => setOpen(!open)}
        className="my-3 rounded-md border border-line px-4 py-2 text-sm hover:bg-surface">
        {open ? "Hide Solution" : "View Solution"}
      </button>
      {open && (
        <>
          <LanguageTabs value={language} onChange={setLanguage} />
          <CodeBlock code={p.solution[language]} language={language} />
        </>
      )}
    </section>
  );
}

function AlgorithmSection({ algorithm: a }: { algorithm: Algorithm }) {
  const [language, setLanguage] = useState<Language>("Python");

  return (
    <section data-algorithm className="mt-10 border-t border-line pt-6">
      <h2 className="text-xl font-semibold">{a.name}</h2>
      <p className="mt-2 whitespace-pre-line text-muted">{a.steps}</p>
      <p className="mt-2 text-sm text-muted">{a.complexity}</p>
      <LanguageTabs value={language} onChange={setLanguage} />
      <CodeBlock code={a.code[language]} language={language} />
    </section>
  );
}

export function Topic({ slug, name }: { slug: string; name: string }) {
  const { ready, done, toggle } = useProgress();
  const [language, setLanguage] = useState<Language>("Python");
  const lesson = lessons[slug];


  return (
    <article className="max-w-3xl py-12">
      <Link href="/learn" className="text-accent underline">Back to all topics</Link>
      <div className="mt-4 flex flex-wrap items-center justify-between gap-4">
        <h1 className="text-3xl font-semibold">{name}</h1>
        <button type="button" disabled={!ready} onClick={() => toggle(slug)}
          className={`rounded-md px-5 py-2.5 font-medium ${done[slug] ? "border border-line text-fix" : "bg-accent text-ink"}`}>
          {done[slug] ? "✓ Completed (unmark)" : "Mark as Completed"}
        </button>
      </div>
      {!lesson ? (
        <p className="mt-8 text-muted">The lesson for this topic isn’t written yet.</p>
      ) : (
        <>
          {lesson.theory.map(([heading, body]) => (
            <section key={heading} className="mt-6">
              <h2 className="text-lg font-semibold">{heading}</h2>
              <p className="mt-1 whitespace-pre-line text-muted">{body}</p>
            </section>
          ))}
          <h2 className="mt-10 text-xl font-semibold">{lesson.exampleTitle}</h2>
          <LanguageTabs value={language} onChange={setLanguage} />
          <CodeBlock code={lesson.code[language]} language={language} />
          {lesson.algorithms?.map((a) => <AlgorithmSection key={a.name} algorithm={a} />)}
          {lesson.problems.map((p) => <ProblemSection key={p.level} problem={p} />)}
        </>
      )}
    </article>
  );
}
