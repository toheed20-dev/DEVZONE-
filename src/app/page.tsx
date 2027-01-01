import Link from "next/link";
import { BugPreview } from "@/components/home/BugPreview";
import { SectionList } from "@/components/home/SectionList";

export default function HomePage() {
  return (
    <>
      <section className="grid items-center gap-12 py-16 lg:grid-cols-2 lg:py-24">
        <div>
          <h1 className="text-4xl font-semibold leading-tight tracking-tight sm:text-5xl">
            Learn the algorithm. Then find where it breaks.
          </h1>
          <p className="mt-5 max-w-prose text-lg text-muted">
            DEVZONE is a place to study data structures, solve problems, debug faulty code and get ready for interviews.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/learn" className="rounded-md bg-accent px-5 py-2.5 font-medium text-ink hover:opacity-90">
              Start with Learn DSA
            </Link>
            <Link href="/practice" className="rounded-md border border-line px-5 py-2.5 font-medium hover:bg-surface">
              See Practice DSA
            </Link>
          </div>
        </div>
        <BugPreview />
      </section>
      <SectionList />
    </>
  );
}
