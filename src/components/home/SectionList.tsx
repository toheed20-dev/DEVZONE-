import Link from "next/link";
import { sections } from "@/config/sections";

export function SectionList() {
  return (
    <section aria-labelledby="sections-heading" className="pb-20">
      <h2 id="sections-heading" className="text-2xl font-semibold">Seven places to work</h2>
      <p className="mt-2 text-muted">These are being built one at a time. None is functional yet.</p>
      <ul className="mt-6 border-t border-line">
        {sections.map(({ slug, name, summary }) => (
          <li key={slug} className="border-b border-line">
            <Link href={`/${slug}`} className="grid gap-1 px-2 py-5 hover:bg-surface sm:grid-cols-[14rem_1fr]">
              <span className="font-medium">{name}</span>
              <span className="text-muted">{summary}</span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
