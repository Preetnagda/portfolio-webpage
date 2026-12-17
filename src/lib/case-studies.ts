import type { CaseStudy } from "../types/case-study";

// Every src/case-studies/<slug>.tsx is a case study, loaded only when visited
// so its media and content stay out of the home page bundle.
const modules = import.meta.glob<{ default: CaseStudy }>("../case-studies/*.tsx");

export function caseStudyPath(slug: string): string {
  return `/projects/${slug}`;
}

export async function loadCaseStudy(slug: string): Promise<CaseStudy | null> {
  const load = modules[`../case-studies/${slug}.tsx`];
  return load ? (await load()).default : null;
}
