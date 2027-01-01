import { notFound } from "next/navigation";
import { Topic } from "@/features/learn/Topic";
import { topics } from "@/features/learn/topics";

export const dynamicParams = false;
export const generateStaticParams = () => topics.map((t) => ({ topic: t.slug }));

export default async function TopicPage({ params }: { params: Promise<{ topic: string }> }) {
  const { topic } = await params;
  const found = topics.find((t) => t.slug === topic);
  if (!found) notFound();
  // key resets language and revealed solutions when the topic changes
  return <Topic key={found.slug} slug={found.slug} name={found.name} />;
}
