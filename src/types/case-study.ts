import type { ReactNode } from "react";

export interface CaseStudySection {
  /** Anchor id; also the ./label shown in the page nav. */
  id: string;
  /** Section header text; defaults to the id. */
  label?: string;
  title?: string;
  intro?: ReactNode;
  content: ReactNode;
}

/**
 * A case study page. The project's name and links come from config/profile.json
 * (the project whose `caseStudy` equals this file's slug); everything else
 * is written in src/case-studies/<slug>.tsx.
 */
export interface CaseStudy {
  /** Pills under the title (role, dates, stack, platforms…). */
  meta: string[];
  lede: ReactNode;
  /** Optional media under the hero links, e.g. a <DemoVideo>. */
  media?: ReactNode;
  sections: CaseStudySection[];
}
