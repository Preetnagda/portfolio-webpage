import { Link } from "react-router";
import SectionHeader from "../SectionHeader";
import { caseStudyPath } from "../../lib/case-studies";
import { useProfileData } from "../../context/profile-context";

export default function Projects() {
  const { projects } = useProfileData();
  return (
    <section id="projects" className="band band-raised">
      <div className="band-inner">
        <SectionHeader label="projects" />
        <div className="projects-grid">
          {projects.filter((project) => !project.hidden).map((project) => (
            <div
              key={project.name}
              className={project.caseStudy ? "proj-card proj-card-linked" : "proj-card"}
            >
              <div className="proj-head">
                {project.caseStudy ? (
                  // Stretched link: its ::after covers the card, so the whole
                  // card opens the case study while other links stay clickable.
                  <Link to={caseStudyPath(project.caseStudy)} className="proj-name proj-card-link">
                    {project.name}
                  </Link>
                ) : (
                  <span className="proj-name">{project.name}</span>
                )}
              </div>
              <p className="proj-desc">{project.description}</p>
              <div className="proj-tags">
                {project.tags.map((tag) => (
                  <span key={tag} className="proj-tag">
                    {tag}
                  </span>
                ))}
              </div>
              {(project.caseStudy || project.links.length > 0) && (
                <div className="proj-links">
                  {project.caseStudy && (
                    <span className="proj-cta" aria-hidden="true">
                      → case study
                    </span>
                  )}
                  {project.links.map((link) => (
                    <a
                      key={link.href}
                      className="t-link"
                      href={link.href}
                      target="_blank"
                      rel="noreferrer"
                    >
                      → {link.label}
                    </a>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
