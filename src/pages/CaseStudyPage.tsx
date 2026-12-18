import { useEffect, useMemo } from "react";
import { Link, Navigate, useLoaderData, useParams } from "react-router";
import SectionHeader from "../components/SectionHeader";
import { useProfileData } from "../context/profile-context";
import { useActiveSection } from "../hooks/useActiveSection";
import type { CaseStudy } from "../types/case-study";
import type { ProjectLink } from "../types/profile";
import "../components/case-study/case-study.css";

function ProjectLinks({ links }: { links: ProjectLink[] }) {
  return links.map((link) => (
    <a key={link.href} className="t-link" href={link.href} target="_blank" rel="noreferrer">
      → {link.label}
    </a>
  ));
}

// Shell for every case study: nav, hero, alternating sections and footer links.
// Name and links come from the matching project in config/profile.json.
export default function CaseStudyPage() {
  const study = useLoaderData() as CaseStudy;
  const { slug } = useParams();
  const { projects, identity } = useProfileData();
  const project = projects.find((p) => p.caseStudy === slug);
  // Memoised so the scroll listener in useActiveSection is not re-attached every render.
  const sectionIds = useMemo(() => study.sections.map((s) => s.id), [study]);
  const active = useActiveSection(sectionIds);

  useEffect(() => {
    if (!project) return;
    const previous = document.title;
    document.title = `${project.name} case study | ${identity.displayName}`;
    return () => {
      document.title = previous;
    };
  }, [project, identity.displayName]);

  if (!project) return <Navigate to="/" replace />;

  return (
    <>
      <nav className="site-nav">
        <div className="nav-inner">
          <Link to="/" className="nav-brand">
            <span className="arrow">←</span>cd ..
          </Link>
          <div className="nav-links">
            {study.sections.map((section) => (
              <Link
                key={section.id}
                to={`#${section.id}`}
                className={active === section.id ? "nav-link active" : "nav-link"}
              >
                ./{section.id}
              </Link>
            ))}
          </div>
        </div>
      </nav>

      <main className="cs-main">
        <header id="top" className="cs-hero">
          <div className="hero-meta">~/projects/{slug} $ cat case-study.md</div>
          <h1 className="cs-title">{project.name}</h1>
          <p className="cs-lede">{study.lede}</p>
          <div className="cs-tags">
            {study.meta.map((tag) => (
              <span key={tag} className="pill">
                {tag}
              </span>
            ))}
          </div>
          {project.links.length > 0 && (
            <div className="cs-links">
              <ProjectLinks links={project.links} />
            </div>
          )}
          {study.media}
        </header>

        {study.sections.map((section, i) => {
          const last = i === study.sections.length - 1;
          return (
            <section key={section.id} id={section.id} className={i % 2 === 0 ? "band band-raised" : "band"}>
              <div className="band-inner">
                <SectionHeader label={section.label ?? section.id} />
                {section.title && <h2 className="cs-h2">{section.title}</h2>}
                {section.intro && <p className="cs-p cs-intro">{section.intro}</p>}
                {section.content}
                {last && (
                  <div className="cs-footer-links">
                    <Link className="t-link" to="/#projects">
                      ← back to projects
                    </Link>
                    <ProjectLinks links={project.links} />
                  </div>
                )}
              </div>
            </section>
          );
        })}
      </main>
    </>
  );
}
