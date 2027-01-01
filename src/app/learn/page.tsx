import type { Metadata } from "next";
import { Dashboard } from "@/features/learn/Dashboard";

export const metadata: Metadata = { title: "Learn DSA" };
export default function LearnPage() {
  return <Dashboard />;
}
