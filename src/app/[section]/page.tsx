import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { sections } from "@/config/sections";

// Temporary placeholder. A real folder such as app/learn/ takes priority over this route.
type Props = { params: Promise<{ section: string }> };

export const dynamicParams = false; // Unknown URLs return 404.
export const generateStaticParams = () => sections.map(({ slug }) => ({ section: slug }));

const find = async (params: Props["params"]) => {
  const { section } = await params;
  return sections.find((s) => s.slug === section);
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  return { title: (await find(params))?.name };
}

export default async function SectionPlaceholder({ params }: Props) {
  const section = await find(params);
  if (!section) notFound();

  return (
    <div className="py-24">
      <h1 className="text-3xl font-semibold">{section.name}</h1>
      <p className="mt-3 text-muted">{section.summary}</p>
      <p className="mt-8">This section isn’t built yet.</p>
      <Link href="/" className="mt-2 inline-block text-accent underline">Back to home</Link>
    </div>
  );
}
