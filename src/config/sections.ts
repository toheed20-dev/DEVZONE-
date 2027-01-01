// Single source of truth: navbar, homepage and placeholder routes all read this.
export const sections = [
  { slug: "learn", name: "Learn DSA", summary: "Topic-by-topic lessons, from arrays to dynamic programming." },
  { slug: "practice", name: "Practice DSA", summary: "Problems by difficulty, with an editor to run and submit code." },
  { slug: "debug", name: "Debug Arena", summary: "Broken code to repair: syntax errors, logic slips and edge cases." },
  { slug: "contests", name: "Solo Contests", summary: "A fixed set of questions against the clock, scored at the end." },
  { slug: "interview", name: "Interview Prep", summary: "Company-wise questions and interview-focused practice." },
  { slug: "assistant", name: "AI Assistant", summary: "Hints, concept explanations and walkthroughs of your code." },
  { slug: "profile", name: "My Profile", summary: "Your details, solved problems and learning progress." },
] as const;

export type Section = (typeof sections)[number];
